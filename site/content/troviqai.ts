import type { Agent } from "./types";

// Source: troviqai.com (read 12 Nov 2026). Do not add capabilities it does not state.
export const agents: Agent[] = [
  {
    id: "scout",
    code: "R.01",
    name: "Scout",
    kind: "Company intelligence agent",
    module: "Research & Strategize",
    summary:
      "Reads your website, industry and market to validate positioning and target segments, checks SEO and AEO readiness, and scores its own confidence.",
    isAgent: true,
  },
  {
    id: "compass",
    code: "R.02",
    name: "Compass",
    kind: "Market intelligence agent",
    module: "Research & Strategize",
    summary:
      "Monitors industry reports, news, market signals and competitor activity, and weighs industries and geographies against product fit.",
    isAgent: true,
  },
  {
    id: "hunt",
    code: "R.03",
    name: "Hunt",
    kind: "Lead intelligence agent",
    module: "Research & Strategize",
    summary:
      "Builds the ICP, finds companies and decision-makers, enriches them with Apollo and LinkedIn data, and scores fit.",
    isAgent: true,
  },
  {
    id: "website-studio",
    code: "C.01",
    name: "Website Studio",
    kind: "Site builder",
    module: "Create & Engage",
    summary:
      "Builds a launch-ready website for businesses starting from scratch, from positioning to SEO and AEO strategy.",
    isAgent: false,
  },
  {
    id: "quill",
    code: "C.02",
    name: "Quill",
    kind: "Content agent",
    module: "Create & Engage",
    summary:
      "Creates landing pages, blogs, emails and social posts, and optimises them for SEO and AEO.",
    isAgent: true,
  },
  {
    id: "reach",
    code: "C.03",
    name: "Reach",
    kind: "Outreach agent",
    module: "Create & Engage",
    summary:
      "Drafts personalised email and LinkedIn messages for each lead. Nothing sends without approval.",
    isAgent: true,
  },
  {
    id: "pulse",
    code: "M.01",
    name: "Pulse",
    kind: "Analytics agent",
    module: "Measure & Improve",
    summary:
      "Tracks opens, clicks and engagement in one dashboard and feeds results back into the workflow.",
    isAgent: true,
  },
];

export const modules = [
  {
    name: "Research & Strategize",
    line: "Understand the company, the market and the buyers before anything is made.",
  },
  {
    name: "Create & Engage",
    line: "Produce the site, the content and the outreach, in your voice.",
  },
  {
    name: "Measure & Improve",
    line: "See what worked and feed it back into the next cycle.",
  },
] as const;

export const principles = [
  {
    name: "Verified Understanding",
    line: "Every profile is built from real, sourced information.",
  },
  {
    name: "Human Approval",
    line: "Nothing downstream runs on an unapproved understanding.",
  },
  {
    name: "Explainable Results",
    line: "Scores, sources and decisions are visible on request.",
  },
] as const;

export const agentById = (id: Agent["id"]) => agents.find((a) => a.id === id)!;
