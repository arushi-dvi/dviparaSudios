import { CircleCheck, Globe } from "lucide-react";

const rows = [
  { label: "Industry", value: "B2B SaaS · HR tech", confidence: 92 },
  {
    label: "ICP",
    value: "HR heads at 50–500 person companies",
    confidence: 87,
  },
  {
    label: "Positioning",
    value: "Payroll compliance for Indian SMBs",
    confidence: 82,
  },
];

const readiness = [
  { label: "SEO readiness", value: 64 },
  { label: "AI search (AEO) readiness", value: 41 },
];

/** Styled mock of a TroviqAI Scout profile. Clearly labelled as illustrative (no real client data). */
export function HeroVisual() {
  return (
    <figure className="relative mx-auto w-full max-w-md lg:max-w-none">
      <div
        aria-hidden
        className="bg-soft absolute -inset-6 -z-10 rounded-[32px]"
      />
      <div
        aria-hidden
        className="bg-accent/25 absolute -right-4 -bottom-6 -z-10 size-40 rounded-full blur-2xl"
      />
      <div className="border-line bg-surface shadow-card rounded-[20px] border p-5 md:p-6">
        <div className="flex items-center justify-between gap-3">
          <p className="text-primary text-sm font-bold tracking-[0.12em] uppercase">
            R.01 Scout · Company profile
          </p>
          <span className="bg-surface-2 text-muted rounded-full px-2.5 py-0.5 text-sm font-bold">
            Sample
          </span>
        </div>
        <p className="bg-surface-2 mt-4 flex items-center gap-2 rounded-lg px-3 py-2 text-sm">
          <Globe aria-hidden className="text-muted size-4" /> yourstartup.com
        </p>

        <dl className="divide-line mt-4 divide-y">
          {rows.map((r) => (
            <div
              key={r.label}
              className="grid grid-cols-[1fr_auto] items-center gap-x-4 py-3"
            >
              <dt className="text-muted text-sm">{r.label}</dt>
              <dd className="col-start-1 row-start-2 truncate font-bold">
                {r.value}
              </dd>
              <dd className="bg-soft text-primary col-start-2 row-span-2 row-start-1 shrink-0 rounded-full px-2.5 py-0.5 text-sm font-bold">
                {r.confidence}%<span className="sr-only"> confidence</span>
              </dd>
            </div>
          ))}
        </dl>

        <div className="mt-2 space-y-3">
          {readiness.map((r) => (
            <div key={r.label}>
              <div className="flex justify-between text-sm">
                <span className="text-muted">{r.label}</span>
                <span className="font-bold">{r.value}/100</span>
              </div>
              <div className="bg-surface-2 mt-1 h-2 rounded-full">
                <div
                  className="bg-accent h-2 rounded-full"
                  style={{ width: `${r.value}%` }}
                />
              </div>
            </div>
          ))}
        </div>

        <div className="border-line mt-5 flex items-center justify-between gap-3 rounded-xl border border-dashed p-3">
          <p className="text-muted text-sm">Waiting for strategist approval</p>
          <span className="bg-primary text-on-primary inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-sm font-bold">
            <CircleCheck aria-hidden className="size-4" /> Approve
          </span>
        </div>
      </div>
      <figcaption className="text-muted mt-3 text-center text-sm">
        Illustrative example of a TroviqAI Scout read-out. Not client data.
      </figcaption>
    </figure>
  );
}
