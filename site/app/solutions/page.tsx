import { PageHeader } from "@/components/sections/PageHeader";
import { CTABand } from "@/components/sections/CTABand";
import { Section, SectionHeader } from "@/components/ui/Layout";
import { SolutionCard } from "@/components/ui/SolutionCard";
import { industrySolutions, stageSolutions } from "@/content/solutions";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Marketing by Startup Stage and Industry | Dvipara Studios",
  description:
    "Growth plans for pre-seed, seed and Series A startups in SaaS, D2C, fintech and edtech.",
  path: "/solutions/",
});

export default function Page() {
  return (
    <>
      <PageHeader
        crumbs={[{ label: "Solutions" }]}
        eyebrow="Solutions"
        title="A plan for where you are now"
        sub="What a pre-seed team needs is very different from a Series A company. Pick your stage or your sector to see the plan we'd recommend."
      />
      <Section labelledBy="stage-title">
        <SectionHeader
          id="stage-title"
          eyebrow="By stage"
          title="Pre-seed, seed or Series A"
        />
        <div className="grid gap-6 md:grid-cols-3">
          {stageSolutions.map((s) => (
            <SolutionCard key={s.slug} s={s} />
          ))}
        </div>
      </Section>
      <Section tone="muted" labelledBy="industry-title">
        <SectionHeader
          id="industry-title"
          eyebrow="By industry"
          title="SaaS, D2C, fintech or edtech"
        />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {industrySolutions.map((s) => (
            <SolutionCard key={s.slug} s={s} />
          ))}
        </div>
      </Section>
      <CTABand location="solutions_index" />
    </>
  );
}
