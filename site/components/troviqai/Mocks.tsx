import { CircleCheck, Globe } from "lucide-react";
import type { ReactNode } from "react";

// Styled, static mock-ups (E05, E06). Always labelled: no real client data.

function MockFrame({
  title,
  tag,
  children,
}: {
  title: string;
  tag: string;
  children: ReactNode;
}) {
  return (
    <div className="border-line bg-surface shadow-card rounded-[20px] border p-5 md:p-6">
      <div className="flex items-center justify-between gap-3">
        <p className="text-primary text-sm font-bold tracking-[0.12em] uppercase">
          {title}
        </p>
        <span className="bg-surface-2 text-muted shrink-0 rounded-full px-2.5 py-0.5 text-sm font-bold">
          {tag}
        </span>
      </div>
      {children}
    </div>
  );
}

function Bar({ label, value }: { label: string; value: number }) {
  return (
    <div>
      <div className="flex justify-between gap-3 text-sm">
        <span className="text-muted">{label}</span>
        <span className="font-bold">{value}/100</span>
      </div>
      <div className="bg-surface-2 mt-1 h-2 rounded-full">
        <div
          className="bg-accent h-2 rounded-full"
          style={{ width: `${value}%` }}
        />
      </div>
    </div>
  );
}

/** Preview of the Free Growth Analysis report (E05). */
export function SampleReportMock() {
  return (
    <figure>
      <MockFrame title="Growth analysis · yourstartup.com" tag="Sample">
        <div className="mt-5 space-y-5">
          <div>
            <p className="font-bold">1. Company and ICP read-out</p>
            <p className="text-muted mt-1 text-sm">
              B2B SaaS for HR teams. Best-fit buyers: HR heads at 50–500 person
              companies.
            </p>
          </div>
          <div className="space-y-3">
            <p className="font-bold">2. Search readiness</p>
            <Bar label="SEO readiness" value={64} />
            <Bar label="AI search (AEO) readiness" value={41} />
          </div>
          <div>
            <p className="font-bold">3. Top channel opportunities</p>
            <ol className="text-muted mt-1 list-decimal space-y-1 pl-5 text-sm">
              <li>Answer-ready pages for payroll compliance questions</li>
              <li>Outbound to HR heads at growing companies</li>
              <li>Founder posts on LinkedIn about compliance changes</li>
            </ol>
          </div>
          <div>
            <p className="font-bold">4. Your 30-day action list</p>
            <p className="text-muted mt-1 text-sm">
              12 actions, ranked by impact and effort.
            </p>
          </div>
        </div>
        <p className="border-line text-muted mt-5 flex items-center gap-2 border-t pt-4 text-sm">
          <CircleCheck aria-hidden className="text-primary size-4" /> Reviewed
          by a strategist before sending
        </p>
      </MockFrame>
      <figcaption className="text-muted mt-3 text-center text-sm">
        Sample report structure. Not client data.
      </figcaption>
    </figure>
  );
}

/** Scout company profile with a self-scored confidence of 92/100 (E06). */
export function ScoutProfileMock() {
  const r = 34;
  const c = 2 * Math.PI * r;
  return (
    <MockFrame title="R.01 Scout · Company profile" tag="Illustrative">
      <p className="bg-surface-2 mt-4 flex items-center gap-2 rounded-lg px-3 py-2 text-sm">
        <Globe aria-hidden className="text-muted size-4" /> yourstartup.com
      </p>
      <div className="mt-5 flex items-center gap-5">
        <svg
          viewBox="0 0 80 80"
          className="size-20 shrink-0 -rotate-90"
          role="img"
          aria-label="Confidence score 92 out of 100"
        >
          <circle
            cx="40"
            cy="40"
            r={r}
            fill="none"
            strokeWidth="8"
            className="stroke-surface-2"
          />
          <circle
            cx="40"
            cy="40"
            r={r}
            fill="none"
            strokeWidth="8"
            strokeLinecap="round"
            className="stroke-primary"
            strokeDasharray={`${(c * 92) / 100} ${c}`}
          />
        </svg>
        <div>
          <p className="text-3xl font-bold">
            92<span className="text-muted text-lg">/100</span>
          </p>
          <p className="text-muted text-sm">
            Scout&apos;s confidence in this profile
          </p>
        </div>
      </div>
      <dl className="divide-line mt-4 divide-y text-sm">
        {[
          ["Industry", "B2B SaaS · HR tech"],
          ["ICP", "HR heads, 50–500 people"],
          ["Sources", "Website, 14 pages · industry reports"],
        ].map(([k, v]) => (
          <div key={k} className="flex justify-between gap-4 py-2.5">
            <dt className="text-muted">{k}</dt>
            <dd className="text-right font-bold">{v}</dd>
          </div>
        ))}
      </dl>
    </MockFrame>
  );
}

/** Pulse analytics dashboard (E06). */
export function PulseDashboardMock() {
  const weeks = [38, 52, 47, 61, 70, 66, 82, 90];
  const max = Math.max(...weeks);
  return (
    <MockFrame title="M.01 Pulse · Dashboard" tag="Illustrative">
      <dl className="mt-5 grid grid-cols-3 gap-3">
        {[
          ["Opens", "54%"],
          ["Clicks", "9.2%"],
          ["Replies", "31"],
        ].map(([k, v]) => (
          <div key={k} className="bg-surface-2 rounded-xl p-3">
            <dt className="text-muted text-sm">{k}</dt>
            <dd className="text-xl font-bold">{v}</dd>
          </div>
        ))}
      </dl>
      <p className="text-muted mt-5 text-sm">Engagement, last 8 weeks</p>
      <div className="mt-2 flex h-28 items-end gap-2" aria-hidden>
        {weeks.map((w, i) => (
          <div
            key={i}
            className={
              i === weeks.length - 1
                ? "bg-accent flex-1 rounded-t-md"
                : "bg-primary/70 flex-1 rounded-t-md"
            }
            style={{ height: `${(w / max) * 100}%` }}
          />
        ))}
      </div>
      <p className="border-line text-muted mt-4 border-t pt-4 text-sm">
        Results feed back into the next research cycle.
      </p>
    </MockFrame>
  );
}
