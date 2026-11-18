import type { Metadata } from "next";
import { site } from "@/content/site";

interface PageSeo {
  title: string; // under 60 characters, including the brand suffix
  description: string; // under 155 characters
  path: string; // e.g. "/pricing/"
  noindex?: boolean;
}

// Phase 2: when region pages launch (e.g. /en-us/), add `alternates.languages`
// here for hreflang. v1 serves one English (India) site, so none are emitted.
export function pageMetadata({
  title,
  description,
  path,
  noindex,
}: PageSeo): Metadata {
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      siteName: site.name,
      type: "website",
      // Default card; routes with their own opengraph-image file override it.
      images: [{ url: "/opengraph-image", width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/opengraph-image"],
    },
    robots: noindex ? { index: false, follow: false } : undefined,
  };
}
