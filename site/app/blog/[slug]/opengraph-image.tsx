import { articles, articleBySlug } from "@/content/articles";
import { ogCard, ogContentType, ogSize } from "@/lib/og";

export const size = ogSize;
export const contentType = ogContentType;

export function generateStaticParams() {
  return articles.map((x) => ({ slug: x.slug }));
}
export const alt = "Dvipara Studios article preview";

export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const a = articleBySlug(slug);
  if (!a)
    return ogCard({ eyebrow: "Dvipara Studios", title: "Page not found" });
  return ogCard({ eyebrow: a.category, title: a.title });
}
