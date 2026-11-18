import Link from "next/link";
import { ArrowRight, CheckCircle2, EyeOff, UserX, Wallet } from "lucide-react";
import { site } from "@/content/site";
import { services } from "@/content/services";
import { stageSolutions } from "@/content/solutions";
import { planById } from "@/content/pricing";
import { agents, modules } from "@/content/troviqai";
import {
  caseStudies,
  clientLogos,
  commitmentStats,
  testimonials,
} from "@/content/proof";
import { latestArticles } from "@/content/articles";
import { ButtonLink } from "@/components/ui/Button";
import {
  Card,
  Container,
  Eyebrow,
  Section,
  SectionHeader,
} from "@/components/ui/Layout";
import {
  AgentChip,
  ArticleCard,
  CaseStudyCard,
  ServiceCard,
  StatBlock,
  TestimonialCard,
} from "@/components/ui/Cards";
import { AnalysisForm } from "@/components/sections/AnalysisForm";
import { CTABand } from "@/components/sections/CTABand";
import { Steps } from "@/components/sections/Steps";
import { HeroVisual } from "@/components/home/HeroVisual";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Dvipara Studios: Growth Marketing for Startups",
  description:
    "The AI-native growth team for pre-seed to Series A startups. Senior strategists plus TroviqAI. Live in 14 days, published prices, month-to-month.",
  path: "/",
});

const pains = [
  {
    icon: UserX,
    title: "No marketing hire yet",
    body: "You're writing code, raising and selling. Marketing gets whatever time is left, which is none.",
  },
  {
    icon: Wallet,
    title: "Ad spend with no pipeline",
    body: "Clicks went up, the dashboard looks busy, and you still can't point to a single qualified demo.",
  },
  {
    icon: EyeOff,
    title: "Invisible in Google and AI answers",
    body: "Buyers now ask ChatGPT and Gemini for recommendations. Your competitors get named. You don't.",
  },
];

const fitChecks = [
  "Pre-seed to Series A",
  "B2B SaaS, D2C, fintech or edtech",
  "Need pipeline before your next round",
];

