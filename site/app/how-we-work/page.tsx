import {
  CalendarClock,
  FileCheck2,
  ShieldCheck,
  UserRound,
} from "lucide-react";
import { PageHeader } from "@/components/sections/PageHeader";
import { CTABand } from "@/components/sections/CTABand";
import { Steps } from "@/components/sections/Steps";
import { ButtonLink } from "@/components/ui/Button";
import { Card, Section, SectionHeader } from "@/components/ui/Layout";
import { AgentChip } from "@/components/ui/Cards";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "How We Work | Dvipara Studios",
  description:
    "Our onboarding timeline, reporting cadence and the commitments we put in writing: live in 14 days, a named strategist and month-to-month terms.",
  path: "/how-we-work/",
});

const timeline = [
  {
    when: "Day 0",
    title: "Analysis",
    body: "Scout reads your site and market. A strategist reviews the findings with you on a call.",
    agents: ["scout"] as const,
  },
  {
    when: "Week 1",
    title: "Strategy and approval",
    body: "We agree the ICP, positioning, channels and targets. Nothing moves until you approve the plan.",
    agents: ["compass", "hunt"] as const,
  },
  {
    when: "Day 14",
    title: "Campaigns live",
    body: "The first channel is live: content published, outreach sending or ads running, every piece approved.",
    agents: ["quill", "reach"] as const,
  },
  {
    when: "Monthly",
    title: "Report and review",
    body: "A Pulse report and a review call: what worked, what didn't, and what changes next month.",
    agents: ["pulse"] as const,
  },
];

const cadence = [
  {
    title: "Weekly update",
    body: "A short written note: what shipped, early signals, and anything we need from you.",
  },
  {
    title: "Monthly report",
    body: "Leads, pipeline and cost per result against the targets we agreed, plus a 45-minute review call.",
  },
  {
    title: "Quarterly reset",
    body: "We step back, compare results with your goals, and re-plan the next 90 days.",
  },
];

const commitments = [
  {
    icon: CalendarClock,
    title: "30-day rolling contract",
    body: "No lock-in. Stop any month with 30 days' notice.",
  },
  {
    icon: UserRound,
    title: "A named strategist",
    body: "One senior person owns your account and is your main contact.",
  },
  {
    icon: FileCheck2,
    title: "Every AI output reviewed",
    body: "A person approves every plan, page, post and message before it's used or sent.",
  },
  {
    icon: ShieldCheck,
    title: "Your data stays yours",
    body: "Ad accounts, analytics and content belong to you, and leave with you if we stop working together.",
  },
];

const stack = [
  "Google Analytics 4 and Search Console",
  "Google, Meta and LinkedIn Ads",
  "Your CRM (for example HubSpot)",
  "Your email platform",
  "Google Workspace or Notion for plans and reports",
  "Microsoft Clarity for heatmaps",
];

export default function Page() {
  return (
    <>
      <PageHeader
        crumbs={[{ label: "How we work" }]}
        eyebrow="How we work"
        title="From first call to live campaigns in 14 days"
        sub="A clear timeline, a steady reporting rhythm, and commitments we put in writing."
      >
        <ButtonLink href="/free-growth-analysis/" size="lg">
          Start with a free analysis
        </ButtonLink>
      </PageHeader>

      <Section labelledBy="timeline-title">
        <SectionHeader
          id="timeline-title"
          eyebrow="Onboarding"
          title="Your first month"
        />
        <Steps
          steps={timeline.map((t) => ({
            title: t.title,
            body: t.body,
            meta: (
              <>
                <span className="bg-accent text-on-accent rounded-full px-3 py-1 text-sm font-bold">
                  {t.when}
                </span>
                {t.agents.map((a) => (
                  <AgentChip key={a} id={a} />
                ))}
              </>
            ),
          }))}
        />
      </Section>

      <Section tone="muted" labelledBy="cadence-title">
        <SectionHeader
          id="cadence-title"
          eyebrow="Reporting"
          title="You always know what's happening"
        />
        <div className="grid gap-6 md:grid-cols-3">
          {cadence.map((c) => (
            <Card key={c.title}>
              <h3 className="text-lg font-bold">{c.title}</h3>
              <p className="text-muted mt-2">{c.body}</p>
            </Card>
          ))}
        </div>
      </Section>

      <Section tone="band" labelledBy="commit-title">
        <SectionHeader
          id="commit-title"
          eyebrow="In writing"
          title="Our commitments"
          sub="These go into every agreement we sign."
          onBand
        />
        <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {commitments.map((c) => (
            <li
              key={c.title}
              className="border-on-band/20 rounded-card border p-6"
            >
              <c.icon
                aria-hidden
                className="text-accent size-7"
                strokeWidth={1.75}
              />
              <h3 className="mt-4 text-lg font-bold">{c.title}</h3>
              <p className="text-band-muted mt-2">{c.body}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section labelledBy="tools-title">
        <div className="grid gap-10 lg:grid-cols-2">
          <SectionHeader
            id="tools-title"
            eyebrow="Tools"
            title="TroviqAI, plus the tools you already use"
            sub="Our strategists run TroviqAI. Everything else lives in standard tools, in accounts you own."
          />
          <ul className="grid gap-3 sm:grid-cols-2">
            <li className="rounded-card border-primary bg-soft border p-4 font-bold sm:col-span-2">
              TroviqAI: research, content, outreach drafts and reporting
            </li>
            {stack.map((t) => (
              <li
                key={t}
                className="rounded-card border-line bg-surface border p-4"
              >
                {t}
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <CTABand location="how_we_work_cta" />
    </>
  );
}
