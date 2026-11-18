// E14 keyword map: one primary and 2–3 secondary keywords per page.
// Service and article pages keep their primary keyword in their own data
// (primaryKeyword); this map covers the rest and the secondary terms.
export const keywordMap: Record<
  string,
  { primary: string; secondary: string[] }
> = {
  "/": {
    primary: "startup marketing agency India",
    secondary: [
      "growth marketing agency for startups",
      "AI marketing agency",
      "B2B startup marketing",
    ],
  },
  "/free-growth-analysis/": {
    primary: "free growth analysis",
    secondary: [
      "free SEO audit for startups",
      "AI website analysis",
      "AEO readiness check",
    ],
  },
  "/troviqai/": {
    primary: "agentic AI marketing platform",
    secondary: [
      "AI agents for marketing",
      "TroviqAI",
      "human in the loop AI marketing",
    ],
  },
  "/services/": {
    primary: "startup marketing services",
    secondary: ["growth marketing services", "B2B SaaS marketing services"],
  },
  "/services/go-to-market-strategy/": {
    primary: "go-to-market strategy for startups",
    secondary: ["GTM strategy", "ICP and positioning", "startup channel plan"],
  },
  "/services/seo-and-ai-search/": {
    primary: "SEO for startups",
    secondary: [
      "AI search optimisation",
      "answer engine optimisation",
      "AEO agency",
    ],
  },
  "/services/content-marketing/": {
    primary: "content marketing for startups",
    secondary: [
      "founder-led content",
      "B2B content marketing",
      "LinkedIn ghostwriting for founders",
    ],
  },
  "/services/performance-marketing/": {
    primary: "performance marketing for startups",
    secondary: [
      "Google Ads for startups",
      "LinkedIn Ads for B2B",
      "Meta ads for D2C",
    ],
  },
  "/services/email-and-lifecycle/": {
    primary: "email marketing for startups",
    secondary: [
      "lifecycle marketing",
      "B2B outbound email",
      "SaaS onboarding emails",
    ],
  },
  "/services/conversion-optimisation/": {
    primary: "conversion rate optimisation for startups",
    secondary: [
      "CRO agency",
      "landing page optimisation",
      "SaaS signup conversion",
    ],
  },
  "/services/launch-and-pr/": {
    primary: "startup launch marketing",
    secondary: [
      "Product Hunt launch",
      "funding announcement PR",
      "startup PR agency",
    ],
  },
  "/solutions/": {
    primary: "marketing by startup stage",
    secondary: ["startup marketing plan", "SaaS marketing agency"],
  },
  "/solutions/saas/": {
    primary: "growth marketing for SaaS",
    secondary: ["B2B SaaS marketing agency", "SaaS pipeline generation"],
  },
  "/pricing/": {
    primary: "startup marketing agency pricing",
    secondary: ["marketing retainer cost India", "growth marketing packages"],
  },
  "/work/": {
    primary: "startup marketing case studies",
    secondary: ["growth marketing results", "SaaS marketing case study"],
  },
  "/why-us/": {
    primary: "marketing agency vs in-house team",
    secondary: ["agency vs freelancer", "hire a growth marketer"],
  },
  "/blog/": {
    primary: "startup growth playbooks",
    secondary: ["startup marketing blog", "AI search guides"],
  },
};
