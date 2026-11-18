import type { AddOn, FAQ, PricingPlan } from "./types";

// E09: every price on the site comes from this file.
// priceLabel, estimateRange and add-on prices stay null until leadership
// approves ₹ price points; null renders a visible [PLACEHOLDER].
export const plans: PricingPlan[] = [
  {
    id: "launch-sprint",
    name: "Launch Sprint",
    stage: "pre-seed",
    forWho: "Pre-seed founders",
    priceLabel: null,
    estimateRange: null,
    billing: "One-off, 4–6 weeks",
    summary: "Positioning, a launch page and your first users, the manual way.",
    inclusions: [
      "Positioning and ICP (Scout)",
      "One landing page (Website Studio)",
      "Founder outreach plan",
      "Community seeding",
      "5 customer interviews",
    ],
    notIncluded: [
      "Paid ads management",
      "Ongoing content production",
      "Ad spend",
    ],
  },
  {
    id: "growth-retainer",
    name: "Growth Retainer",
    stage: "seed",
    forWho: "Seed-stage startups",
    priceLabel: null,
    estimateRange: null,
    billing: "Monthly, 30-day rolling",
    summary: "Find and grow your first repeatable channel.",
    inclusions: [
      "GTM plan and 1–2 channels",
      "SEO and AI search",
      "4–8 content pieces a month",
      "Outbound with Hunt and Reach",
      "Monthly Pulse report",
    ],
    notIncluded: [
      "Paid media management (add-on or Scale)",
      "Conversion testing programme",
      "Ad spend",
    ],
    highlighted: true,
  },
  {
    id: "scale-retainer",
    name: "Scale Retainer",
    stage: "series-a",
    forWho: "Series A startups",
    priceLabel: null,
    estimateRange: null,
    billing: "Monthly, 30-day rolling",
    summary: "An embedded senior team across channels.",
    inclusions: [
      "Embedded senior team",
      "Multi-channel growth",
      "Paid media management",
      "Conversion optimisation",
      "Weekly reporting tied to pipeline",
    ],
    notIncluded: ["Ad spend", "Video production", "Offline events"],
  },
];

export const planById = (id: PricingPlan["id"]) =>
  plans.find((p) => p.id === id)!;

export const addOns: AddOn[] = [
  {
    name: "Product Hunt launch",
    description: "Assets, supporter outreach and launch-day coordination.",
    priceFrom: null,
  },
  {
    name: "PR push",
    description: "Press release, media list and outreach for one announcement.",
    priceFrom: null,
  },
  {
    name: "Extra content pack",
    description: "Four more long-form pieces, edited and SEO-ready.",
    priceFrom: null,
  },
  {
    name: "Ad creative pack",
    description: "A batch of fresh ad copy and creative briefs for testing.",
    priceFrom: null,
  },
];

// Agency vs a 4-person in-house team. Costs stay placeholders until the team
// supplies salary estimates with a named source (no invented numbers).
export const costComparison = {
  caption: "Dvipara Studios compared with hiring a 4-person in-house team",
  columns: ["Dvipara Studios", "4-person in-house team"],
  rows: [
    {
      label: "Monthly cost",
      values: [
        "Published retainer price",
        "4 salaries, plus tools and benefits",
      ],
    },
    {
      label: "Time to start",
      values: ["Live within 14 days", "Months to hire and onboard"],
    },
    {
      label: "Skills covered",
      values: [
        "Strategy, SEO, content, ads, email, CRO",
        "Whatever the 4 hires know",
      ],
    },
    {
      label: "AI platform",
      values: ["TroviqAI included", "Buy and learn tools yourself"],
    },
    {
      label: "Commitment",
      values: ["30-day rolling", "Employment contracts and notice periods"],
    },
  ],
};

export const pricingFaqs: FAQ[] = [
  {
    q: "Why month-to-month?",
    a: "Because we should earn your business every month. Every retainer runs on a 30-day rolling contract, so you can stop with 30 days' notice.",
  },
  {
    q: "What's not included?",
    a: "Each plan lists what it doesn't cover. Ad spend, video production and offline events are never included in our fee.",
  },
  {
    q: "Is ad spend included?",
    a: "No. Ad spend is paid directly to Google, Meta or LinkedIn from your own accounts. Our fee covers strategy and management.",
  },
  {
    q: "Can we switch plans?",
    a: "Yes. You can move up or down at the start of any month as your needs change.",
  },
  {
    q: "Are prices inclusive of GST?",
    a: "No. Prices are shown before GST, which is added to each invoice at the applicable rate.",
  },
  {
    q: "How does billing work?",
    a: "Retainers are invoiced monthly in advance. The Launch Sprint's payment schedule is set out in your proposal before you sign.",
  },
];
