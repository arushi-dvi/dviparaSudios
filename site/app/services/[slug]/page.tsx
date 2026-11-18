import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check, X } from "lucide-react";
import { serviceBySlug, services } from "@/content/services";
import { agentById } from "@/content/troviqai";
import { planById } from "@/content/pricing";
import { caseStudies } from "@/content/proof";
import { site } from "@/content/site";
import { Breadcrumbs } from "@/components/sections/PageHeader";
import { CTABand } from "@/components/sections/CTABand";
import { Steps } from "@/components/sections/Steps";
import { ButtonLink } from "@/components/ui/Button";
import {
  Card,
  Container,
  Eyebrow,
  Placeholder,
  Section,
  SectionHeader,
} from "@/components/ui/Layout";
import { CaseStudyCard } from "@/components/ui/Cards";
import { FaqAccordion } from "@/components/ui/Accordion";
import { JsonLd, faqSchema } from "@/components/seo/JsonLd";
import { pageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const s = serviceBySlug(slug);
  if (!s) return {};
  return pageMetadata({
    title: s.metaTitle,
    description: s.metaDescription,
    path: `/services/${s.slug}/`,
  });
}

// E07: one template, 7 pages, all from content/services.ts.
export default async function ServicePage({
  params,
}: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const s = serviceBySlug(slug);
  if (!s) notFound();

  const study = s.relatedCaseStudy
    ? caseStudies.find((c) => c.slug === s.relatedCaseStudy)
    : caseStudies.find((c) => c.services.includes(s.slug));
  const packages = s.includedIn.map(planById);

  return (
    <>
      {/* 1. Hero */}
      <section className="border-line border-b pt-8 pb-16 md:pt-10 md:pb-20">
        <Container>
          <Breadcrumbs
            items={[
              { label: "Services", href: "/services/" },
              { label: s.shortTitle },
            ]}
          />
          <div className="max-w-3xl">
            <Eyebrow className="mb-3">{s.title}</Eyebrow>
            <h1 className="text-3xl font-bold md:text-4xl">{s.outcome}</h1>
            <p className="text-muted mt-5 text-lg md:text-xl">{s.summary}</p>
            <p className="mt-4">
              <span className="font-bold">For: </span>
              <span className="text-muted">{s.forWho[0]}.</span>
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <ButtonLink href="/book-a-call/" size="lg">
                Book a strategy call
              </ButtonLink>
              <ButtonLink href="/free-growth-analysis/" variant="link" arrow>
                Or get a free growth analysis
              </ButtonLink>
            </div>
          </div>
        </Container>
      </section>

      {/* 2. Fit */}
      <Section labelledBy="fit-title">
        <SectionHeader id="fit-title" eyebrow="Fit" title="Is this for you?" />
        <div className="grid gap-6 md:grid-cols-2">
          <Card>
            <h3 className="text-lg font-bold">A good fit if you are</h3>
            <ul className="mt-4 space-y-3">
              {s.forWho.map((f) => (
                <li key={f} className="flex gap-3">
                  <Check
                    aria-hidden
                    className="text-primary mt-1 size-4 shrink-0"
                    strokeWidth={2.5}
                  />
                  {f}
                </li>
              ))}
            </ul>
          </Card>
          <Card className="bg-surface-2">
            <h3 className="text-lg font-bold">Not the right fit for</h3>
            <ul className="mt-4 space-y-3">
              {s.notFor.map((f) => (
                <li key={f} className="text-muted flex gap-3">
                  <X
                    aria-hidden
                    className="mt-1 size-4 shrink-0"
                    strokeWidth={2.5}
                  />
                  {f}
                </li>
              ))}
            </ul>
          </Card>
        </div>
      </Section>

      {/* 3. Deliverables */}
      <Section tone="muted" labelledBy="deliverables-title">
        <SectionHeader
          id="deliverables-title"
          eyebrow="Deliverables"
          title="What you get"
        />
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {s.deliverables.map((d) => (
            <li
              key={d}
              className="rounded-card border-line bg-surface flex gap-3 border p-5"
            >
              <Check
                aria-hidden
                className="text-primary mt-1 size-4 shrink-0"
                strokeWidth={2.5}
              />
              <span className="font-bold">{d}</span>
            </li>
          ))}
        </ul>
      </Section>

      {/* 4. TroviqAI */}
      <Section labelledBy="agents-title">
        <SectionHeader
          id="agents-title"
          eyebrow="Powered by TroviqAI"
          title="How TroviqAI helps"
          sub="AI does the volume. Your strategist approves everything before it's used or sent."
        />
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {s.agents.map(({ id, role }) => {
            const a = agentById(id);
            return (
              <Card key={id}>
                <p className="text-primary text-sm font-bold tracking-[0.12em] uppercase">
                  {a.code} · {a.name}
                </p>
                <p className="mt-2">{role}</p>
              </Card>
            );
          })}
        </div>
        <ButtonLink href="/troviqai/" variant="link" arrow className="mt-6">
          See all TroviqAI agents
        </ButtonLink>
      </Section>

      {/* 5. Process */}
      <Section tone="muted" labelledBy="process-title">
        <SectionHeader
          id="process-title"
          eyebrow="Process"
          title="From kickoff to live in 14 days"
        />
        <Steps
          steps={s.process.map((p) => ({
            title: p.title,
            body: p.detail,
            meta: (
              <span className="bg-soft text-primary rounded-full px-3 py-1 text-sm font-bold">
                {p.when}
              </span>
            ),
          }))}
        />
      </Section>

      {/* 6. Pricing */}
      <Section labelledBy="price-title">
        <div className="rounded-card border-line bg-surface shadow-card grid gap-8 border p-6 md:grid-cols-[1fr_auto] md:items-center md:p-10">
          <div>
            <Eyebrow className="mb-3">Pricing</Eyebrow>
            <h2 id="price-title" className="text-2xl font-bold md:text-3xl">
              {s.priceFrom ? (
                `From ${s.priceFrom} / month`
              ) : (
                <>
                  From <Placeholder>₹ price</Placeholder> / month
                </>
              )}
            </h2>
            <p className="text-muted mt-3">
              Included in{" "}
              {packages.map((p, i) => (
                <span key={p.id}>
                  <Link
                    href="/pricing/"
                    className="text-primary font-bold hover:underline"
                  >
                    {p.name}
                  </Link>
                  {i < packages.length - 2
                    ? ", "
                    : i === packages.length - 2
                      ? " and "
                      : ""}
                </span>
              ))}
              . Month-to-month, 30-day rolling. Ad spend is never included.
            </p>
          </div>
          <ButtonLink href="/pricing/" variant="secondary" size="lg">
            Compare plans
          </ButtonLink>
        </div>
      </Section>

      {/* 7. Case study (hidden until a real one exists) */}
      {study && (
        <Section tone="muted" labelledBy="case-title">
          <SectionHeader id="case-title" eyebrow="Proof" title="Results" />
          <div className="max-w-xl">
            <CaseStudyCard study={study} />
          </div>
        </Section>
      )}

      {/* 8. FAQ */}
      <Section labelledBy="faq-title">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr]">
          <SectionHeader
            id="faq-title"
            eyebrow="FAQ"
            title={`${s.shortTitle} questions`}
          />
          <FaqAccordion items={s.faqs} />
        </div>
      </Section>

      {/* Other services */}
      <Section tone="muted" labelledBy="more-title" className="py-12 md:py-16">
        <h2 id="more-title" className="text-lg font-bold">
          Other services
        </h2>
        <ul className="mt-4 flex flex-wrap gap-2">
          {services
            .filter((o) => o.slug !== s.slug)
            .map((o) => (
              <li key={o.slug}>
                <Link
                  href={`/services/${o.slug}/`}
                  className="border-line bg-surface hover:border-primary hover:text-primary inline-flex items-center gap-1 rounded-full border px-4 py-2 text-sm font-bold transition-colors"
                >
                  {o.shortTitle}
                  <ArrowRight aria-hidden className="size-3.5" />
                </Link>
              </li>
            ))}
        </ul>
      </Section>

      {/* 9. CTA */}
      <CTABand location={`service_${s.slug}`} />

      <JsonLd data={faqSchema(s.faqs)} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: s.title,
          serviceType: s.primaryKeyword,
          description: s.metaDescription,
          url: `${site.url}/services/${s.slug}/`,
          provider: { "@type": "Organization", name: site.name, url: site.url },
          areaServed: "IN",
        }}
      />
    </>
  );
}
