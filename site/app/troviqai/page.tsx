import Link from "next/link";
import { Eye, FileSearch, ShieldCheck, UserCheck } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import {
  Card,
  Container,
  Eyebrow,
  Section,
  SectionHeader,
} from "@/components/ui/Layout";
import { FaqAccordion } from "@/components/ui/Accordion";
import { Breadcrumbs } from "@/components/sections/PageHeader";
import { CTABand } from "@/components/sections/CTABand";
import { Steps } from "@/components/sections/Steps";
import {
  PulseDashboardMock,
  ScoutProfileMock,
} from "@/components/troviqai/Mocks";
import { JsonLd, faqSchema } from "@/components/seo/JsonLd";
import { agents, modules, principles } from "@/content/troviqai";
import { servicesUsingAgent } from "@/content/services";
import { site } from "@/content/site";
import type { Agent } from "@/content/types";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "TroviqAI: The AI Platform Behind Our Work | Dvipara Studios",
  description:
    "Six specialised AI agents share one verified understanding of your business, and a strategist approves everything. See how TroviqAI powers our work.",
  path: "/troviqai/",
});

// E06 content rule: every claim here traces to troviqai.com (read 12 Nov 2026).
// NOT PUBLISHED until TroviqAI confirms in writing:
//   "Client data is not used to train shared models." [CONFIRM WITH TROVIQAI]

const workflow = [
  {
    title: "Analyse your company",
    body: "Scout reads your website, industry and market and builds a profile of your business.",
  },
  {
    title: "Human approval gate",
    body: "A strategist reviews the profile with you. Nothing downstream runs on an unapproved understanding.",
  },
  {
    title: "Research and targeting",
    body: "Compass maps the market and competitors. Hunt builds the ICP and finds the right companies and people.",
  },
  {
    title: "Create and reach out",
    body: "Quill drafts content and Reach drafts outreach. Each message is approved before it sends.",
  },
  {
    title: "Measure",
    body: "Pulse tracks engagement in one dashboard, and the results feed back into step 1.",
  },
];

const dataStatements = [
  {
    icon: FileSearch,
    title: "What we use",
    body: "Your public website, public market information and the details you share with us. For outreach, Hunt enriches leads with sources such as Apollo and LinkedIn data.",
  },
  {
    icon: UserCheck,
    title: "Nothing goes out without approval",
    body: "No profile, plan, post or message is used or sent until a strategist has approved it, and you can review it too.",
  },
  {
    icon: Eye,
    title: "Explainable results",
    body: "Scores, sources and decisions are visible on request. Scout shows how confident it is in each profile.",
  },
];

const faqs = [
  {
    q: "Is it just AI?",
    a: "No. TroviqAI does the research and first drafts at speed. Senior strategists set the direction, approve every output and own the results.",
  },
  {
    q: "Who approves the output?",
    a: "Your Dvipara Studios strategist approves every profile, plan and message before it is used or sent. You can review anything too.",
  },
  {
    q: "Can I use TroviqAI directly?",
    a: `TroviqAI is built by ${site.troviqai.owner} and is opening a waitlist at troviqai.com. Working with us gives you the platform plus a senior team that runs it for you.`,
  },
  {
    q: "What data do you access?",
    a: "Your public website and market information to start. Anything else, such as a CRM export, only if you choose to share it.",
  },
  {
    q: "How fast is the free analysis?",
    a: "Within 48 hours. Scout reads your site, and a strategist reviews the findings before you receive the report.",
  },
  {
    q: "Do I need to change my tools?",
    a: "No. Our strategists operate TroviqAI. You receive approved plans, content and reports, and we work with the tools you already use where we can.",
  },
];

