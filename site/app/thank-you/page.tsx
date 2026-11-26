import Link from "next/link";
import { Suspense } from "react";
import { Container, Section, SectionHeader } from "@/components/ui/Layout";
import { ButtonLink } from "@/components/ui/Button";
import { ArticleCard } from "@/components/ui/Cards";
import {
  ThankYouBody,
  ThankYouContent,
} from "@/components/forms/ThankYouContent";
import { latestArticles } from "@/content/articles";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Thank You | Dvipara Studios",
  description: "Thanks for getting in touch with Dvipara Studios.",
  path: "/thank-you/",
  noindex: true,
});

// Shown until E12 publishes articles.
const whileYouWait = [
  {
    href: "/troviqai/",
    title: "Meet the agents behind our work",
    body: "How TroviqAI's six agents and our strategists work together.",
  },
  {
    href: "/pricing/",
    title: "See pricing",
    body: "Pricing details on TroviqAI, or book a call and we'll scope it.",
  },
  {
    href: "/services/",
    title: "Explore our services",
    body: "Seven services, each with deliverables and a 14-day start.",
  },
];

export default function Page() {
  const articles = latestArticles(3);
  return (
    <>
      <section className="pt-12 pb-16 md:pt-20 md:pb-24">
        <Container>
          <Suspense fallback={<ThankYouBody type="contact" />}>
            <ThankYouContent />
          </Suspense>
          <div className="mt-10 flex flex-wrap gap-3">
            <ButtonLink href={site.calendlyUrl || "/book-a-call/"} size="lg">
              Book a strategy call
            </ButtonLink>
            <ButtonLink href="/" variant="secondary" size="lg">
              Back to home
            </ButtonLink>
          </div>
        </Container>
      </section>
      <Section tone="muted" labelledBy="read-title">
        <SectionHeader
          id="read-title"
          eyebrow="While you wait"
          title={articles.length ? "Worth reading" : "Get to know us"}
        />
        <div className="grid gap-6 md:grid-cols-3">
          {articles.length
            ? articles.map((a) => <ArticleCard key={a.slug} a={a} />)
            : whileYouWait.map((w) => <ButtonLinkCard key={w.href} {...w} />)}
        </div>
      </Section>
    </>
  );
}

function ButtonLinkCard({
  href,
  title,
  body,
}: {
  href: string;
  title: string;
  body: string;
}) {
  return (
    <Link
      href={href}
      className="rounded-card border-line bg-surface shadow-card hover:border-primary block border p-6 transition-colors"
    >
      <h3 className="text-lg font-bold">{title}</h3>
      <p className="text-muted mt-2">{body}</p>
    </Link>
  );
}
