import { notFound } from "next/navigation";
import { AlertTriangle, CheckCircle2, Scale } from "lucide-react";
import { solutionBySlug, solutions } from "@/content/solutions";
import { serviceBySlug } from "@/content/services";
import { planById } from "@/content/pricing";
import { caseStudies } from "@/content/proof";
import { Breadcrumbs } from "@/components/sections/PageHeader";
import { CTABand } from "@/components/sections/CTABand";
import { ButtonLink } from "@/components/ui/Button";
import {
  Card,
  Container,
  Eyebrow,
  Section,
  SectionHeader,
} from "@/components/ui/Layout";
import { CaseStudyCard, PricingCard, ServiceCard } from "@/components/ui/Cards";
import { pageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return solutions.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/solutions/[slug]">) {
  const { slug } = await params;
  const s = solutionBySlug(slug);
  if (!s) return {};
  return pageMetadata({
    title: s.metaTitle,
    description: s.metaDescription,
    path: `/solutions/${s.slug}/`,
  });
}

// E08: one template, 7 pages, all from content/solutions.ts.
export default async function SolutionPage({
  params,
}: PageProps<"/solutions/[slug]">) {
  const { slug } = await params;
  const s = solutionBySlug(slug);
  if (!s) notFound();

  const isStage = s.kind === "stage";
  const plan = planById(s.packageId);
  const svc = s.services.map((x) => serviceBySlug(x)!).filter(Boolean);
  const study = caseStudies.find((c) =>
    isStage ? c.stage === s.slug : c.industry === s.slug,
  );
  // "pre-seed", "Series A", "SaaS", "fintech": keep proper nouns and acronyms.
  const label = /^(SaaS|D2C|Series A)$/.test(s.title)
    ? s.title
    : s.title.toLowerCase();
  const planHref = isStage
    ? `/free-growth-analysis/?stage=${s.slug}`
    : "/free-growth-analysis/";

  return (
    <>
      {/* 1. Hero */}
      <section className="border-line border-b pt-8 pb-16 md:pt-10 md:pb-20">
        <Container>
          <Breadcrumbs
            items={[
              { label: "Solutions", href: "/solutions/" },
              { label: s.title },
            ]}
          />
          <div className="max-w-3xl">
            <Eyebrow className="mb-3">
              {isStage ? `Stage · ${s.team}` : "Industry"}
            </Eyebrow>
            <h1 className="text-3xl font-bold md:text-4xl">
              Marketing for {label} startups
            </h1>
            <p className="text-muted mt-5 text-lg md:text-xl">{s.pain}</p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <ButtonLink href={planHref} size="lg">
                {isStage ? "Get my stage plan" : "Get my growth plan"}
              </ButtonLink>
              <ButtonLink href="/book-a-call/" variant="link" arrow>
                Or book a strategy call
              </ButtonLink>
            </div>
          </div>
        </Container>
      </section>

      {/* 2. Pains */}
      <Section labelledBy="pains-title">
        <SectionHeader
          id="pains-title"
          eyebrow="Sound familiar?"
          title={`What ${label} teams tell us`}
        />
        <div className="grid gap-6 md:grid-cols-3">
          {s.pains.map((p) => (
            <Card key={p.title}>
              <AlertTriangle
                aria-hidden
                className="text-accent size-6"
                strokeWidth={1.75}
              />
              <h3 className="mt-4 text-lg font-bold">{p.title}</h3>
              <p className="text-muted mt-2">{p.body}</p>
            </Card>
          ))}
        </div>
        {s.channels && (
          <div className="mt-12 grid gap-8 lg:grid-cols-2">
            <div>
              <h3 className="text-lg font-bold">Channels that work</h3>
              <ul className="mt-4 space-y-3">
                {s.channels.map((c) => (
                  <li key={c} className="flex gap-3">
                    <CheckCircle2
                      aria-hidden
                      className="text-primary mt-0.5 size-5 shrink-0"
                    />
                    {c}
                  </li>
                ))}
              </ul>
            </div>
            {s.compliance && (
              <Card className="bg-surface-2">
                <Scale
                  aria-hidden
                  className="text-primary size-6"
                  strokeWidth={1.75}
                />
                <h3 className="mt-3 text-lg font-bold">Compliance notes</h3>
                <p className="text-muted mt-2">{s.compliance}</p>
              </Card>
            )}
          </div>
        )}
      </Section>

      {/* 3. Recommended package */}
      <Section tone="muted" labelledBy="package-title">
        <div className="grid items-center gap-10 lg:grid-cols-[1fr_minmax(0,400px)] [&>*]:min-w-0">
          <div>
            <SectionHeader
              id="package-title"
              eyebrow="Recommended package"
              title={`Start with the ${plan.name}`}
              sub={plan.summary}
            />
            <ButtonLink href="/pricing/" variant="link" arrow className="-mt-6">
              Compare all plans
            </ButtonLink>
          </div>
          <PricingCard plan={plan} />
        </div>
      </Section>

      {/* 4. 90-day plan */}
      <Section labelledBy="plan-title">
        <SectionHeader
          id="plan-title"
          eyebrow="Your first 90 days"
          title="The plan, month by month"
        />
        <ol className="grid gap-6 md:grid-cols-3">
          {s.plan.map((m, i) => (
            <li
              key={m.month}
              className="rounded-card border-line bg-surface shadow-card border p-6"
            >
              <p className="text-primary text-sm font-bold tracking-[0.12em] uppercase">
                {m.month}
              </p>
              <h3 className="mt-2 text-lg font-bold">
                <span className="sr-only">Step {i + 1}: </span>
                {m.title}
              </h3>
              <ul className="text-muted mt-4 space-y-2.5">
                {m.items.map((it) => (
                  <li key={it} className="flex gap-2.5">
                    <span
                      aria-hidden
                      className="bg-accent mt-2.5 size-1.5 shrink-0 rounded-full"
                    />
                    {it}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </Section>

      {/* 5. Services */}
      <Section tone="muted" labelledBy="services-title">
        <SectionHeader
          id="services-title"
          eyebrow="Services we'd use"
          title="What goes into the plan"
        />
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {svc.map((x) => (
            <ServiceCard key={x.slug} service={x} />
          ))}
        </div>
      </Section>

      {/* 6. Case study (hidden until a real one exists) */}
      {study && (
        <Section labelledBy="case-title">
          <SectionHeader id="case-title" eyebrow="Proof" title="Results" />
          <div className="max-w-xl">
            <CaseStudyCard study={study} />
          </div>
        </Section>
      )}

      {/* 7. Fit check */}
      <Section labelledBy="fit-title">
        <div className="rounded-card bg-soft p-6 md:p-10">
          <h2 id="fit-title" className="text-2xl font-bold">
            You&apos;re in the right place if…
          </h2>
          <ul className="mt-6 grid gap-4 md:grid-cols-2">
            {s.fitCheck.map((f) => (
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
      </Section>

      {/* 8. CTA with stage pre-filled */}
      <CTABand
        title={isStage ? "Get your stage plan" : "Get your growth plan"}
        stage={isStage ? s.slug : undefined}
        location={`solution_${s.slug}`}
      />
    </>
  );
}
