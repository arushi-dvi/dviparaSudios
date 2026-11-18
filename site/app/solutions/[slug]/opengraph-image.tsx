import { solutions, solutionBySlug } from "@/content/solutions";
import { ogCard, ogContentType, ogSize } from "@/lib/og";

export const size = ogSize;
export const contentType = ogContentType;

export function generateStaticParams() {
  return solutions.map((x) => ({ slug: x.slug }));
}
export const alt = "Dvipara Studios solution preview";

export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const s = solutionBySlug(slug);
  if (!s)
    return ogCard({ eyebrow: "Dvipara Studios", title: "Page not found" });
  return ogCard({
    eyebrow: s.kind === "stage" ? "By stage" : "By industry",
    title: `Marketing for ${s.title} startups`,
  });
}
