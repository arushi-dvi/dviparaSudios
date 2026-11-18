import { CheckCircle2 } from "lucide-react";
import { PageHeader } from "@/components/sections/PageHeader";
import { Card, Container, Placeholder } from "@/components/ui/Layout";
import { CalendlyEmbed } from "@/components/forms/CalendlyEmbed";
import { LeadForm } from "@/components/forms/LeadForm";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Book a Strategy Call | Dvipara Studios",
  description:
    "Book a free 30-minute strategy call with a senior growth strategist. We'll look at your stage, your channels and your next 90 days.",
  path: "/book-a-call/",
});

const agenda = [
  "Where you are: stage, team, channels and numbers",
  "What's working, and where growth is leaking",
  "The one or two channels we'd focus on first",
  "Which package fits, with published prices",
  "Honest advice, even if we're not the right fit",
];

export default function Page() {
  return (
    <>
      <PageHeader
        crumbs={[{ label: "Book a call" }]}
        title="Book a 30-minute strategy call"
        sub="Talk to a senior strategist, not a sales rep. Bring your questions and your numbers."
      />
      <section className="py-16 md:py-20">
        <Container className="grid gap-10 lg:grid-cols-[1fr_1.6fr] [&>*]:min-w-0">
          <div>
            <h2 className="text-xl font-bold">What we&apos;ll cover</h2>
            <ul className="mt-5 space-y-3">
              {agenda.map((a) => (
                <li key={a} className="flex gap-3">
                  <CheckCircle2
                    aria-hidden
                    className="text-primary mt-0.5 size-5 shrink-0"
                  />
                  <span>{a}</span>
                </li>
              ))}
            </ul>
            <p className="text-muted mt-6 text-sm">
              Free, with no obligation. You&apos;ll get a calendar invite and a
              short pre-call questionnaire.
            </p>
          </div>
          <Card className="p-2 md:p-4">
            {site.calendlyUrl ? (
              <CalendlyEmbed url={site.calendlyUrl} />
            ) : (
              <div className="p-4 md:p-6">
                <p className="mb-2">
                  <Placeholder>Calendly link in content/site.ts</Placeholder>
                </p>
                <h2 className="mt-4 text-xl font-bold">Request a call</h2>
                <p className="text-muted mt-1 mb-6 text-sm">
                  Leave your details and we&apos;ll email you times that suit
                  you within one working day.
                </p>
                <LeadForm type="demo" location="book_a_call" />
              </div>
            )}
          </Card>
        </Container>
      </section>
    </>
  );
}
