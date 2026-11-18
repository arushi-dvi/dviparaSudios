import { CheckCircle2, XCircle } from "lucide-react";
import { PageHeader } from "@/components/sections/PageHeader";
import { CTABand } from "@/components/sections/CTABand";
import { ButtonLink } from "@/components/ui/Button";
import { Section, SectionHeader } from "@/components/ui/Layout";
import { ComparisonTable } from "@/components/ui/ComparisonTable";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Why Dvipara Studios: Compare Your Options",
  description:
    "Compare a startup growth agency with a traditional agency, freelancers, an in-house hire and AI tools alone, and see if we're the right fit.",
  path: "/why-us/",
});

const columns = [
  "Dvipara Studios",
  "Traditional agency",
  "Freelancer",
  "In-house hire",
  "AI tools alone",
];

const rows = [
  {
    label: "Monthly cost",
    values: [
      "Published retainer, no setup fee",
      "Usually quoted after a pitch, often with setup fees",
      "Lower, but per skill",
      "Salary plus benefits, tools and hiring costs",
      "Low subscription, plus a lot of your time",
    ],
  },
  {
    label: "Time to launch",
    values: [
      "Live within 14 days",
      "Often weeks of onboarding",
      "Fast for one task",
      "Months to hire and ramp up",
      "Immediate, if you know what to do",
    ],
  },
  {
    label: "Seniority",
    values: [
      "Senior strategist on every account",
      "Senior pitch, often junior delivery",
      "Varies widely",
      "Depends on who you can hire",
      "None: you are the strategist",
    ],
  },
  {
    label: "Tools",
    values: [
      "TroviqAI agents included",
      "Agency's own stack",
      "Bring your own",
      "Buy and learn them yourself",
      "One tool per job",
    ],
  },
  {
    label: "Contract terms",
    values: [
      "30-day rolling",
      "Often 6–12 month minimums",
      "Flexible",
      "Employment contract and notice periods",
      "Monthly subscription",
    ],
  },
  {
    label: "Accountability",
    values: [
      "Reporting on leads and pipeline, with dates",
      "Often impressions and clicks",
      "Tasks, not outcomes",
      "Full, once they're up to speed",
      "None: output, not results",
    ],
  },
];

const notFor = [
  "Large enterprise, sales-led companies with long procurement cycles",
  "Startups with less than three months of runway",
  "Teams that want ads switched on with no strategy behind them",
  "Companies that need a big brand campaign, TV or offline events",
  "Anyone who wants AI content published without human review",
];

const fit = [
  "You're between pre-seed and Series A",
  "You have budget for at least one focused channel each month",
  "You need pipeline before your next round",
  "You want results in weeks, not quarters",
  "You'd rather not hire a full marketing team yet",
  "You want to see the work, the data and the reasoning",
];

export default function Page() {
  return (
    <>
      <PageHeader
        crumbs={[{ label: "Why us" }]}
        eyebrow="Why us"
        title="Compare your options honestly"
        sub="There are five ways to get startup marketing done. Here's how they compare, including when you shouldn't hire us."
      >
        <ButtonLink href="/free-growth-analysis/" size="lg">
          Get my free growth analysis
        </ButtonLink>
      </PageHeader>

      <Section labelledBy="compare-title">
        <SectionHeader
          id="compare-title"
          eyebrow="Compare"
          title="Dvipara Studios vs the alternatives"
          sub="Scroll sideways on small screens to see every option."
        />
        <ComparisonTable
          caption="Dvipara Studios compared with a traditional agency, a freelancer, an in-house hire and AI tools alone"
          columns={columns}
          rows={rows}
        />
      </Section>

      <Section tone="muted" labelledBy="fit-title">
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <h2 id="fit-title" className="text-2xl font-bold md:text-3xl">
              You&apos;re in the right place if…
            </h2>
            <ul className="mt-6 space-y-3">
              {fit.map((f) => (
                <li key={f} className="flex gap-3">
                  <CheckCircle2
                    aria-hidden
                    className="text-primary mt-0.5 size-5 shrink-0"
                  />
                  {f}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-2xl font-bold md:text-3xl">
              When not to hire us
            </h2>
            <ul className="mt-6 space-y-3">
              {notFor.map((f) => (
                <li key={f} className="text-muted flex gap-3">
                  <XCircle aria-hidden className="mt-0.5 size-5 shrink-0" />
                  {f}
                </li>
              ))}
            </ul>
            <p className="text-muted mt-6">
              If that&apos;s you, we&apos;ll say so on the first call, and point
              you somewhere better if we can.
            </p>
          </div>
        </div>
      </Section>

      <CTABand title="See where your growth is leaking" location="why_us_cta" />
    </>
  );
}
