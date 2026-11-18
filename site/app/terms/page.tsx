import Body from "@/content/legal/terms.mdx";
import { LegalPage } from "@/components/legal/LegalPage";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Terms of Use | Dvipara Studios",
  description:
    "Terms of use for the Dvipara Studios website, including our accessibility statement.",
  path: "/terms/",
});

// E13. Bump the date and version with every change; counsel must approve the text.
export default function Page() {
  return (
    <LegalPage
      title="Terms of use"
      crumb="Terms"
      updated="2026-11-16"
      version="1.0"
      intro="The rules for using this website, plus our accessibility statement."
    >
      <Body />
    </LegalPage>
  );
}
