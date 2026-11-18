import type { MetadataRoute } from "next";
import { site } from "@/content/site";

// E14. Search and AI-answer crawlers (Googlebot, Bingbot, OAI-SearchBot,
// PerplexityBot) are all allowed by the "*" rule.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/", "/thank-you/", "/styleguide/"],
      },
    ],
    sitemap: `${site.url}/sitemap.xml`,
    host: site.url,
  };
}
