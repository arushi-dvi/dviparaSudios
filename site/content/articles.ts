import { createElement, type ComponentType } from "react";
import type { Article, ArticleMeta } from "./types";
import * as chooseAgency from "./blog/how-to-choose-a-marketing-agency.mdx";
import * as firstCustomers from "./blog/first-customers-playbook.mdx";
import * as aeo from "./blog/get-cited-by-chatgpt-and-gemini.mdx";

// E12: one entry per MDX file in content/blog/. The slug is the file name.
// To publish an article: add the .mdx file, then import it here.
type MdxModule = { default: ComponentType; meta?: unknown };

const modules: Record<string, MdxModule> = {
  "how-to-choose-a-marketing-agency": chooseAgency,
  "first-customers-playbook": firstCustomers,
  "get-cited-by-chatgpt-and-gemini": aeo,
};

export const articles: Article[] = Object.entries(modules)
  .map(([slug, m]) => ({ slug, ...(m.meta as ArticleMeta) }))
  .sort((a, b) => b.published.localeCompare(a.published));

export const articleBySlug = (slug: string) =>
  articles.find((a) => a.slug === slug);

/** The rendered article body, or null for an unknown slug. */
export const articleBody = (slug: string) => {
  const Body = modules[slug]?.default;
  return Body ? createElement(Body) : null;
};

export const latestArticles = (n = 3) => articles.slice(0, n);

/** Related articles: same category first, then the newest others. */
export const relatedArticles = (slug: string, n = 3) => {
  const self = articleBySlug(slug);
  const others = articles.filter((a) => a.slug !== slug);
  return [
    ...others.filter((a) => a.category === self?.category),
    ...others.filter((a) => a.category !== self?.category),
  ].slice(0, n);
};
