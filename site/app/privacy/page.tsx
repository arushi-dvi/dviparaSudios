import Body from "@/content/legal/privacy.mdx";
import { LegalPage } from "@/components/legal/LegalPage";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Privacy Notice | Dvipara Studios",
  description:
    "How Dvipara Studios collects, uses and protects your personal data, and how to exercise your rights.",
  path: "/privacy/",
});

// E13. Bump the date and version with every change; counsel must approve the text.
export default function Page() {
  return (
    <LegalPage
      title="Privacy notice"
      crumb="Privacy"
      updated="2026-11-16"
      version="1.0"
      intro="What we collect through this website, why, who processes it and the rights you have under India's DPDP Act."
    >
      <Body />
    </LegalPage>
  );
}
