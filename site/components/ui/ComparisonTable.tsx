import { cn } from "@/lib/cn";

/** Generic comparison table. Scrolls inside its own container on small screens (E11). */
export function ComparisonTable({
  caption,
  columns,
  rows,
  highlightColumn = 0,
}: {
  caption: string;
  columns: string[];
  rows: { label: string; values: string[] }[];
  highlightColumn?: number;
}) {
  return (
    <div
      className="rounded-card border-line bg-surface overflow-x-auto border"
      role="region"
      aria-label={caption}
      tabIndex={0}
    >
      <table
        className="w-full border-collapse text-left"
        style={{ minWidth: 160 + columns.length * 170 }}
      >
        <caption className="sr-only">{caption}</caption>
        <thead>
          <tr className="border-line border-b">
            <th scope="col" className="text-muted p-4 text-sm">
              <span className="sr-only">Criteria</span>
            </th>
            {columns.map((c, i) => (
              <th
                key={c}
                scope="col"
                className={cn(
                  "p-4 text-sm font-bold",
                  i === highlightColumn && "bg-soft text-primary",
                )}
              >
                {c}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.label} className="border-line border-b last:border-0">
              <th scope="row" className="p-4 text-sm font-bold">
                {r.label}
              </th>
              {r.values.map((v, i) => (
                <td
                  key={i}
                  className={cn(
                    "text-muted p-4 text-sm",
                    i === highlightColumn && "bg-soft text-ink",
                  )}
                >
                  {v}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
