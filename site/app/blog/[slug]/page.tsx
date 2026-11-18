import { readFileSync } from "node:fs";
import path from "node:path";
import Link from "next/link";
import { notFound } from "next/navigation";
import GithubSlugger from "github-slugger";
import { ArrowRight } from "lucide-react";
import {
  articleBody,
  articleBySlug,
  articles,
  relatedArticles,
} from "@/content/articles";
import { serviceBySlug } from "@/content/services";
import { site } from "@/content/site";
import { Breadcrumbs } from "@/components/sections/PageHeader";
import { CTABand } from "@/components/sections/CTABand";
import { Container, Placeholder, Section } from "@/components/ui/Layout";
import { ArticleCard } from "@/components/ui/Cards";
import { NewsletterBlock } from "@/components/blog/NewsletterBlock";
import { JsonLd } from "@/components/seo/JsonLd";
import { formatDate } from "@/lib/format";
import { pageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const a = articleBySlug(slug);
  if (!a) return {};
  return {
    ...pageMetadata({
      title:
        `${a.metaTitle} | Dvipara Studios`.length <= 60
          ? `${a.metaTitle} | Dvipara Studios`
          : a.metaTitle,
      description: a.description,
      path: `/blog/${a.slug}/`,
    }),
    authors: [{ name: a.author }],
  };
}

/** H2s for the table of contents. IDs match rehype-slug (github-slugger). */
function headings(slug: string) {
  const raw = readFileSync(
    path.join(process.cwd(), "content", "blog", `${slug}.mdx`),
    "utf8",
  );
  const slugger = new GithubSlugger();
  const out: { id: string; text: string }[] = [];
  for (const m of raw.matchAll(/^(#{2,6}) (.+)$/gm)) {
    const text = m[2].replace(/[`*_]/g, "").trim();
    const id = slugger.slug(text);
    if (m[1] === "##") out.push({ id, text });
  }
  return out;
}

export default async function ArticlePage({
  params,
}: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const a = articleBySlug(slug);
  const body = articleBody(slug);
  if (!a || !body) notFound();

  const toc = headings(slug);
  const service = serviceBySlug(a.relatedService);
  const pillar = a.pillar ? articleBySlug(a.pillar) : undefined;
  const related = relatedArticles(slug);
  const url = `${site.url}/blog/${a.slug}/`;

  return (
    <>
      <article>
        <header className="border-line border-b pt-8 pb-12 md:pt-10 md:pb-16">
          <Container>
            <Breadcrumbs
              items={[{ label: "Blog", href: "/blog/" }, { label: a.title }]}
            />
            <div className="max-w-3xl">
              <p className="text-primary text-sm font-bold tracking-[0.12em] uppercase">
                {a.category} · {a.format}
              </p>
              <h1 className="mt-3 text-3xl font-bold md:text-4xl">{a.title}</h1>
              <p className="text-muted mt-5 text-lg">{a.description}</p>
              <div className="mt-6 text-sm">
                <p>
                  By <span className="font-bold">{a.author}</span>
                  {a.authorRole ? (
                    <span className="text-muted">, {a.authorRole}</span>
                  ) : (
                    <>
                      {" "}
                      <Placeholder>named author and credentials</Placeholder>
                    </>
                  )}
                </p>
                <p className="text-muted mt-1">
                  Published{" "}
                  <time dateTime={a.published}>{formatDate(a.published)}</time>
                  {" · "}Updated{" "}
                  <time dateTime={a.updated}>{formatDate(a.updated)}</time>
                  {" · "}
                  {a.readingMinutes} min read
                </p>
              </div>
            </div>
          </Container>
        </header>

        <Container className="grid gap-12 py-12 md:py-16 lg:grid-cols-[minmax(0,70ch)_1fr] lg:gap-16">
          <div className="min-w-0 text-[1.0625rem]">
            <aside
              aria-label="Short answer"
              className="border-primary bg-soft rounded-card border-l-4 p-5 md:p-6"
            >
              <p className="text-primary text-sm font-bold tracking-[0.12em] uppercase">
                The short answer
              </p>
              <p className="mt-2 text-lg leading-relaxed">{a.answer}</p>
            </aside>

            {toc.length > 2 && (
              <nav
                aria-labelledby="toc-title"
                className="rounded-card border-line mt-8 border p-5 lg:hidden"
              >
                <p id="toc-title" className="font-bold">
                  In this article
                </p>
                <ol className="text-muted mt-3 list-decimal space-y-1.5 pl-5 text-sm">
                  {toc.map((h) => (
                    <li key={h.id}>
                      <a href={`#${h.id}`} className="hover:text-primary">
                        {h.text}
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>
            )}

            <div className="mt-6">{body}</div>

            <div className="rounded-card border-line bg-surface-2 mt-12 border p-6">
              <p className="font-bold">Keep going</p>
              <ul className="mt-3 space-y-2">
                {pillar && (
                  <li>
                    <Link
                      href={`/blog/${pillar.slug}/`}
                      className="text-primary inline-flex items-center gap-1 font-bold hover:underline"
                    >
                      Pillar guide: {pillar.title}
                      <ArrowRight aria-hidden className="size-4" />
                    </Link>
                  </li>
                )}
                {service && (
                  <li>
                    <Link
                      href={`/services/${service.slug}/`}
                      className="text-primary inline-flex items-center gap-1 font-bold hover:underline"
                    >
                      Service: {service.title}
                      <ArrowRight aria-hidden className="size-4" />
                    </Link>
                  </li>
                )}
                <li>
                  <Link
                    href="/free-growth-analysis/"
                    className="text-primary inline-flex items-center gap-1 font-bold hover:underline"
                  >
                    Get a free growth analysis of your site
                    <ArrowRight aria-hidden className="size-4" />
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          {toc.length > 2 && (
            <nav aria-labelledby="toc-side-title" className="hidden lg:block">
              <div className="sticky top-28">
                <p id="toc-side-title" className="font-bold">
                  In this article
                </p>
                <ol className="border-line text-muted mt-3 space-y-2 border-l pl-4 text-sm">
                  {toc.map((h) => (
                    <li key={h.id}>
                      <a href={`#${h.id}`} className="hover:text-primary">
                        {h.text}
                      </a>
                    </li>
                  ))}
                </ol>
              </div>
            </nav>
          )}
        </Container>
      </article>

      {related.length > 0 && (
        <Section tone="muted" labelledBy="related-title">
          <h2 id="related-title" className="mb-8 text-2xl font-bold">
            Related articles
          </h2>
          <div className="grid gap-6 md:grid-cols-3">
            {related.map((r) => (
              <ArticleCard key={r.slug} a={r} />
            ))}
          </div>
        </Section>
      )}

      <Section className="pb-0 md:pb-0">
        <NewsletterBlock location={`article_${a.slug}`} />
      </Section>
      <CTABand location={`article_${a.slug}`} />

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: a.title,
          description: a.description,
          datePublished: a.published,
          dateModified: a.updated,
          author: { "@type": "Organization", name: a.author, url: site.url },
          publisher: {
            "@type": "Organization",
            name: site.name,
            url: site.url,
          },
          mainEntityOfPage: url,
          url,
        }}
      />
    </>
  );
}
