import Body from "@/content/legal/cookies.mdx";
import { LegalPage } from "@/components/legal/LegalPage";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Cookie Policy | Dvipara Studios",
  description:
    "The cookies Dvipara Studios uses, what they do and how to change your choices.",
  path: "/cookies/",
});

// E13. Bump the date and version with every change; counsel must approve the text.
export default function Page() {
  return (
    <LegalPage
      title="Cookie notice"
      crumb="Cookies"
      updated="2026-11-16"
      version="1.0"
      intro="What each cookie does, how long it lasts, and how to change your choices."
    >
      <Body />
    </LegalPage>
  );
}
