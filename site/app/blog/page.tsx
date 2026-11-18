import Link from "next/link";
import { PageHeader } from "@/components/sections/PageHeader";
import { Section } from "@/components/ui/Layout";
import { BlogGrid } from "@/components/blog/BlogGrid";
import { NewsletterBlock } from "@/components/blog/NewsletterBlock";
import { articles } from "@/content/articles";
import { articleCategories } from "@/content/types";
import { formatDate } from "@/lib/format";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Startup Growth Blog and Guides | Dvipara Studios",
  description:
    "Dated playbooks on startup marketing, SEO and AI search, performance marketing and launches.",
  path: "/blog/",
});

export default function Page() {
  const [featured, ...rest] = articles;
  return (
    <>
      <PageHeader
        crumbs={[{ label: "Blog" }]}
        eyebrow="Resources"
        title="Startup growth playbooks"
        sub="Practical, dated guides on finding customers, SEO and AI search, and launching. Written by strategists, checked by people."
      />
      {featured && (
        <Section labelledBy="featured-title" className="pb-0 md:pb-0">
          <Link
            href={`/blog/${featured.slug}/`}
            className="group rounded-card border-line bg-surface shadow-card hover:border-primary grid gap-6 border p-6 transition-colors md:p-10 lg:grid-cols-[1.4fr_1fr]"
          >
            <div>
              <p className="text-primary text-sm font-bold tracking-[0.12em] uppercase">
                Featured · {featured.category}
              </p>
              <h2
                id="featured-title"
                className="group-hover:text-primary mt-3 text-2xl font-bold md:text-3xl"
              >
                {featured.title}
              </h2>
              <p className="text-muted mt-4 text-lg">{featured.description}</p>
              <p className="text-muted mt-5 text-sm">
                {featured.author} ·{" "}
                <time dateTime={featured.published}>
                  {formatDate(featured.published)}
                </time>{" "}
                · {featured.readingMinutes} min read
              </p>
            </div>
            <p className="bg-soft text-ink self-start rounded-xl p-5">
              <span className="text-primary mb-2 block text-sm font-bold">
                The short answer
              </span>
              {featured.answer}
            </p>
          </Link>
        </Section>
      )}
      <Section labelledBy="all-title">
        <h2 id="all-title" className="mb-6 text-2xl font-bold">
          All articles
        </h2>
        <BlogGrid
          articles={[featured, ...rest].filter(Boolean)}
          categories={articleCategories}
        />
      </Section>
      <Section className="pt-0 md:pt-0">
        <NewsletterBlock location="blog_hub" />
      </Section>
    </>
  );
}
