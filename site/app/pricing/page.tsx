import { CalendarCheck, Plus } from "lucide-react";
import { PageHeader } from "@/components/sections/PageHeader";
import { CTABand } from "@/components/sections/CTABand";
import { Placeholder, Section, SectionHeader } from "@/components/ui/Layout";
import { PricingCard } from "@/components/ui/Cards";
import { ComparisonTable } from "@/components/ui/ComparisonTable";
import { FaqAccordion } from "@/components/ui/Accordion";
import { Estimator } from "@/components/pricing/Estimator";
import { JsonLd, faqSchema } from "@/components/seo/JsonLd";
import { addOns, costComparison, plans, pricingFaqs } from "@/content/pricing";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Pricing: Startup Marketing Packages | Dvipara Studios",
  description:
    "Published prices for the Launch Sprint, Growth Retainer and Scale Retainer. Month-to-month on a 30-day rolling contract, no lock-in.",
  path: "/pricing/",
});

export default function Page() {
  return (
    <>
      {/* 1. Hero: no lock-in stays above the fold */}
      <PageHeader
        crumbs={[{ label: "Pricing" }]}
        eyebrow="Pricing"
        title="Simple pricing. Month-to-month. No lock-in."
        sub="Every retainer runs on a 30-day rolling contract."
      >
        <p className="bg-soft text-primary inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-bold">
          <CalendarCheck aria-hidden className="size-4" /> Stop any time with 30
          days&apos; notice
        </p>
      </PageHeader>

      {/* 2. Packages */}
      <Section labelledBy="plans-title" className="pt-14 md:pt-20">
        <h2 id="plans-title" className="sr-only">
          Packages
        </h2>
        <div className="grid gap-8 pt-3 lg:grid-cols-3">
          {plans.map((p) => (
            <PricingCard key={p.id} plan={p} showNotIncluded />
          ))}
        </div>
        <p className="text-muted mt-6 text-sm">
          Prices exclude GST. Ad spend is paid directly to ad platforms and is
          never part of our fee.
        </p>
      </Section>

      {/* 3. Add-ons */}
      <Section tone="muted" labelledBy="addons-title">
        <SectionHeader
          id="addons-title"
          eyebrow="Add-ons"
          title="Need something extra?"
          sub="Add these to any plan, for one month or as long as you need."
        />
        <ul className="grid gap-4 md:grid-cols-2">
          {addOns.map((a) => (
            <li
              key={a.name}
              className="rounded-card border-line bg-surface flex flex-wrap items-start justify-between gap-4 border p-5"
            >
              <div className="flex min-w-0 flex-1 gap-3">
                <Plus
                  aria-hidden
                  className="text-primary mt-1 size-4 shrink-0"
                  strokeWidth={2.5}
                />
                <div>
                  <p className="font-bold">{a.name}</p>
                  <p className="text-muted text-sm">{a.description}</p>
                </div>
              </div>
              <p className="font-bold">
                {a.priceFrom ? (
                  `From ${a.priceFrom}`
                ) : (
                  <Placeholder>₹ from</Placeholder>
                )}
              </p>
            </li>
          ))}
        </ul>
      </Section>

      {/* 4. Estimator */}
      <Section labelledBy="estimator-title">
        <SectionHeader
          id="estimator-title"
          eyebrow="Estimator"
          title="Which plan fits you?"
          sub="Answer three questions to see the plan we'd suggest and its price range. Your final price is confirmed in a proposal."
        />
        <Estimator />
      </Section>

      {/* 5. Cost comparison */}
      <Section tone="muted" labelledBy="compare-title">
        <SectionHeader
          id="compare-title"
          eyebrow="Compare"
          title="Us, or a 4-person in-house team?"
          sub="A strategist, an SEO and content lead, a performance marketer and a lifecycle marketer, compared with one retainer."
        />
        <ComparisonTable
          caption={costComparison.caption}
          columns={costComparison.columns}
          rows={costComparison.rows}
        />
        <p className="text-muted mt-4 text-sm">
          In-house salary ranges are estimates.{" "}
          <Placeholder>
            salary ranges for 4 roles, with source and date
          </Placeholder>
        </p>
      </Section>

      {/* 6. FAQ */}
      <Section labelledBy="faq-title">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr]">
          <SectionHeader
            id="faq-title"
            eyebrow="FAQ"
            title="Pricing questions"
          />
          <FaqAccordion items={pricingFaqs} />
        </div>
      </Section>

      {/* 7. CTA */}
      <CTABand
        title="Not sure which plan? Start with a free analysis"
        location="pricing_cta"
      />
      <JsonLd data={faqSchema(pricingFaqs)} />
    </>
  );
}