export default function HomePage() {
  const featured = caseStudies.slice(0, 3);
  const insights = latestArticles(3);

  return (
    <>
      {/* 1. Hero */}
      <section className="overflow-hidden pt-10 pb-16 md:pt-16 md:pb-24">
        <Container className="grid items-center gap-14 lg:grid-cols-[1.1fr_1fr] [&>*]:min-w-0">
          <div>
            <Eyebrow className="mb-4">
              The AI-native growth team for startups
            </Eyebrow>
            <h1 className="text-3xl font-bold sm:text-4xl lg:text-[3.75rem]">
              Your startup&apos;s growth team,{" "}
              <span className="text-primary">powered by AI</span>
            </h1>
            <p className="text-muted mt-6 max-w-xl text-lg md:text-xl">
              Senior strategists plus TroviqAI&apos;s six AI agents. Live in 14
              days, published prices, month-to-month.
            </p>
            <AnalysisForm location="hero" className="mt-8" />
            <p className="text-muted mt-3 text-sm">
              Free. Report in 48 hours. No sales call required.
            </p>
          </div>
          <HeroVisual />
        </Container>
      </section>

      {/* 2. Trust strip */}
      <section
        aria-label="Trust"
        className="border-line bg-surface border-y py-6"
      >
        <Container>
          {clientLogos.length > 0 ? (
            <ul className="flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
              {clientLogos.map((l) => (
                <li key={l.name}>
                  {/* eslint-disable-next-line @next/next/no-img-element -- small SVG logos */}
                  <img
                    src={l.src}
                    alt={l.name}
                    className="h-7 w-auto opacity-70 grayscale"
                  />
                </li>
              ))}
            </ul>
          ) : (
            <ul className="flex flex-col items-center justify-center gap-3 text-sm sm:flex-row sm:flex-wrap sm:gap-x-8">
              {/* TODO(confirm wording): relationship between Dvipara Studios, TroviqAI and Yogam Venture */}
              <li className="font-bold">
                Delivered on{" "}
                <a
                  href={site.troviqai.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary underline underline-offset-2"
                >
                  TroviqAI
                </a>
                , an agentic AI platform by {site.troviqai.owner}
              </li>
              {site.promises.map((p) => (
                <li key={p} className="text-muted flex items-center gap-2">
                  <CheckCircle2 aria-hidden className="text-primary size-4" />{" "}
                  {p}
                </li>
              ))}
            </ul>
          )}
        </Container>
      </section>

      {/* 3. Problem */}
      <Section labelledBy="pains-title">
        <SectionHeader
          id="pains-title"
          eyebrow="Sound familiar?"
          title="Most early-stage startups don't have a marketing problem. They have a time problem."
        />
        <div className="grid gap-6 md:grid-cols-3">
          {pains.map(({ icon: Icon, title, body }) => (
            <Card key={title}>
              <Icon
                aria-hidden
                className="text-accent size-7"
                strokeWidth={1.75}
              />
              <h3 className="mt-4 text-lg font-bold">{title}</h3>
              <p className="text-muted mt-2">{body}</p>
            </Card>
          ))}
        </div>
      </Section>

      {/* 4. How it works */}
      <Section tone="muted" labelledBy="how-title">
        <SectionHeader
          id="how-title"
          eyebrow="How it works"
          title="From your URL to live campaigns in 14 days"
          sub="TroviqAI does the research and production. A senior strategist makes every call, and nothing goes out without approval."
        />
        <Steps
          steps={[
            {
              title: "Analyse",
              body: "Scout reads your site, market and positioning, and scores how confident it is in each finding.",
              meta: <AgentChip id="scout" />,
            },
            {
              title: "Approve the strategy",
              body: "Your strategist turns the read-out into a 90-day plan. You approve it before anything runs.",
              meta: (
                <span className="bg-accent/20 rounded-full px-3 py-1 text-sm font-bold">
                  Human approval
                </span>
              ),
            },
            {
              title: "Create and reach",
              body: "Quill drafts content in your voice. Reach personalises outreach. Every piece is reviewed before it ships.",
              meta: (
                <>
                  <AgentChip id="quill" />
                  <AgentChip id="reach" />
                </>
              ),
            },
            {
              title: "Measure",
              body: "Pulse tracks what's working, and results feed straight back into the next cycle.",
              meta: <AgentChip id="pulse" />,
            },
          ]}
        />
      </Section>

      {/* 5. Services */}
      <Section labelledBy="services-title">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeader
            id="services-title"
            eyebrow="Services"
            title="Seven ways we grow startups"
            sub="Start with one. Add more as you find what works."
          />
          <ButtonLink
            href="/services/"
            variant="link"
            arrow
            className="mb-10 md:mb-14"
          >
            All services
          </ButtonLink>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <ServiceCard key={s.slug} service={s} />
          ))}
          <Card className="bg-soft flex flex-col justify-between sm:col-span-2 lg:col-span-2">
            <div>
              <h3 className="text-lg font-bold">
                Not sure which one you need?
              </h3>
              <p className="text-muted mt-2">
                The free growth analysis tells you where the biggest opportunity
                is for your stage, with a 30-day action list.
              </p>
            </div>
            <ButtonLink
              href="/free-growth-analysis/"
              className="mt-6 self-start"
              arrow
            >
              Get my free growth analysis
            </ButtonLink>
          </Card>
        </div>
      </Section>

      {/* 6. TroviqAI spotlight */}
      <Section tone="band" labelledBy="troviq-title">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:items-center">
          <div>
            <SectionHeader
              onBand
              id="troviq-title"
              eyebrow="Powered by TroviqAI"
              title="Six AI agents. One verified understanding of your business."
              sub="TroviqAI does the work that usually needs a bigger team, from research to content to outreach to reporting. Our strategists decide what ships."
            />
            <p className="-mt-4 mb-8 flex items-center gap-2 font-bold">
              <CheckCircle2 aria-hidden className="text-accent size-5" />{" "}
              Nothing sends without your approval.
            </p>
            <ButtonLink href="/troviqai/" size="lg" arrow>
              See TroviqAI in action
            </ButtonLink>
          </div>
          <div className="grid gap-4">
            {modules.map((m) => (
              <div
                key={m.name}
                className="rounded-card border-on-band/15 bg-on-band/5 border p-5"
              >
                <p className="font-bold">{m.name}</p>
                <p className="text-band-muted mt-1 text-sm">{m.line}</p>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {agents
                    .filter((a) => a.module === m.name)
                    .map((a) => (
                      <li
                        key={a.id}
                        className="bg-on-band/10 rounded-full px-3 py-1 text-sm font-bold"
                      >
                        <span className="font-normal">{a.code}</span> {a.name}
                      </li>
                    ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* 7. Numbers (commitments until verified results exist) */}
      <Section labelledBy="numbers-title">
        <SectionHeader
          id="numbers-title"
          eyebrow="In numbers"
          title="Commitments you can hold us to"
          sub="We only publish results with a client's written approval and a date. Until then, here's what we commit to on every account."
        />
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {commitmentStats.map((s) => (
            <StatBlock key={s.label} stat={s} />
          ))}
        </div>
      </Section>

      {/* 8. Case studies */}
      <Section tone="muted" labelledBy="work-title">
        <SectionHeader
          id="work-title"
          eyebrow="Work"
          title="Proof, with dates"
          sub="Every case study shows a baseline, a result and the period it happened in."
        />
        {featured.length > 0 ? (
          <div className="grid gap-6 md:grid-cols-3">
            {featured.map((c) => (
              <CaseStudyCard key={c.slug} study={c} />
            ))}
          </div>
        ) : (
          <Card className="flex flex-col items-start gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="font-bold">
                Our first case studies are being published.
              </p>
              <p className="text-muted mt-1">
                Each one will follow the same structure: the challenge, what we
                did, how TroviqAI was used, and dated results.
              </p>
            </div>
            <ButtonLink href="/book-a-call/" variant="secondary">
              Ask us for references
            </ButtonLink>
          </Card>
        )}
      </Section>

      {/* 9. Solutions by stage */}
      <Section labelledBy="stage-title">
        <SectionHeader
          id="stage-title"
          eyebrow="Solutions by stage"
          title="Built for where you are right now"
          sub="What a pre-seed founder needs is not what a Series A team needs. Pick your stage."
        />
        <div className="grid gap-6 md:grid-cols-3">
          {stageSolutions.map((s) => {
            const plan = s.packageId ? planById(s.packageId) : null;
            return (
              <Link
                key={s.slug}
                href={`/solutions/${s.slug}/`}
                className="group rounded-card border-line bg-surface shadow-card hover:border-primary flex flex-col border p-6 transition-colors"
              >
                <p className="text-muted text-sm">{s.team}</p>
                <h3 className="mt-1 text-2xl font-bold">{s.title}</h3>
                <p className="mt-3 flex-1">{s.mainNeed}</p>
                {plan && (
                  <p className="mt-5 text-sm">
                    Recommended:{" "}
                    <span className="text-primary font-bold">{plan.name}</span>
                  </p>
                )}
                <span className="text-primary mt-4 inline-flex items-center gap-1 text-sm font-bold">
                  See the {s.title.toLowerCase()} plan
                  <ArrowRight
                    aria-hidden
                    className="size-4 transition-transform group-hover:translate-x-0.5"
                  />
                </span>
              </Link>
            );
          })}
        </div>
        <ul className="text-muted mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm">
          {fitChecks.map((f) => (
            <li key={f} className="flex items-center gap-2">
              <CheckCircle2 aria-hidden className="text-primary size-4" /> {f}
            </li>
          ))}
          <li>
            <Link
              href="/why-us/"
              className="text-primary font-bold hover:underline"
            >
              Is this you? See who we&apos;re for
            </Link>
          </li>
        </ul>
      </Section>

      {/* 10. Pricing teaser */}
      <Section tone="muted" labelledBy="pricing-title">
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div className="max-w-2xl">
            <Eyebrow className="mb-3">Pricing</Eyebrow>
            <h2 id="pricing-title" className="text-2xl font-bold md:text-3xl">
              Published prices. Month-to-month. No lock-in.
            </h2>
            <p className="text-muted mt-4 text-lg">
              Three packages, from a one-off Launch Sprint to an embedded Scale
              team. Every retainer runs on a 30-day rolling contract.
            </p>
          </div>
          <ButtonLink href="/pricing/" size="lg" variant="secondary" arrow>
            See plans and prices
          </ButtonLink>
        </div>
      </Section>

      {/* 11. Testimonials: hidden until real, named quotes exist */}
      {testimonials.length > 0 && (
        <Section labelledBy="testimonials-title">
          <SectionHeader
            id="testimonials-title"
            eyebrow="Founders on working with us"
            title="In their words"
          />
          <div className="grid gap-6 md:grid-cols-3">
            {testimonials.slice(0, 3).map((t) => (
              <TestimonialCard key={t.name} t={t} />
            ))}
          </div>
        </Section>
      )}

      {/* 12. Latest insights: hidden until articles are published (E12) */}
      {insights.length > 0 && (
        <Section labelledBy="insights-title">
          <SectionHeader
            id="insights-title"
            eyebrow="Latest insights"
            title="Dated playbooks for startup growth"
          />
          <div className="grid gap-6 md:grid-cols-3">
            {insights.map((a) => (
              <ArticleCard key={a.slug} a={a} />
            ))}
          </div>
        </Section>
      )}

      {/* 13. Final CTA */}
      <CTABand location="home_final" />
    </>
  );
}
