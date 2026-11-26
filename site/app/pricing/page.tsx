import { CalendarDays, ExternalLink } from "lucide-react";
import { PageHeader } from "@/components/sections/PageHeader";
import { CTABand } from "@/components/sections/CTABand";
import { Card, Section } from "@/components/ui/Layout";
import { ButtonLink } from "@/components/ui/Button";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Pricing | Dvipara Studios",
  description:
    "Our pricing is scoped to what your startup needs. See pricing details on the TroviqAI website, or book a free 30-minute strategy call.",
  path: "/pricing/",
});

// Leadership decision (Nov 2026): no prices on this site. Visitors go to
// TroviqAI's pricing page or book a call.
export default function Page() {
  return (
    <>
      <PageHeader
        crumbs={[{ label: "Pricing" }]}
        eyebrow="Pricing"
        title="Pricing that fits what you need"
        sub="What you pay depends on the services and AI agents you need, not a one-size-fits-all package."
      />

      <Section labelledBy="pricing-options" className="pt-14 md:pt-20">
        <h2 id="pricing-options" className="sr-only">
          Ways to get pricing
        </h2>
        <div className="grid gap-6 md:grid-cols-2">
          <Card className="flex flex-col p-6 md:p-8">
            <span className="bg-soft text-primary grid size-11 place-items-center rounded-full">
              <ExternalLink aria-hidden className="size-5" />
            </span>
            <h3 className="mt-5 text-xl font-bold">See pricing on TroviqAI</h3>
            <p className="text-muted mt-2 flex-1">
              Our work runs on TroviqAI, the AI platform by{" "}
              {site.troviqai.owner}. Please refer to the TroviqAI website for
              pricing details.
            </p>
            <ButtonLink
              href={site.troviqai.pricingUrl}
              size="lg"
              className="mt-6 self-start"
            >
              Go to TroviqAI pricing
            </ButtonLink>
          </Card>

          <Card className="flex flex-col p-6 md:p-8">
            <span className="bg-soft text-primary grid size-11 place-items-center rounded-full">
              <CalendarDays aria-hidden className="size-5" />
            </span>
            <h3 className="mt-5 text-xl font-bold">Or book a call</h3>
            <p className="text-muted mt-2 flex-1">
              Tell a senior strategist where your startup is and what you need.
              We&apos;ll recommend a plan and tell you what it would cost. Free,
              30 minutes, no obligation.
            </p>
            <ButtonLink
              href="/book-a-call/"
              variant="secondary"
              size="lg"
              arrow
              className="mt-6 self-start"
            >
              Book a strategy call
            </ButtonLink>
          </Card>
        </div>
        <p className="text-muted mt-6 text-sm">
          Ad spend is paid directly to ad platforms and is never part of our
          fee.
        </p>
      </Section>

      <CTABand
        title="Not sure what you need? Start with a free analysis"
        location="pricing_cta"
      />
    </>
  );
}