function AgentTile({ agent }: { agent: Agent }) {
  const used = servicesUsingAgent(agent.id);
  return (
    <Card className="flex h-full flex-col">
      <p className="text-primary text-sm font-bold tracking-[0.12em] uppercase">
        {agent.code} · {agent.kind}
      </p>
      <h3 className="mt-2 text-xl font-bold">{agent.name}</h3>
      <p className="text-muted mt-2 flex-1">{agent.summary}</p>
      <p className="mt-5 text-sm font-bold">Used in</p>
      <ul className="mt-2 flex flex-wrap gap-2">
        {used.map((s) => (
          <li key={s.slug}>
            <Link
              href={`/services/${s.slug}/`}
              className="border-line hover:border-primary hover:text-primary inline-block rounded-full border px-3 py-1 text-sm transition-colors"
            >
              {s.shortTitle}
            </Link>
          </li>
        ))}
      </ul>
    </Card>
  );
}

export default function Page() {
  return (
    <>
      {/* 1. Hero */}
      <section className="border-line overflow-hidden border-b pt-8 pb-16 md:pt-10 md:pb-24">
        <Container className="grid items-center gap-14 lg:grid-cols-[1.1fr_1fr] [&>*]:min-w-0">
          <div>
            <Breadcrumbs items={[{ label: "TroviqAI" }]} />
            <Eyebrow className="mb-3">The platform behind our work</Eyebrow>
            <h1 className="text-3xl font-bold md:text-4xl">
              TroviqAI: the agentic platform behind our work
            </h1>
            <p className="text-muted mt-5 text-lg md:text-xl">
              Six specialised AI agents share one verified understanding of your
              business, so our strategists spend their time on decisions, not
              busywork.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <ButtonLink href="/free-growth-analysis/" size="lg">
                Get a free growth analysis
              </ButtonLink>
              <ButtonLink href={site.troviqai.url} variant="link">
                Visit troviqai.com
              </ButtonLink>
            </div>
            <p className="text-muted mt-6 text-sm">
              TroviqAI is built by{" "}
              <a
                href={site.troviqai.ownerUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary underline underline-offset-2"
              >
                {site.troviqai.owner}
              </a>
              . Dvipara Studios uses it to deliver client work.
            </p>
          </div>
          <ScoutProfileMock />
        </Container>
      </section>

      {/* 2. The agents */}
      <Section labelledBy="agents-title">
        <SectionHeader
          id="agents-title"
          eyebrow="The agents"
          title="Six agents and a site builder, in three modules"
          sub="Each agent does one job well, and all of them share the same approved understanding of your business."
        />
        <div className="space-y-14">
          {modules.map((m) => (
            <div key={m.name}>
              <div className="border-line mb-6 border-b pb-4">
                <h3 className="text-xl font-bold">{m.name}</h3>
                <p className="text-muted mt-1">{m.line}</p>
              </div>
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {agents
                  .filter((a) => a.module === m.name)
                  .map((a) => (
                    <AgentTile key={a.id} agent={a} />
                  ))}
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* 3. Workflow */}
      <Section tone="muted" labelledBy="workflow-title">
        <SectionHeader
          id="workflow-title"
          eyebrow="How it works"
          title="One loop, with a human gate"
          sub="Measurement feeds the next cycle, so every month starts smarter than the last."
        />
        <Steps
          columns={5}
          steps={workflow.map((w, i) => ({
            title: w.title,
            body: w.body,
            meta:
              i === 1 ? (
                <span className="bg-accent text-on-accent rounded-full px-3 py-1 text-sm font-bold">
                  Human approval
                </span>
              ) : undefined,
          }))}
        />
      </Section>

      {/* 4. Human in the loop */}
      <Section tone="band" labelledBy="human-title">
        <div className="grid gap-12 lg:grid-cols-2">
          <SectionHeader
            id="human-title"
            eyebrow="Human in the loop"
            title="The pause that earns trust"
            sub="A strategist approves every profile, plan and message. AI handles the volume; people make the calls."
            onBand
          />
          <ul className="grid gap-4">
            {principles.map((p) => (
              <li
                key={p.name}
                className="border-on-band/20 rounded-card flex gap-4 border p-5"
              >
                <ShieldCheck
                  aria-hidden
                  className="text-accent mt-0.5 size-6 shrink-0"
                  strokeWidth={1.75}
                />
                <div>
                  <p className="text-lg font-bold">{p.name}</p>
                  <p className="text-band-muted mt-1">{p.line}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      {/* 5. Sample dashboard */}
      <Section labelledBy="sample-title">
        <SectionHeader
          id="sample-title"
          eyebrow="What you see"
          title="Profiles you can check, results you can trace"
          sub="Illustrative examples of a Scout profile and a Pulse dashboard. Not client data."
        />
        <div className="grid gap-8 lg:grid-cols-2 [&>*]:min-w-0">
          <ScoutProfileMock />
          <PulseDashboardMock />
        </div>
      </Section>

      {/* 6. Data and security */}
      <Section tone="muted" labelledBy="data-title">
        <SectionHeader
          id="data-title"
          eyebrow="Data and approval"
          title="Plain answers about your data"
        />
        <div className="grid gap-6 md:grid-cols-3">
          {dataStatements.map((d) => (
            <Card key={d.title}>
              <d.icon
                aria-hidden
                className="text-primary size-7"
                strokeWidth={1.75}
              />
              <h3 className="mt-4 text-lg font-bold">{d.title}</h3>
              <p className="text-muted mt-2">{d.body}</p>
            </Card>
          ))}
        </div>
      </Section>

      {/* 7. Agent → services */}
      <Section labelledBy="map-title">
        <SectionHeader
          id="map-title"
          eyebrow="Where each agent works"
          title="Which services use which agent"
        />
        <div
          className="rounded-card border-line bg-surface overflow-x-auto border"
          role="region"
          aria-labelledby="map-title"
          tabIndex={0}
        >
          <table className="w-full min-w-[600px] border-collapse text-left">
            <thead>
              <tr className="border-line border-b">
                <th scope="col" className="p-4 text-sm font-bold">
                  Agent
                </th>
                <th scope="col" className="p-4 text-sm font-bold">
                  Job
                </th>
                <th scope="col" className="p-4 text-sm font-bold">
                  Services
                </th>
              </tr>
            </thead>
            <tbody>
              {agents.map((a) => (
                <tr key={a.id} className="border-line border-b last:border-0">
                  <th scope="row" className="p-4 align-top font-bold">
                    <span className="text-primary text-sm">{a.code}</span>{" "}
                    {a.name}
                  </th>
                  <td className="text-muted p-4 align-top text-sm">{a.kind}</td>
                  <td className="p-4 align-top text-sm">
                    {servicesUsingAgent(a.id).map((s, i, arr) => (
                      <span key={s.slug}>
                        <Link
                          href={`/services/${s.slug}/`}
                          className="text-primary hover:underline"
                        >
                          {s.shortTitle}
                        </Link>
                        {i < arr.length - 1 && ", "}
                      </span>
                    ))}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      {/* 8. FAQ */}
      <Section tone="muted" labelledBy="faq-title">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr]">
          <SectionHeader
            id="faq-title"
            eyebrow="FAQ"
            title="Questions about TroviqAI"
          />
          <FaqAccordion items={faqs} />
        </div>
      </Section>

      {/* 9. CTA */}
      <CTABand
        title="See what Scout finds on your site"
        location="troviqai_cta"
      />

      <JsonLd data={faqSchema(faqs)} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "SoftwareApplication",
          name: "TroviqAI",
          url: site.troviqai.url,
          applicationCategory: "BusinessApplication",
          operatingSystem: "Web",
          description:
            "An agentic AI platform with specialised agents for company, market and lead intelligence, content, outreach and analytics, with human approval built in.",
          publisher: {
            "@type": "Organization",
            name: site.troviqai.owner,
            url: site.troviqai.ownerUrl,
          },
        }}
      />
    </>
  );
}
