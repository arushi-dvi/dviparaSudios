import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { services } from "@/content/services";
import { solutions } from "@/content/solutions";
import { articles } from "@/content/articles";
import { caseStudies } from "@/content/proof";

// E14. Bump when page content changes. Sample case studies and noindex pages are excluded.
const SITE_UPDATED = "2026-11-16";

const staticPaths = [
  "/",
  "/free-growth-analysis/",
  "/troviqai/",
  "/services/",
  "/solutions/",
  "/pricing/",
  "/work/",
  "/about/",
  "/how-we-work/",
  "/why-us/",
  "/blog/",
  "/contact/",
  "/book-a-call/",
  "/privacy/",
  "/cookies/",
  "/terms/",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const u = (
    path: string,
    lastModified: string,
  ): MetadataRoute.Sitemap[number] => ({
    url: `${site.url}${path}`,
    lastModified,
  });
  return [
    ...staticPaths.map((p) => u(p, SITE_UPDATED)),
    ...services.map((s) => u(`/services/${s.slug}/`, SITE_UPDATED)),
    ...solutions.map((s) => u(`/solutions/${s.slug}/`, SITE_UPDATED)),
    ...articles.map((a) => u(`/blog/${a.slug}/`, a.updated)),
    ...caseStudies.map((c) => u(`/work/${c.slug}/`, c.date)),
  ];
}
