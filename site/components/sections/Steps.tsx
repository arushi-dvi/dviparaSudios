import type { ReactNode } from "react";

export interface Step {
  title: string;
  body: ReactNode;
  meta?: ReactNode; // e.g. agent chips or a week marker
}

/** Numbered timeline / steps. Horizontal on desktop, vertical on mobile. */
export function Steps({
  steps,
  columns = 4,
}: {
  steps: Step[];
  columns?: 3 | 4 | 5;
}) {
  const cols = {
    3: "lg:grid-cols-3",
    4: "lg:grid-cols-4",
    5: "lg:grid-cols-5",
  }[columns];
  return (
    <ol className={`grid gap-6 md:grid-cols-2 ${cols}`}>
      {steps.map((s, i) => (
        <li
          key={s.title}
          className="rounded-card border-line bg-surface shadow-card relative flex flex-col border p-6"
        >
          <span
            aria-hidden
            className="bg-primary text-on-primary mb-4 grid size-10 place-items-center rounded-full text-sm font-bold"
          >
            {String(i + 1).padStart(2, "0")}
          </span>
          <h3 className="text-lg font-bold">
            <span className="sr-only">Step {i + 1}: </span>
            {s.title}
          </h3>
          <div className="text-muted mt-2 flex-1">{s.body}</div>
          {s.meta && <div className="mt-5 flex flex-wrap gap-2">{s.meta}</div>}
        </li>
      ))}
    </ol>
  );
}
