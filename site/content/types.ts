// Typed content model (E01). Every page renders from these shapes.

export type Stage = "pre-seed" | "seed" | "series-a";

export type AgentId =
  "scout" | "compass" | "hunt" | "website-studio" | "quill" | "reach" | "pulse";

export interface Agent {
  id: AgentId;
  code: string; // TroviqAI numbering, e.g. "R.01"
  name: string;
  kind: string; // e.g. "Company intelligence agent"
  module: "Research & Strategize" | "Create & Engage" | "Measure & Improve";
  summary: string;
  isAgent: boolean; // Website Studio is "not an agent" on troviqai.com
}

export interface FAQ {
  q: string;
  a: string;
}

export interface Service {
  slug: string;
  title: string;
  shortTitle: string;
  navDescription: string;
  outcome: string;
  summary: string;
  agents: { id: AgentId; role: string }[];
  priceFrom: string | null; // null until pricing is approved
  includedIn: PricingPlan["id"][];
  metaTitle: string;
  metaDescription: string;
  primaryKeyword: string;
  forWho: string[];
  notFor: string[];
  deliverables: string[];
  process: { when: string; title: string; detail: string }[];
  faqs: FAQ[];
  relatedCaseStudy?: string; // CaseStudy slug
}

export interface Solution {
  slug: string;
  kind: "stage" | "industry";
  title: string;
  navDescription: string;
  team?: string;
  mainNeed: string;
  packageId: PricingPlan["id"];
  pain: string; // one-line hero sub
  pains: { title: string; body: string }[];
  plan: { month: string; title: string; items: string[] }[];
  services: string[]; // Service slugs
  fitCheck: string[];
  channels?: string[]; // industry pages
  compliance?: string; // industry pages
  metaTitle: string;
  metaDescription: string;
}

export interface PricingPlan {
  id: "launch-sprint" | "growth-retainer" | "scale-retainer";
  name: string;
  stage: Stage;
  forWho: string;
  priceLabel: string | null; // null = placeholder until approved
  billing: string;
  summary: string;
  estimateRange: string | null; // shown by the pricing estimator; null = placeholder
  inclusions: string[];
  notIncluded: string[];
  highlighted?: boolean;
}

export interface AddOn {
  name: string;
  description: string;
  priceFrom: string | null;
}

export interface CaseStudy {
  slug: string;
  client: string;
  isSample: boolean;
  approvalOnFile: boolean; // build warns when false on a real (non-sample) entry
  sector: string;
  industry?: "saas" | "d2c" | "fintech" | "edtech";
  stage: Stage;
  services: string[]; // Service slugs
  agents: AgentId[];
  date: string; // ISO
  period: string;
  headlineMetric: { label: string; baseline: string; result: string };
  summary: string;
  stats: { label: string; baseline: string; result: string; period: string }[];
  challenge: string;
  approach: { strategy: string; actions: string[] };
  troviqaiRole: { id: AgentId; role: string }[];
  results: string;
  chart: { label: string; points: { date: string; value: number }[] };
  lesson: string;
  quote?: { text: string; name: string; role: string };
}

export interface Testimonial {
  quote: string;
  name: string;
  role: string;
  company: string;
  photo?: string;
}

export interface TeamMember {
  name: string;
  role: string;
  history?: string;
  linkedin?: string;
  photo?: string;
}

export const articleCategories = [
  "Startup marketing",
  "SEO & AI search",
  "Performance",
  "AI in marketing",
  "Launch & fundraising",
] as const;
export type ArticleCategory = (typeof articleCategories)[number];

/** Frontmatter exported as `meta` from each content/blog/*.mdx file (E12). */
export interface ArticleMeta {
  title: string; // H1 and <title> base
  metaTitle: string; // under 60 characters
  description: string; // under 155 characters
  author: string;
  authorRole: string | null; // credentials; null renders a placeholder
  published: string; // ISO date
  updated: string; // ISO date
  category: ArticleCategory;
  format: "Guide" | "Article";
  pillar: string | null; // slug of the pillar article in this cluster
  relatedService: string; // Service slug
  answer: string; // 40–60 word direct answer, shown first (AI citations)
  readingMinutes: number;
  primaryKeyword: string;
  cover?: string;
}

export interface Article extends ArticleMeta {
  slug: string;
}

export interface Stat {
  value: string;
  label: string;
  note: string; // date, source or "commitment"
}
