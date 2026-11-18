import { services, serviceBySlug } from "@/content/services";
import { ogCard, ogContentType, ogSize } from "@/lib/og";

export const size = ogSize;
export const contentType = ogContentType;

export function generateStaticParams() {
  return services.map((x) => ({ slug: x.slug }));
}
export const alt = "Dvipara Studios service preview";

export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const s = serviceBySlug(slug);
  if (!s)
    return ogCard({ eyebrow: "Dvipara Studios", title: "Page not found" });
  return ogCard({ eyebrow: s.title, title: s.outcome });
}
