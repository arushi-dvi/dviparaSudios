import { Suspense } from "react";
import { CheckCircle2, Clock } from "lucide-react";
import { Breadcrumbs } from "@/components/sections/PageHeader";
import {
  Card,
  Container,
  Section,
  SectionHeader,
} from "@/components/ui/Layout";
import { FaqAccordion } from "@/components/ui/Accordion";
import { LeadForm } from "@/components/forms/LeadForm";
import { QueryLeadForm } from "@/components/forms/QueryLeadForm";
import { SampleReportMock } from "@/components/troviqai/Mocks";
import { JsonLd, faqSchema } from "@/components/seo/JsonLd";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Free AI Growth Analysis for Startups | Dvipara Studios",
  description:
    "Get a free AI growth analysis of your startup's website: ICP read-out, SEO and AI-search readiness and a 30-day action list.",
  path: "/free-growth-analysis/",
});

const whatYouGet = [
  {
    title: "Company and ICP read-out",
    body: "TroviqAI's Scout agent reads your site and market to check your positioning and best-fit buyers.",
  },
  {
    title: "SEO and AI-search (AEO) readiness",
    body: "How easily Google and AI assistants can find, understand and cite you.",
  },
  {
    title: "Top 3 channel opportunities",
    body: "Where your next customers are most likely to come from, and why.",
  },
  {
    title: "A 30-day action list",
    body: "Concrete next steps ranked by impact, whether or not you work with us.",
  },
];

const faqs = [
  {
    q: "Is it really free?",
    a: "Yes. There's no fee and no obligation. If the report is useful, some founders ask us to help act on it. Many simply use the action list themselves.",
  },
  {
    q: "What data do you use?",
    a: "Your website's public pages and public information about your market and competitors. We don't need logins or access to any of your accounts.",
  },
  {
    q: "Who sees my report?",
    a: "Only you and the Dvipara Studios strategist who reviews it. We don't share or publish it.",
  },
  {
    q: "How long does it take?",
    a: "Within 48 hours. A strategist reviews every report before it reaches you.",
  },
];

export default function Page() {
  return (
    <>
      <section className="border-line border-b pt-8 pb-16 md:pt-10 md:pb-24">
        <Container>
          <Breadcrumbs items={[{ label: "Free growth analysis" }]} />
          <div className="grid gap-12 lg:grid-cols-[1fr_minmax(0,480px)] lg:gap-16 [&>*]:min-w-0">
            <div>
              <h1 className="text-3xl font-bold md:text-4xl">
                Free AI growth analysis for your startup
              </h1>
              <p className="text-muted mt-5 text-lg md:text-xl">
                Paste your URL. TroviqAI&apos;s Scout agent reads your site, a
                strategist reviews the findings, and you get a clear report on
                where your next customers will come from.
              </p>
              <p className="bg-soft text-primary mt-6 inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-bold">
                <Clock aria-hidden className="size-4" /> Within 48 hours,
                reviewed by a strategist
              </p>
              <h2 className="mt-10 text-lg font-bold">What you get</h2>
              <ul className="mt-4 space-y-4">
                {whatYouGet.map((w) => (
                  <li key={w.title} className="flex gap-3">
                    <CheckCircle2
                      aria-hidden
                      className="text-primary mt-0.5 size-5 shrink-0"
                    />
                    <div>
                      <p className="font-bold">{w.title}</p>
                      <p className="text-muted">{w.body}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
            <Card className="self-start p-6 md:p-8">
              <h2 className="text-xl font-bold">Request your analysis</h2>
              <p className="text-muted mt-1 mb-6 text-sm">
                Three fields. No call needed.
              </p>
              <Suspense
                fallback={<LeadForm type="analysis" location="analysis_page" />}
              >
                <QueryLeadForm type="analysis" location="analysis_page" />
              </Suspense>
            </Card>
          </div>
        </Container>
      </section>

      <Section tone="muted" labelledBy="sample-title">
        <div className="grid items-center gap-12 lg:grid-cols-2 [&>*]:min-w-0">
          <SectionHeader
            id="sample-title"
            eyebrow="Sample report"
            title="What lands in your inbox"
            sub="A short, plain-English report a founder can read in ten minutes, with the evidence behind each finding."
          />
          <SampleReportMock />
        </div>
      </Section>

      <Section labelledBy="faq-title">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr]">
          <SectionHeader id="faq-title" eyebrow="FAQ" title="Before you ask" />
          <FaqAccordion items={faqs} />
        </div>
      </Section>
      <JsonLd data={faqSchema(faqs)} />
    </>
  );
}
