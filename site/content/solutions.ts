import type { Solution } from "./types";

// E08. Each page links to at least 2 services and recommends one package.
export const solutions: Solution[] = [
  {
    slug: "pre-seed",
    kind: "stage",
    title: "Pre-seed",
    navDescription: "Positioning, a landing page and your first users",
    team: "2–5 people, no marketer",
    mainNeed: "Positioning, a landing page and a waitlist",
    packageId: "launch-sprint",
    pain: "You've built something. Now you need to explain it clearly and find the first 50 people who care.",
    pains: [
      {
        title: "Nobody gets it in one line",
        body: "Your homepage explains features, not the problem. Visitors leave before they understand why it matters.",
      },
      {
        title: "No marketer, no time",
        body: "Founders are building and selling. Marketing happens at midnight, if at all.",
      },
      {
        title: "Ads feel like guessing",
        body: "Without a clear ICP or a page that converts, paid spend disappears with little to show.",
      },
    ],
    plan: [
      {
        month: "Month 1",
        title: "Positioning and launch page",
        items: [
          "Scout reads your site and market; we validate the ICP with you",
          "Positioning and one-line message",
          "Launch page and waitlist built with Website Studio",
        ],
      },
      {
        month: "Month 2",
        title: "Things that don't scale",
        items: [
          "Founder outreach to 100 hand-picked prospects",
          "Community seeding where your buyers already gather",
          "5 customer interviews to sharpen the message",
        ],
      },
      {
        month: "Month 3",
        title: "Find the signal",
        items: [
          "Double down on the channel that brought real conversations",
          "First founder-led content",
          "A plan for seed-stage growth",
        ],
      },
    ],
    services: ["go-to-market-strategy", "launch-and-pr", "content-marketing"],
    fitCheck: [
      "You have a product or prototype people can try",
      "You don't have a marketer yet",
      "You want your first users, not vanity traffic",
      "You can spend an hour a week with us",
    ],
    metaTitle: "Marketing for Pre-seed Startups | Dvipara Studios",
    metaDescription:
      "Positioning, a launch page and your first users through founder outreach and community, not ad spend. The Launch Sprint for pre-seed startups.",
  },
  {
    slug: "seed",
    kind: "stage",
    title: "Seed",
    navDescription: "Find your first repeatable channel",
    team: "5–25 people, founder runs marketing",
    mainNeed: "A first repeatable channel and steady leads",
    packageId: "growth-retainer",
    pain: "The founder's network got you here. Now you need a channel that brings leads every month without you.",
    pains: [
      {
        title: "Growth depends on the founder",
        body: "Most deals still come from your network, and that doesn't scale.",
      },
      {
        title: "Too many channels, no focus",
        body: "You've tried a bit of everything. Nothing has had enough attention to work.",
      },
      {
        title: "Hiring a team is slow and costly",
        body: "A full in-house team takes months to hire and a big share of your runway.",
      },
    ],
    plan: [
      {
        month: "Month 1",
        title: "Pick the channels",
        items: [
          "GTM plan: ICP, message and channel scorecard",
          "Choose 1–2 channels to focus on",
          "SEO and AEO audit with Scout",
        ],
      },
      {
        month: "Month 2",
        title: "Build the engine",
        items: [
          "Outbound to ICP accounts with Hunt and Reach",
          "4–8 content pieces drafted by Quill and edited by people",
          "Tracking and a first Pulse report",
        ],
      },
      {
        month: "Month 3",
        title: "Make it repeatable",
        items: [
          "Cut what doesn't work, scale what does",
          "Monthly reporting on leads and pipeline",
          "A playbook your team can run",
        ],
      },
    ],
    services: [
      "go-to-market-strategy",
      "seo-and-ai-search",
      "email-and-lifecycle",
      "content-marketing",
    ],
    fitCheck: [
      "You've raised a seed round or have early revenue",
      "The founder still runs marketing",
      "You want one channel working before you add more",
      "You'd rather not hire a full team yet",
    ],
    metaTitle: "Marketing for Seed-stage Startups | Dvipara Studios",
    metaDescription:
      "Find your first repeatable growth channel with a senior strategist and TroviqAI. Month-to-month Growth Retainer for seed-stage startups.",
  },
  {
    slug: "series-a",
    kind: "stage",
    title: "Series A",
    navDescription: "Scale channels and report on pipeline",
    team: "25–80 people, 1–2 marketers",
    mainNeed: "Scaling channels and reporting on pipeline",
    packageId: "scale-retainer",
    pain: "You have channels that work. Now you need to scale them and show the board what marketing brings in.",
    pains: [
      {
        title: "A small team stretched thin",
        body: "One or two marketers can't run SEO, ads, content and lifecycle well at the same time.",
      },
      {
        title: "Reporting that the board doubts",
        body: "Clicks and impressions don't answer the question investors ask: what did it add to pipeline?",
      },
      {
        title: "Scaling raises CAC",
        body: "More spend on the same channel brings diminishing returns without new channels and better conversion.",
      },
    ],
    plan: [
      {
        month: "Month 1",
        title: "Audit and embed",
        items: [
          "Join your team's tools and rituals",
          "Audit every channel, the funnel and tracking",
          "Agree pipeline targets with leadership",
        ],
      },
      {
        month: "Month 2",
        title: "Scale and add",
        items: [
          "Scale the best channel with paid media management",
          "Launch a second channel",
          "Start conversion tests on key pages",
        ],
      },
      {
        month: "Month 3",
        title: "Report on pipeline",
        items: [
          "Weekly reporting tied to pipeline with Pulse",
          "Quarterly plan for the next stage",
          "Hiring advice for your in-house team",
        ],
      },
    ],
    services: [
      "performance-marketing",
      "conversion-optimisation",
      "seo-and-ai-search",
      "email-and-lifecycle",
    ],
    fitCheck: [
      "You've raised a Series A or have strong revenue growth",
      "You have one or two marketers who need senior support",
      "The board wants marketing tied to pipeline",
      "You're ready to run several channels at once",
    ],
    metaTitle: "Marketing for Series A Startups | Dvipara Studios",
    metaDescription:
      "An embedded senior growth team for Series A startups: scale channels and report on pipeline, powered by TroviqAI.",
  },
  {
    slug: "saas",
    kind: "industry",
    title: "SaaS",
    navDescription: "Pipeline for B2B software",
    mainNeed: "Qualified demos and a pipeline investors trust",
    packageId: "growth-retainer",
    pain: "Long sales cycles, many decision-makers, and a board that wants to see pipeline, not traffic.",
    pains: [
      {
        title: "Demos that don't qualify",
        body: "Plenty of signups and calls, but few match your ICP or have budget.",
      },
      {
        title: "Buyers research without you",
        body: "B2B buyers read, compare and ask AI assistants before they ever talk to sales.",
      },
      {
        title: "Attribution is a mess",
        body: "Nobody can say which channel brought the deals that closed.",
      },
    ],
    channels: [
      "SEO and AI search for problem-aware buyers",
      "Account-based outbound to a defined ICP",
      "Founder-led LinkedIn content",
      "Lifecycle email to turn trials into customers",
    ],
    plan: [
      {
        month: "Month 1",
        title: "ICP and pipeline baseline",
        items: [
          "Scout and Compass map your ICP and competitors",
          "Fix tracking from first visit to closed deal",
          "SEO and AEO audit",
        ],
      },
      {
        month: "Month 2",
        title: "Demand and outbound",
        items: [
          "First content cluster live",
          "Outbound to ICP accounts with Hunt and Reach",
          "Trial and demo nurture sequences",
        ],
      },
      {
        month: "Month 3",
        title: "Scale what qualifies",
        items: [
          "Report on qualified demos, not signups",
          "Scale the channel with the best pipeline",
          "Plan the next quarter",
        ],
      },
    ],
    services: [
      "seo-and-ai-search",
      "email-and-lifecycle",
      "go-to-market-strategy",
      "content-marketing",
    ],
    fitCheck: [
      "You sell software to businesses",
      "Your sales cycle has more than one decision-maker",
      "You need to show pipeline to investors",
    ],
    metaTitle: "Marketing for SaaS Startups | Dvipara Studios",
    metaDescription:
      "Growth marketing for B2B SaaS startups: ICP, SEO and AI search, outbound and pipeline reporting.",
  },
  {
    slug: "d2c",
    kind: "industry",
    title: "D2C",
    navDescription: "Lower CAC and more repeat purchases",
    mainNeed: "Lower CAC and more repeat purchases",
    packageId: "growth-retainer",
    pain: "Ad costs keep rising, and a first order alone rarely pays back what it cost to win the customer.",
    pains: [
      {
        title: "CAC keeps climbing",
        body: "The same ads cost more every quarter and audiences tire quickly.",
      },
      {
        title: "One-time buyers",
        body: "Most customers never come back, so every sale has to pay for itself.",
      },
      {
        title: "Creative can't keep up",
        body: "Ads need fresh angles every week, and the team can't produce them fast enough.",
      },
    ],
    channels: [
      "Meta and Google ads with fast creative testing",
      "Lifecycle email and WhatsApp for repeat purchase",
      "SEO for high-intent product searches",
      "Content and creators that build the brand",
    ],
    compliance:
      "Consumer advertising in India must follow ASCI's code and the Consumer Protection Act, including the 2023 guidelines on dark patterns. We avoid fake urgency, hidden costs and unverified claims.",
    plan: [
      {
        month: "Month 1",
        title: "Unit economics first",
        items: [
          "Audit ads, tracking and the store funnel",
          "Agree target CAC and payback",
          "Map the post-purchase journey",
        ],
      },
      {
        month: "Month 2",
        title: "Test and retain",
        items: [
          "Weekly creative tests with copy variants from Quill",
          "Post-purchase and win-back flows",
          "Fix the biggest drop-off in checkout",
        ],
      },
      {
        month: "Month 3",
        title: "Scale profitably",
        items: [
          "Scale winning ads within the CAC target",
          "Report on repeat purchase rate",
          "Plan for seasonal peaks",
        ],
      },
    ],
    services: [
      "performance-marketing",
      "email-and-lifecycle",
      "conversion-optimisation",
    ],
    fitCheck: [
      "You sell products directly to consumers online",
      "Paid ads are a big share of your growth",
      "You want more customers to buy again",
    ],
    metaTitle: "Marketing for D2C Brands | Dvipara Studios",
    metaDescription:
      "Growth marketing for D2C startups: performance ads, content and lifecycle email that lower CAC and lift repeat purchase.",
  },
  {
    slug: "fintech",
    kind: "industry",
    title: "Fintech",
    navDescription: "Trust-first growth within the rules",
    mainNeed: "Trust and growth inside advertising rules",
    packageId: "growth-retainer",
    pain: "People don't hand money to brands they don't trust, and the rules on what you can say are strict.",
    pains: [
      {
        title: "Trust comes before signups",
        body: "Users want proof that you're safe and regulated before they share financial details.",
      },
      {
        title: "Strict advertising rules",
        body: "Claims about returns, rates and approvals need care, and ad platforms ask for extra verification.",
      },
      {
        title: "Expensive acquisition",
        body: "Financial keywords and audiences are among the most expensive to buy.",
      },
    ],
    channels: [
      "Educational content and SEO that build trust",
      "AI search, where users now ask money questions",
      "Compliant paid campaigns on verified accounts",
      "Lifecycle email for activation and first transaction",
    ],
    compliance:
      "Financial products in India are advertised under rules from regulators such as RBI, SEBI and IRDAI, along with ASCI's code. Google and Meta also require advertiser verification for many financial services ads. Every claim goes through your compliance owner before it is published.",
    plan: [
      {
        month: "Month 1",
        title: "Trust and compliance",
        items: [
          "Agree a claims and approval process with your compliance owner",
          "Trust audit of your site and app store pages",
          "SEO and AEO audit",
        ],
      },
      {
        month: "Month 2",
        title: "Educate",
        items: [
          "Educational content cluster live",
          "Activation emails for new signups",
          "Verified ad accounts and first compliant campaigns",
        ],
      },
      {
        month: "Month 3",
        title: "Grow",
        items: [
          "Scale the channel with the best activated users",
          "Report on activation, not installs",
          "Plan the next quarter",
        ],
      },
    ],
    services: [
      "content-marketing",
      "seo-and-ai-search",
      "performance-marketing",
      "email-and-lifecycle",
    ],
    fitCheck: [
      "You offer a financial product or infrastructure",
      "You have a compliance owner who can approve claims",
      "You need users who activate, not just install",
    ],
    metaTitle: "Marketing for Fintech Startups | Dvipara Studios",
    metaDescription:
      "Growth marketing for fintech startups: trust-first content, SEO and compliant campaigns.",
  },
  {
    slug: "edtech",
    kind: "industry",
    title: "Edtech",
    navDescription: "Enrolments, activation and retention",
    mainNeed: "Enrolments, activation and retention",
    packageId: "growth-retainer",
    pain: "Learners and parents compare many options, and many who enrol never finish.",
    pains: [
      {
        title: "Crowded, noisy market",
        body: "Every platform promises outcomes, so buyers have learned to ignore big claims.",
      },
      {
        title: "Enrolments don't stick",
        body: "Many learners sign up and drop off within the first weeks.",
      },
      {
        title: "Seasonal demand",
        body: "Admissions and exam cycles create sharp peaks that need planning months ahead.",
      },
    ],
    channels: [
      "SEO and AI search for course and career questions",
      "Performance ads timed to admission cycles",
      "Onboarding and progress emails",
      "Community and alumni stories",
    ],
    compliance:
      "Education advertising in India must follow ASCI's code, including its guidelines for education advertising. Claims about results, placements or rankings need evidence, and we keep them honest.",
    plan: [
      {
        month: "Month 1",
        title: "Map the learner journey",
        items: [
          "Funnel audit from first visit to course completion",
          "SEO and AEO audit",
          "Plan around the next admission cycle",
        ],
      },
      {
        month: "Month 2",
        title: "Enrol and activate",
        items: [
          "Content for high-intent course questions",
          "Campaigns ahead of peak season",
          "Onboarding emails for the first two weeks",
        ],
      },
      {
        month: "Month 3",
        title: "Retain",
        items: [
          "Progress and re-engagement emails",
          "Report on active learners, not signups",
          "Plan the next intake",
        ],
      },
    ],
    services: [
      "seo-and-ai-search",
      "performance-marketing",
      "email-and-lifecycle",
    ],
    fitCheck: [
      "You sell courses, programmes or learning tools",
      "Enrolments rise and fall with the academic calendar",
      "You care about completion, not only signups",
    ],
    metaTitle: "Marketing for Edtech Startups | Dvipara Studios",
    metaDescription:
      "Growth marketing for edtech startups: content, performance ads and lifecycle email that drive enrolments and retention.",
  },
];

export const stageSolutions = solutions.filter((s) => s.kind === "stage");
export const industrySolutions = solutions.filter((s) => s.kind === "industry");
export const solutionBySlug = (slug: string) =>
  solutions.find((s) => s.slug === slug);
