import type { CaseStudy, Stat, Testimonial } from "./types";

// Hard rule (E10): no client name or number without written approval.
// Sections that read these lists hide themselves while they are empty.
// Real, approved case studies only. Set approvalOnFile: true once the client's
// written approval is saved; the build warns otherwise.
export const caseStudies: CaseStudy[] = [];

// Shown on /work/ only while caseStudies is empty, labelled
// "Sample: illustrative structure". Numbers are invented to show the layout
// and are never shown as results. Delete once real case studies exist.
export const sampleCaseStudies: CaseStudy[] = [
  {
    slug: "sample-b2b-saas-seed",
    client: "Sample: B2B SaaS startup",
    isSample: true,
    approvalOnFile: false,
    sector: "B2B SaaS",
    industry: "saas",
    stage: "seed",
    services: ["seo-and-ai-search", "email-and-lifecycle"],
    agents: ["scout", "quill", "reach", "pulse"],
    date: "2026-11-01",
    period: "Illustrative 90 days",
    headlineMetric: {
      label: "Qualified demos a month",
      baseline: "8",
      result: "21",
    },
    summary:
      "How a seed-stage SaaS team could move from founder-led sales to a repeatable outbound and SEO channel.",
    stats: [
      {
        label: "Qualified demos a month",
        baseline: "8",
        result: "21",
        period: "Month 0 → month 3",
      },
      {
        label: "Organic visits a month",
        baseline: "1,200",
        result: "3,400",
        period: "Month 0 → month 3",
      },
      {
        label: "Outbound reply rate",
        baseline: "2%",
        result: "7%",
        period: "Month 1 → month 3",
      },
    ],
    challenge:
      "Most deals came from the founder's network. The site ranked for almost nothing, and cold emails sent from a generic template got few replies.",
    approach: {
      strategy:
        "Focus on two channels for one ICP: SEO and AI search for problem-aware buyers, and personalised outbound to a short list of fitting accounts.",
      actions: [
        "Validated the ICP and positioning with Scout and two founder workshops",
        "Published a first content cluster of 8 articles, edited by people",
        "Sent personalised sequences to 300 ICP accounts, each message approved",
        "Reported on qualified demos every month with Pulse",
      ],
    },
    troviqaiRole: [
      {
        id: "scout",
        role: "Validated the ICP and scored SEO and AEO readiness",
      },
      { id: "quill", role: "Drafted the content cluster for human editing" },
      { id: "reach", role: "Drafted personalised emails for approval" },
      { id: "pulse", role: "Tracked opens, replies and engagement" },
    ],
    results:
      "In this illustrative example, qualified demos rise each month as outbound replies grow and the first articles start to rank.",
    chart: {
      label: "Qualified demos a month (illustrative)",
      points: [
        { date: "2026-08", value: 8 },
        { date: "2026-09", value: 11 },
        { date: "2026-10", value: 16 },
        { date: "2026-11", value: 21 },
      ],
    },
    lesson:
      "LinkedIn messages to senior buyers got far fewer replies than email in this example, so effort moved to email after month 1.",
  },
  {
    slug: "sample-d2c-series-a",
    client: "Sample: D2C brand",
    isSample: true,
    approvalOnFile: false,
    sector: "D2C",
    industry: "d2c",
    stage: "series-a",
    services: ["performance-marketing", "conversion-optimisation"],
    agents: ["quill", "pulse"],
    date: "2026-11-01",
    period: "Illustrative 90 days",
    headlineMetric: {
      label: "Blended CAC",
      baseline: "₹1,450",
      result: "₹980",
    },
    summary:
      "How a Series A D2C brand could lower acquisition cost with faster creative testing and a simpler checkout.",
    stats: [
      {
        label: "Blended CAC",
        baseline: "₹1,450",
        result: "₹980",
        period: "Month 0 → month 3",
      },
      {
        label: "Checkout conversion",
        baseline: "1.8%",
        result: "2.6%",
        period: "Month 1 → month 3",
      },
      {
        label: "Repeat purchase in 60 days",
        baseline: "14%",
        result: "19%",
        period: "Month 0 → month 3",
      },
    ],
    challenge:
      "Ad costs rose every quarter, the same few creatives ran for months, and most customers never ordered again.",
    approach: {
      strategy:
        "Test creative weekly, fix the biggest checkout drop-off, and add post-purchase emails to bring buyers back.",
      actions: [
        "Ran weekly copy tests with variants drafted by Quill and approved by a strategist",
        "Removed two steps from checkout after reviewing session recordings",
        "Launched post-purchase and win-back email flows",
        "Reported CAC and repeat rate weekly",
      ],
    },
    troviqaiRole: [
      { id: "quill", role: "Drafted ad copy variants for weekly tests" },
      { id: "pulse", role: "Tracked engagement across emails and campaigns" },
    ],
    results:
      "In this illustrative example, CAC falls as winning creative scales and more visitors complete checkout.",
    chart: {
      label: "Blended CAC in ₹ (illustrative)",
      points: [
        { date: "2026-08", value: 1450 },
        { date: "2026-09", value: 1310 },
        { date: "2026-10", value: 1120 },
        { date: "2026-11", value: 980 },
      ],
    },
    lesson:
      "Discount-led creative won clicks but brought one-time buyers, so it was paused in favour of product-benefit angles.",
  },
];

/** What /work/ shows: real case studies, or the labelled samples until they exist. */
export const workCaseStudies = caseStudies.length
  ? caseStudies
  : sampleCaseStudies;
export const allCaseStudies = [...caseStudies, ...sampleCaseStudies];
export const caseStudyBySlug = (slug: string) =>
  allCaseStudies.find((c) => c.slug === slug);
export const testimonials: Testimonial[] = [];
export const clientLogos: { name: string; src: string }[] = [];

// Commitments, not results: safe to show before any client numbers exist.
export const commitmentStats: Stat[] = [
  {
    value: "14 days",
    label: "from kickoff to live campaigns",
    note: "Our commitment",
  },
  {
    value: "30-day",
    label: "rolling contracts, no lock-in",
    note: "Our commitment",
  },
  {
    value: "6",
    label: "TroviqAI agents behind every account",
    note: "Platform",
  },
  {
    value: "100%",
    label: "of AI output reviewed by a strategist",
    note: "Our commitment",
  },
];
