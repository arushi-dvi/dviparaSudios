import Link from "next/link";
import { notFound } from "next/navigation";
import { AlertTriangle, Lightbulb, Quote } from "lucide-react";
import { caseStudies, caseStudyBySlug, workCaseStudies } from "@/content/proof";
import { agentById } from "@/content/troviqai";
import { serviceBySlug } from "@/content/services";
import { solutionBySlug } from "@/content/solutions";
import { Breadcrumbs } from "@/components/sections/PageHeader";
import { CTABand } from "@/components/sections/CTABand";
import {
  Card,
  Container,
  Eyebrow,
  Section,
  SectionHeader,
} from "@/components/ui/Layout";
import { ServiceCard } from "@/components/ui/Cards";
import { ResultsChart } from "@/components/work/ResultsChart";
import { pageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  // E10 hard rule: warn at build time about real entries without approval.
  for (const c of caseStudies) {
    if (!c.isSample && !c.approvalOnFile) {
      console.warn(
        `[E10] Case study "${c.slug}" has no written approval on file (approvalOnFile: false). Do not publish client names or numbers without it.`,
      );
    }
  }
  return workCaseStudies.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const c = caseStudyBySlug(slug);
  if (!c) return {};
  return pageMetadata({
    title: c.isSample
      ? `Sample Case Study Structure | Dvipara Studios`
      : `${c.client}: ${c.headlineMetric.label} | Dvipara Studios`,
    description: c.summary,
    path: `/work/${c.slug}/`,
    noindex: c.isSample,
  });
}

export default async function CaseStudyPage({
  params,
}: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const c = caseStudyBySlug(slug);
  if (!c || !workCaseStudies.includes(c)) notFound();

  const related = c.services.map((s) => serviceBySlug(s)!).filter(Boolean);
  const stageTitle = solutionBySlug(c.stage)?.title ?? c.stage;

  return (
    <>
      {/* 1. Header */}
      <section className="border-line border-b pt-8 pb-16 md:pt-10 md:pb-20">
        <Container>
          <Breadcrumbs
            items={[{ label: "Work", href: "/work/" }, { label: c.client }]}
          />
          {c.isSample && (
            <p className="border-accent bg-surface mb-6 inline-flex items-center gap-2 rounded-full border border-dashed px-4 py-1.5 text-sm font-bold">
              <AlertTriangle aria-hidden className="text-accent size-4" />
              Sample: illustrative structure. Figures are not client results.
            </p>
          )}
          <div className="max-w-3xl">
            <Eyebrow className="mb-3">
              {c.sector} · {stageTitle}
            </Eyebrow>
            <h1 className="text-3xl font-bold md:text-4xl">
              {c.headlineMetric.label}: {c.headlineMetric.baseline}{" "}
              <span aria-hidden className="text-accent">
                →
              </span>
              <span className="sr-only">to</span> {c.headlineMetric.result}
            </h1>
            <p className="text-muted mt-5 text-lg md:text-xl">{c.summary}</p>
            <p className="text-muted mt-4 text-sm">
              {c.client} · {c.period} · Published{" "}
              <time dateTime={c.date}>{c.date}</time>
            </p>
          </div>
        </Container>
      </section>

      {/* 2. At a glance */}
      <Section labelledBy="glance-title">
        <SectionHeader
          id="glance-title"
          eyebrow="At a glance"
          title="Results"
        />
        <dl className="grid gap-6 md:grid-cols-3">
          {c.stats.map((s) => (
            <div key={s.label} className="border-accent border-l-2 pl-5">
              <dt className="text-muted">{s.label}</dt>
              <dd className="mt-1 text-3xl font-bold tracking-tight">
                {s.baseline}{" "}
                <span aria-hidden className="text-accent">
                  →
                </span>
                <span className="sr-only">to</span> {s.result}
              </dd>
              <dd className="text-muted mt-1 text-sm">{s.period}</dd>
            </div>
          ))}
        </dl>
      </Section>

      {/* 3–5. Story */}
      <Section tone="muted" labelledBy="story-title">
        <h2 id="story-title" className="sr-only">
          The story
        </h2>
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr] [&>*]:min-w-0">
          <div className="space-y-10">
            <div>
              <h3 className="text-xl font-bold">The challenge</h3>
              <p className="text-muted mt-3 text-lg">{c.challenge}</p>
            </div>
            <div>
              <h3 className="text-xl font-bold">What we did</h3>
              <p className="text-muted mt-3 text-lg">{c.approach.strategy}</p>
              <ul className="mt-4 space-y-2.5">
                {c.approach.actions.map((a) => (
                  <li key={a} className="flex gap-2.5">
                    <span
                      aria-hidden
                      className="bg-accent mt-2.5 size-1.5 shrink-0 rounded-full"
                    />
                    {a}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <Card>
            <h3 className="text-lg font-bold">How TroviqAI was used</h3>
            <ul className="mt-4 space-y-4">
              {c.troviqaiRole.map(({ id, role }) => {
                const a = agentById(id);
                return (
                  <li key={id}>
                    <span className="bg-soft text-primary inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-sm font-bold">
                      <span className="font-normal">{a.code}</span> {a.name}
                    </span>
                    <p className="text-muted mt-1.5">{role}</p>
                  </li>
                );
              })}
            </ul>
            <Link
              href="/troviqai/"
              className="text-primary mt-5 inline-block text-sm font-bold hover:underline"
            >
              About TroviqAI
            </Link>
          </Card>
        </div>
      </Section>

      {/* 6. Results chart */}
      <Section labelledBy="results-title">
        <SectionHeader
          id="results-title"
          eyebrow="Results"
          title="What changed, month by month"
          sub={c.results}
        />
        <ResultsChart label={c.chart.label} points={c.chart.points} />
      </Section>

      {/* 7. What didn't work */}
      <Section tone="muted" labelledBy="lesson-title">
        <div className="flex max-w-3xl gap-4">
          <Lightbulb
            aria-hidden
            className="text-accent mt-1 size-7 shrink-0"
            strokeWidth={1.75}
          />
          <div>
            <h2 id="lesson-title" className="text-2xl font-bold">
              What didn&apos;t work
            </h2>
            <p className="text-muted mt-3 text-lg">{c.lesson}</p>
          </div>
        </div>
      </Section>

      {/* 8. Client quote (only when approved) */}
      {c.quote && (
        <Section labelledBy="quote-title">
          <h2 id="quote-title" className="sr-only">
            Client quote
          </h2>
          <figure className="max-w-3xl">
            <Quote aria-hidden className="text-accent size-8" />
            <blockquote className="mt-4 text-2xl font-bold">
              {c.quote.text}
            </blockquote>
            <figcaption className="text-muted mt-4">
              {c.quote.name}, {c.quote.role}
            </figcaption>
          </figure>
        </Section>
      )}

      {/* 9. Related services + CTA */}
      <Section labelledBy="related-title">
        <SectionHeader
          id="related-title"
          eyebrow="Services used"
          title="Related services"
        />
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {related.map((s) => (
            <ServiceCard key={s.slug} service={s} />
          ))}
        </div>
      </Section>
      <CTABand title="Get similar results" location={`case_${c.slug}`} />
    </>
  );
}
