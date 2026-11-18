import { site } from "@/content/site";
import { ogCard, ogContentType, ogSize } from "@/lib/og";

export const size = ogSize;
export const contentType = ogContentType;
export const alt = `${site.name}: ${site.tagline}`;

export default function Image() {
  return ogCard({
    eyebrow: "Growth marketing for startups",
    title: "Senior strategists. AI leverage. Live in 14 days.",
  });
}
