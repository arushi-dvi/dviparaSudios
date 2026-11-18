import { Info } from "lucide-react";
import { PageHeader } from "@/components/sections/PageHeader";
import { CTABand } from "@/components/sections/CTABand";
import { Section, SectionHeader } from "@/components/ui/Layout";
import { TestimonialCard } from "@/components/ui/Cards";
import { WorkGrid } from "@/components/work/WorkGrid";
import { caseStudies, testimonials, workCaseStudies } from "@/content/proof";
import { services } from "@/content/services";
import { industrySolutions, stageSolutions } from "@/content/solutions";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Our Work: Startup Growth Case Studies | Dvipara Studios",
  description:
    "Case studies with baselines, results and dates. See how startups grow with Dvipara Studios and TroviqAI.",
  path: "/work/",
});

export default function Page() {
  const onlySamples = caseStudies.length === 0;
  return (
    <>
      <PageHeader
        crumbs={[{ label: "Work" }]}
        eyebrow="Work"
        title="Results, with dates."
        sub="Every case study shows where the client started, what changed and when. We publish client names and numbers only with written approval."
      />

      <Section labelledBy="cases-title">
        <h2 id="cases-title" className="sr-only">
          Case studies
        </h2>
        {onlySamples && (
          <div className="rounded-card border-accent bg-surface mb-8 flex gap-4 border border-dashed p-5">
            <Info aria-hidden className="text-primary mt-0.5 size-5 shrink-0" />
            <div>
              <p className="font-bold">
                Our first case studies are being published.
              </p>
              <p className="text-muted mt-1">
                Until clients approve their numbers, the entries below are
                labelled samples that show the structure every case study will
                follow. Their figures are illustrative, not results.
              </p>
            </div>
          </div>
        )}
        <WorkGrid
          studies={workCaseStudies}
          serviceOptions={services.map((s) => ({
            value: s.slug,
            label: s.shortTitle,
          }))}
          stageOptions={stageSolutions.map((s) => ({
            value: s.slug,
            label: s.title,
          }))}
          industryOptions={industrySolutions.map((s) => ({
            value: s.slug,
            label: s.title,
          }))}
        />
      </Section>

      <Section tone="muted" labelledBy="testimonials-title">
        <SectionHeader
          id="testimonials-title"
          eyebrow="Testimonials"
          title="What founders say"
        />
        {testimonials.length > 0 ? (
          <div className="grid gap-6 md:grid-cols-3">
            {testimonials.map((t) => (
              <TestimonialCard key={t.name} t={t} />
            ))}
          </div>
        ) : (
          <p className="text-muted max-w-xl">
            Testimonials appear here once clients have approved them in writing.
          </p>
        )}
      </Section>

      <CTABand title="Get similar results" location="work_cta" />
    </>
  );
}
