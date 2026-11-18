import { notFound } from "next/navigation";
import { agents } from "@/content/troviqai";
import { services } from "@/content/services";
import { plans } from "@/content/pricing";
import { articles } from "@/content/articles";
import { commitmentStats, sampleCaseStudies } from "@/content/proof";
import { Button, ButtonLink } from "@/components/ui/Button";
import {
  Card,
  Container,
  Eyebrow,
  Placeholder,
  SectionHeader,
} from "@/components/ui/Layout";
import { CheckboxField, SelectField, TextField } from "@/components/ui/Fields";
import { FaqAccordion } from "@/components/ui/Accordion";
import { ComparisonTable } from "@/components/ui/ComparisonTable";
import {
  AgentCard,
  AgentChip,
  ArticleCard,
  CaseStudyCard,
  PricingCard,
  ServiceCard,
  StatBlock,
  TeamCard,
  TestimonialCard,
} from "@/components/ui/Cards";
import { Steps } from "@/components/sections/Steps";
import { Breadcrumbs } from "@/components/sections/PageHeader";
import { CTABand } from "@/components/sections/CTABand";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Styleguide | Dvipara Studios",
  description: "Internal component reference.",
  path: "/styleguide/",
  noindex: true,
});

const swatches = [
  ["canvas", "bg-canvas"],
  ["surface", "bg-surface"],
  ["surface-2", "bg-surface-2"],
  ["soft", "bg-soft"],
  ["primary", "bg-primary"],
  ["accent", "bg-accent"],
  ["band", "bg-band"],
  ["ink", "bg-ink"],
  ["muted", "bg-muted"],
  ["line", "bg-line"],
];

function Block({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="border-line border-t py-12">
      <Eyebrow className="mb-6">{title}</Eyebrow>
      {children}
    </section>
  );
}

/** E02: every component in one place. Use the header toggle to check dark mode. Dev only. */
export default function Styleguide() {
  if (process.env.NODE_ENV === "production") notFound();

  return (
    <>
      <Container className="py-12">
        <h1 className="text-3xl font-bold">Styleguide</h1>
        <p className="text-muted mt-2">
          Deep Teal + Coral. Toggle the theme in the header to check dark mode.
        </p>

        <Block title="Colour tokens">
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-5">
            {swatches.map(([name, cls]) => (
              <div key={name}>
                <div className={`border-line h-16 rounded-lg border ${cls}`} />
                <p className="mt-2 text-sm font-bold">{name}</p>
              </div>
            ))}
          </div>
        </Block>

        <Block title="Type scale">
          <div className="space-y-3">
            <p className="text-4xl font-bold">Display 60</p>
            <p className="text-3xl font-bold">Heading 44</p>
            <p className="text-2xl font-bold">Heading 32</p>
            <p className="text-xl font-bold">Heading 24</p>
            <p className="text-lg">
              Lead 20: short sentences and real numbers.
            </p>
            <p>Body 17: Direct, founder to founder, numerate.</p>
            <p className="text-muted text-sm">
              Small 14: captions, dates, sources.
            </p>
          </div>
        </Block>

        <Block title="Buttons and markers">
          <div className="flex flex-wrap items-center gap-4">
            <Button>Primary</Button>
            <Button variant="secondary">Secondary</Button>
            <ButtonLink href="/" variant="link" arrow>
              Link style
            </ButtonLink>
            <Button disabled>Disabled</Button>
            <ButtonLink href="https://troviqai.com" variant="secondary">
              External
            </ButtonLink>
            <AgentChip id="scout" />
            <Placeholder>₹ price</Placeholder>
          </div>
        </Block>

        <Block title="Form fields">
          <div className="grid max-w-xl gap-5">
            <TextField
              id="sg-email"
              label="Work email"
              type="email"
              placeholder="you@startup.com"
              hint="We never share it."
            />
            <TextField
              id="sg-err"
              label="Website"
              defaultValue="not a url"
              error="Enter a valid website address."
            />
            <SelectField
              id="sg-stage"
              label="Stage"
              options={[
                { value: "pre-seed", label: "Pre-seed" },
                { value: "seed", label: "Seed" },
                { value: "series-a", label: "Series A" },
              ]}
            />
            <CheckboxField
              id="sg-consent"
              label="Send me marketing emails. I can unsubscribe any time."
            />
          </div>
        </Block>

        <Block title="Breadcrumb and section header">
          <Breadcrumbs
            items={[
              { label: "Services", href: "/services/" },
              { label: "SEO and AI search" },
            ]}
          />
          <SectionHeader
            eyebrow="Eyebrow"
            title="Section heading"
            sub="Supporting line in muted text."
          />
        </Block>

        <Block title="Cards">
          <div className="grid gap-6 md:grid-cols-3">
            <ServiceCard service={services[1]} />
            <AgentCard agent={agents[0]} />
            <Card>
              <p className="font-bold">Plain card</p>
              <p className="text-muted mt-2">Generic container.</p>
            </Card>
            <CaseStudyCard study={sampleCaseStudies[0]} />
            <TestimonialCard
              t={{
                quote: "[Real, approved quote goes here.]",
                name: "Founder name",
                role: "CEO",
                company: "Company",
              }}
            />
            <TeamCard
              m={{
                name: "Strategist name",
                role: "Growth strategist",
                history: "Ex-founder, operator history.",
                linkedin: "#",
              }}
            />
            <ArticleCard a={articles[0]} />
          </div>
        </Block>

        <Block title="Stat blocks">
          <div className="grid gap-8 sm:grid-cols-4">
            {commitmentStats.map((s) => (
              <StatBlock key={s.label} stat={s} />
            ))}
          </div>
        </Block>

        <Block title="Pricing cards">
          <div className="grid gap-6 pt-3 md:grid-cols-3">
            {plans.map((p) => (
              <PricingCard key={p.id} plan={p} />
            ))}
          </div>
        </Block>

        <Block title="Comparison table">
          <ComparisonTable
            caption="Sample comparison"
            columns={[
              "Dvipara Studios",
              "Traditional agency",
              "Freelancer",
              "In-house hire",
            ]}
            rows={[
              {
                label: "Time to launch",
                values: ["14 days", "6–8 weeks", "Varies", "3+ months to hire"],
              },
              {
                label: "Contract",
                values: [
                  "30-day rolling",
                  "6–12 months",
                  "Per project",
                  "Employment",
                ],
              },
            ]}
          />
        </Block>

        <Block title="Steps / timeline">
          <Steps
            steps={[
              { title: "Analyse", body: "Scout reads your site." },
              { title: "Approve", body: "You approve the plan." },
              { title: "Create", body: "Quill and Reach produce." },
              { title: "Measure", body: "Pulse reports." },
            ]}
          />
        </Block>

        <Block title="FAQ accordion">
          <FaqAccordion
            items={[
              {
                q: "Is it just AI?",
                a: "No. A senior strategist approves every plan and every piece of output.",
              },
              {
                q: "Is there a lock-in?",
                a: "No. Every retainer runs on a 30-day rolling contract.",
              },
            ]}
          />
        </Block>
      </Container>
      <CTABand location="styleguide" />
    </>
  );
}
