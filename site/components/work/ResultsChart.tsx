/** Simple dated bar chart for case study results (E10). Server-rendered SVG. */
export function ResultsChart({
  label,
  points,
}: {
  label: string;
  points: { date: string; value: number }[];
}) {
  const max = Math.max(...points.map((p) => p.value));
  const fmt = (d: string) =>
    new Date(`${d}-01T00:00:00Z`).toLocaleDateString("en-IN", {
      month: "short",
      year: "numeric",
      timeZone: "UTC",
    });
  return (
    <figure className="rounded-card border-line bg-surface shadow-card border p-6">
      <figcaption className="font-bold">{label}</figcaption>
      <div aria-hidden className="mt-6 flex h-56 items-end gap-3 sm:gap-6">
        {points.map((p, i) => (
          <div key={p.date} className="flex h-full flex-1 flex-col justify-end">
            <span className="mb-1 text-center text-sm font-bold">
              {p.value.toLocaleString("en-IN")}
            </span>
            <div
              className={
                i === points.length - 1
                  ? "bg-accent rounded-t-md"
                  : "bg-primary/70 rounded-t-md"
              }
              style={{ height: `${(p.value / max) * 80}%` }}
            />
            <span className="text-muted mt-2 text-center text-sm">
              <time dateTime={p.date}>{fmt(p.date)}</time>
            </span>
          </div>
        ))}
      </div>
      <table className="sr-only">
        <caption>{label}</caption>
        <thead>
          <tr>
            <th scope="col">Month</th>
            <th scope="col">Value</th>
          </tr>
        </thead>
        <tbody>
          {points.map((p) => (
            <tr key={p.date}>
              <td>{fmt(p.date)}</td>
              <td>{p.value}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </figure>
  );
}
