import { PageHeader } from "@/components/sections/PageHeader";
import { CTABand } from "@/components/sections/CTABand";
import { Section } from "@/components/ui/Layout";
import { ServiceCard } from "@/components/ui/Cards";
import { ButtonLink } from "@/components/ui/Button";
import { services } from "@/content/services";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Startup Marketing Services | Dvipara Studios",
  description:
    "GTM strategy, SEO and AI search, content, performance ads, lifecycle email, CRO and launch PR for startups.",
  path: "/services/",
});

export default function Page() {
  return (
    <>
      <PageHeader
        crumbs={[{ label: "Services" }]}
        eyebrow="Services"
        title="Seven ways we grow startups"
        sub="Each service is run by a senior strategist, with TroviqAI's agents doing the research, drafting and measurement. Most clients start with one or two."
      >
        <div className="flex flex-wrap gap-3">
          <ButtonLink href="/book-a-call/" size="lg">
            Book a strategy call
          </ButtonLink>
          <ButtonLink href="/pricing/" variant="secondary" size="lg">
            See plans and prices
          </ButtonLink>
        </div>
      </PageHeader>
      <Section>
        <h2 className="sr-only">All services</h2>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <ServiceCard key={s.slug} service={s} />
          ))}
        </div>
      </Section>
      <CTABand title="Not sure where to start?" location="services_index" />
    </>
  );
}
