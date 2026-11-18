import type { Service } from "./types";

// E07. Paid ad buying is strategist-led: do not claim TroviqAI runs ads.
// priceFrom stays null until leadership approves prices (renders a placeholder).
export const services: Service[] = [
  {
    slug: "go-to-market-strategy",
    title: "Go-to-market strategy",
    shortTitle: "GTM strategy",
    navDescription: "ICP, messaging and a channel plan you can act on",
    outcome: "Know exactly who to sell to, what to say and where to say it.",
    summary:
      "We turn your product into an ICP, positioning and a 90-day channel plan, grounded in research rather than guesses.",
    agents: [
      {
        id: "scout",
        role: "Reads your site and validates positioning and ICP",
      },
      { id: "compass", role: "Maps the market, competitors and signals" },
    ],
    priceFrom: null,
    includedIn: ["launch-sprint", "growth-retainer", "scale-retainer"],
    metaTitle: "Go-to-Market Strategy for Startups | Dvipara Studios",
    metaDescription:
      "ICP, positioning and a 90-day channel plan for pre-seed to Series A startups, researched with TroviqAI and approved by a senior strategist.",
    primaryKeyword: "go-to-market strategy for startups",
    forWho: [
      "Founders about to launch who need a clear ICP and message",
      "Seed teams whose growth stalled after the founder's network ran out",
      "Teams entering a new segment, city or country",
    ],
    notFor: [
      "Teams that want ads switched on tomorrow without a plan",
      "Companies with a proven channel that only need more volume",
      "Anyone looking for a 100-page deck nobody reads",
    ],
    deliverables: [
      "ICP definition with firmographics and buying triggers",
      "Positioning statement and messaging framework",
      "Competitor map with how each one positions",
      "Channel scorecard: where to start and why",
      "90-day plan with owners, budget and targets",
      "Homepage and pitch messaging rewrites",
    ],
    process: [
      {
        when: "Week 1",
        title: "Research",
        detail:
          "Scout reads your site and market, Compass maps competitors, and we interview you and 3–5 customers.",
      },
      {
        when: "Week 2",
        title: "Approve the understanding",
        detail:
          "You review the ICP and positioning with your strategist. Nothing moves until you agree.",
      },
      {
        when: "Week 3",
        title: "Plan",
        detail:
          "We score channels, size budgets and write the 90-day plan with clear targets.",
      },
      {
        when: "Day 14 onward",
        title: "Go live",
        detail:
          "The first channel is live within 14 days of kickoff, and we review results every month.",
      },
    ],
    faqs: [
      {
        q: "How is this different from a strategy deck?",
        a: "The output is a plan with owners, targets and a channel that goes live within 14 days. You also get the research behind every choice, so you can see why we picked it.",
      },
      {
        q: "Do you interview our customers?",
        a: "Yes, with your introduction. Three to five short calls give us the language buyers really use, which no tool can replace.",
      },
      {
        q: "We have no customers yet. Can you still help?",
        a: "Yes. For pre-seed teams we work from your market, competitors and founder interviews, then test the ICP with outreach before you spend on ads.",
      },
      {
        q: "Can our team run the plan after you hand it over?",
        a: "Yes. The plan is written for the team that will run it. Many founders keep us on a retainer to run the first channel with them.",
      },
    ],
  },
  {
    slug: "seo-and-ai-search",
    title: "SEO and AI search (AEO/GEO)",
    shortTitle: "SEO and AI search",
    navDescription: "Rank on Google and get cited in AI answers",
    outcome:
      "Organic demand from Google, and citations in ChatGPT, Gemini and Perplexity.",
    summary:
      "Technical SEO, topic clusters and answer-ready content, so buyers find you whether they search or ask an AI.",
    agents: [
      { id: "scout", role: "Checks SEO and AEO readiness of your site" },
      { id: "quill", role: "Drafts and optimises content for SEO and AEO" },
      { id: "pulse", role: "Tracks performance in one dashboard" },
    ],
    priceFrom: null,
    includedIn: ["growth-retainer", "scale-retainer"],
    metaTitle: "SEO and AI Search for Startups | Dvipara Studios",
    metaDescription:
      "SEO and answer engine optimisation for startups: rank on Google and get cited in AI answers, with every piece reviewed by a strategist.",
    primaryKeyword: "SEO for startups",
    forWho: [
      "Startups whose buyers research online before they talk to sales",
      "Teams with a site that gets little organic traffic",
      "Founders who want to show up when buyers ask ChatGPT for options",
    ],
    notFor: [
      "Teams that need leads this week (SEO takes months to compound)",
      "Products with almost no search demand yet",
      "Anyone who wants guaranteed rankings (nobody can honestly promise them)",
    ],
    deliverables: [
      "Technical SEO audit with a prioritised fix list",
      "SEO and AEO readiness score for your site",
      "Keyword and question cluster map",
      "4–8 articles or landing pages a month",
      "Schema markup for key pages",
      "Internal linking plan",
      "Monthly report on rankings, traffic and AI citations",
    ],
    process: [
      {
        when: "Week 1",
        title: "Audit",
        detail:
          "Scout checks SEO and AEO readiness. A strategist turns the findings into a fix list ranked by impact.",
      },
      {
        when: "Week 2",
        title: "Cluster map",
        detail:
          "We map the questions your buyers ask and agree the first content cluster with you.",
      },
      {
        when: "Day 14",
        title: "First pages live",
        detail:
          "Technical fixes ship and the first pieces, drafted by Quill and edited by people, are published.",
      },
      {
        when: "Monthly",
        title: "Publish and measure",
        detail:
          "New content every month, with Pulse tracking what ranks, what gets cited and what converts.",
      },
    ],
    faqs: [
      {
        q: "What is AEO or GEO?",
        a: "Answer engine optimisation (also called generative engine optimisation) means structuring your content so AI assistants like ChatGPT, Gemini and Perplexity can understand it and cite it in their answers.",
      },
      {
        q: "How long until we see results?",
        a: "Technical fixes can help within weeks. New content usually takes three to six months to rank well, which is why we report on leading signals every month.",
      },
      {
        q: "Is the content written by AI?",
        a: "Quill drafts it. A human editor rewrites it in your voice and checks every fact and claim before anything is published.",
      },
      {
        q: "Will you change our website?",
        a: "Only with your approval. We can make changes directly or hand your developer a clear ticket list.",
      },
    ],
  },
  {
    slug: "content-marketing",
    title: "Content marketing",
    shortTitle: "Content marketing",
    navDescription: "Founder-led content that builds trust and pipeline",
    outcome: "Thought leadership that sounds like you and brings in buyers.",
    summary:
      "Articles, landing pages, newsletters and LinkedIn posts in your founder's voice, produced fast and edited by humans.",
    agents: [
      {
        id: "quill",
        role: "Drafts blogs, emails and social posts in your voice",
      },
    ],
    priceFrom: null,
    includedIn: ["growth-retainer", "scale-retainer"],
    metaTitle: "Content Marketing for Startups | Dvipara Studios",
    metaDescription:
      "Founder-led content marketing for startups: articles, newsletters and LinkedIn posts drafted with TroviqAI and edited by people.",
    primaryKeyword: "content marketing for startups",
    forWho: [
      "Founders with strong opinions and no time to write",
      "B2B startups selling to buyers who read before they buy",
      "Teams that want a newsletter or LinkedIn presence that converts",
    ],
    notFor: [
      "Teams that want volume over quality",
      "Founders who won't give 30 minutes a month for interviews",
      "Brands that only need product photos or video",
    ],
    deliverables: [
      "Content strategy tied to your ICP and pipeline",
      "Voice guide built from founder interviews",
      "4–8 long-form articles a month",
      "8–12 LinkedIn posts a month for the founder",
      "Monthly newsletter issue",
      "Content repurposing across channels",
      "Monthly performance report",
    ],
    process: [
      {
        when: "Week 1",
        title: "Voice and topics",
        detail:
          "A 45-minute founder interview, plus a review of what you've already written, gives us your voice.",
      },
      {
        when: "Week 2",
        title: "Calendar",
        detail:
          "We agree a monthly calendar of themes, formats and channels with you.",
      },
      {
        when: "Day 14",
        title: "First pieces live",
        detail:
          "Quill drafts, an editor rewrites, and you approve before anything is published.",
      },
      {
        when: "Monthly",
        title: "Interview, publish, learn",
        detail:
          "A short monthly interview feeds the next batch, and we double down on what drives replies and leads.",
      },
    ],
    faqs: [
      {
        q: "Will it sound like us?",
        a: "Yes. We build a voice guide from interviews and your past writing, and a human editor works on every piece. You approve everything before it goes live.",
      },
      {
        q: "How much of the founder's time do you need?",
        a: "About 30–45 minutes a month for an interview, plus quick approvals.",
      },
      {
        q: "Do you post on our behalf?",
        a: "We can schedule posts after you approve them, or hand them over ready to post. Your choice.",
      },
      {
        q: "How do you measure content?",
        a: "By leads, replies and pipeline it influences, not only views. Pulse tracks engagement and we tie it to your CRM where we can.",
      },
    ],
  },
  {
    slug: "performance-marketing",
    title: "Performance marketing",
    shortTitle: "Performance ads",
    navDescription: "Paid leads on Google, Meta and LinkedIn at a target CAC",
    outcome:
      "Paid campaigns that bring leads at a cost you can defend to investors.",
    summary:
      "Strategist-run campaigns on Google, Meta and LinkedIn, with fast creative testing and reporting tied to pipeline.",
    agents: [
      { id: "quill", role: "Drafts ad copy variants for testing" },
      { id: "pulse", role: "Reports engagement alongside your ad data" },
    ],
    priceFrom: null,
    includedIn: ["scale-retainer"],
    metaTitle: "Performance Marketing for Startups | Dvipara Studios",
    metaDescription:
      "Google, Meta and LinkedIn ads for startups, run by senior strategists and reported on leads and pipeline, not clicks.",
    primaryKeyword: "performance marketing for startups",
    forWho: [
      "Startups with a clear ICP and a page that already converts",
      "Teams with a monthly ad budget they want to scale with care",
      "Founders who need to show CAC and payback to investors",
    ],
    notFor: [
      "Teams without a working landing page or offer yet",
      "Budgets too small to learn from (we'll tell you honestly)",
      "Anyone measuring success by clicks or impressions",
    ],
    deliverables: [
      "Account audit and tracking setup",
      "Campaign structure for Google, Meta or LinkedIn",
      "Audience and keyword strategy from your ICP",
      "Ad copy and creative briefs, tested every week",
      "Landing page recommendations",
      "Weekly optimisation by a strategist",
      "Monthly report on leads, CAC and pipeline",
    ],
    process: [
      {
        when: "Week 1",
        title: "Audit and tracking",
        detail:
          "We check your accounts, fix conversion tracking and agree a target CAC.",
      },
      {
        when: "Week 2",
        title: "Build",
        detail:
          "Strategists build campaigns. Quill drafts copy variants and a strategist approves every ad.",
      },
      {
        when: "Day 14",
        title: "Launch",
        detail:
          "Campaigns go live with a clear testing plan and spend caps you approve.",
      },
      {
        when: "Weekly",
        title: "Test and scale",
        detail:
          "We cut what doesn't work, scale what does, and report on leads and pipeline.",
      },
    ],
    faqs: [
      {
        q: "Is ad spend included in your fee?",
        a: "No. Ad spend is paid directly to Google, Meta or LinkedIn from your own accounts. Our fee covers strategy, setup and management.",
      },
      {
        q: "Does TroviqAI run our ads?",
        a: "No. Our strategists run and optimise your campaigns. TroviqAI helps draft copy variants and track engagement.",
      },
      {
        q: "What budget do we need?",
        a: "Enough to get meaningful data each month. We'll recommend a starting budget after the audit, and tell you if paid isn't the right channel yet.",
      },
      {
        q: "Who owns the ad accounts?",
        a: "You do. We work inside your accounts, so you keep all data and history if we stop working together.",
      },
    ],
  },
  {
    slug: "email-and-lifecycle",
    title: "Email and lifecycle",
    shortTitle: "Email and lifecycle",
    navDescription: "Outreach, activation, nurture and retention",
    outcome:
      "More signups activated, more leads nurtured, more customers retained.",
    summary:
      "Personalised outreach and lifecycle sequences, with every message approved before it sends.",
    agents: [
      { id: "reach", role: "Drafts personalised email and LinkedIn messages" },
      { id: "quill", role: "Writes nurture and onboarding sequences" },
      { id: "pulse", role: "Tracks opens, clicks and engagement" },
    ],
    priceFrom: null,
    includedIn: ["growth-retainer", "scale-retainer"],
    metaTitle: "Email and Lifecycle Marketing for Startups | Dvipara Studios",
    metaDescription:
      "Outbound and lifecycle email for startups: personalised sequences drafted with TroviqAI, approved by a strategist before sending.",
    primaryKeyword: "email marketing for startups",
    forWho: [
      "B2B startups that sell to a known list of companies",
      "Products where many signups never activate",
      "Teams with leads going cold in the CRM",
    ],
    notFor: [
      "Anyone who wants to blast bought lists",
      "Teams that can't follow up on replies within a day",
      "Products without a clear next step for new users",
    ],
    deliverables: [
      "Target account and contact lists from your ICP",
      "Personalised outbound sequences on email and LinkedIn",
      "Onboarding and activation emails",
      "Lead nurture sequences",
      "Win-back and retention campaigns",
      "Deliverability setup and checks",
      "Monthly report on replies, activation and pipeline",
    ],
    process: [
      {
        when: "Week 1",
        title: "Map the journey",
        detail:
          "We map how leads and users move today and find where they drop off.",
      },
      {
        when: "Week 2",
        title: "Lists and drafts",
        detail:
          "We build the list from your ICP. Reach and Quill draft messages for each step.",
      },
      {
        when: "Day 14",
        title: "Approve and send",
        detail:
          "A strategist approves every message before it sends. Nothing goes out automatically.",
      },
      {
        when: "Monthly",
        title: "Improve",
        detail:
          "Pulse shows what gets opened and answered, and we rewrite what doesn't.",
      },
    ],
    faqs: [
      {
        q: "Will messages go out without our approval?",
        a: "No. TroviqAI drafts messages, and a strategist reviews and approves each one before it sends. You can review them too.",
      },
      {
        q: "Where do the contact lists come from?",
        a: "We build them from your ICP and your own CRM, and only contact people who fit it. We don't buy bulk lists.",
      },
      {
        q: "Which email tools do you work with?",
        a: "We work with the tools you already use where possible, and recommend a setup if you have none.",
      },
      {
        q: "How do you protect our domain reputation?",
        a: "We set up authentication, warm up sending gradually, keep volumes sensible and watch bounce and spam rates every week.",
      },
    ],
  },
  {
    slug: "conversion-optimisation",
    title: "Conversion optimisation",
    shortTitle: "Conversion (CRO)",
    navDescription: "More signups from the traffic you already have",
    outcome: "A higher share of visitors who sign up, book a demo or buy.",
    summary:
      "We find where visitors drop off, test better pages and messages, and keep what wins.",
    agents: [
      { id: "scout", role: "Audits positioning and clarity of your site" },
      { id: "pulse", role: "Measures engagement before and after changes" },
    ],
    priceFrom: null,
    includedIn: ["scale-retainer"],
    metaTitle: "Conversion Rate Optimisation for Startups | Dvipara Studios",
    metaDescription:
      "Conversion rate optimisation for startups: find the leaks in your funnel and test fixes that turn more visitors into signups.",
    primaryKeyword: "conversion rate optimisation for startups",
    forWho: [
      "Startups with steady traffic but few signups or demos",
      "Teams about to raise ad spend who want to fix the funnel first",
      "Products with a long or confusing signup flow",
    ],
    notFor: [
      "Sites with very little traffic (fix traffic first)",
      "Teams that can't ship page changes within a few weeks",
      "Anyone expecting one button colour to change everything",
    ],
    deliverables: [
      "Funnel audit with drop-off points",
      "Messaging and clarity review of key pages",
      "Prioritised test backlog",
      "Rewritten headlines, pages and forms",
      "A/B tests designed, run and read out",
      "Session recording and heatmap analysis",
      "Monthly results report",
    ],
    process: [
      {
        when: "Week 1",
        title: "Find the leaks",
        detail:
          "We review analytics and recordings, and Scout audits how clearly your site explains the product.",
      },
      {
        when: "Week 2",
        title: "Prioritise",
        detail:
          "We rank fixes by expected impact and effort, and agree the first tests with you.",
      },
      {
        when: "Day 14",
        title: "First tests live",
        detail:
          "Quick wins ship and the first experiments start, with copy approved by a strategist.",
      },
      {
        when: "Monthly",
        title: "Learn and keep winners",
        detail:
          "We read results honestly, keep what works and share what didn't.",
      },
    ],
    faqs: [
      {
        q: "How much traffic do we need?",
        a: "Enough to read a test within a few weeks. With less, we focus on clear fixes and user feedback instead of formal A/B tests.",
      },
      {
        q: "Do you build the page changes?",
        a: "We can, or we hand your developer clear specs. Either way, you approve every change.",
      },
      {
        q: "Which tools do you use?",
        a: "Your existing analytics, plus a testing and recording tool if you don't have one. We'll recommend a setup in week 1.",
      },
      {
        q: "What if a test loses?",
        a: "That's useful too. We document what we learned and use it in the next test.",
      },
    ],
  },
  {
    slug: "launch-and-pr",
    title: "Launch and PR",
    shortTitle: "Launch and PR",
    navDescription: "Product Hunt, funding and launch announcements",
    outcome:
      "A launch that people notice, and coverage that lasts beyond launch day.",
    summary:
      "Launch plans, launch pages, media and community outreach for product launches and funding announcements.",
    agents: [
      { id: "website-studio", role: "Builds a launch-ready page fast" },
      { id: "hunt", role: "Finds the right people and communities to reach" },
      { id: "quill", role: "Drafts announcements and press copy" },
    ],
    priceFrom: null,
    includedIn: ["launch-sprint", "scale-retainer"],
    metaTitle: "Startup Launch and PR | Dvipara Studios",
    metaDescription:
      "Product Hunt launches, funding announcements and startup PR, planned by senior strategists and produced with TroviqAI.",
    primaryKeyword: "startup launch marketing",
    forWho: [
      "Startups launching a product or a major feature",
      "Founders announcing a funding round",
      "Teams planning a Product Hunt launch",
    ],
    notFor: [
      "Launches less than two weeks away with nothing prepared",
      "Anyone who wants guaranteed coverage in a named publication",
      "Teams without a product people can try",
    ],
    deliverables: [
      "Launch plan and timeline",
      "Launch or announcement page",
      "Press release and media kit",
      "Journalist and community target list",
      "Product Hunt assets and supporter outreach",
      "Founder posts for launch week",
      "Post-launch report",
    ],
    process: [
      {
        when: "Week 1",
        title: "Story",
        detail:
          "We find the angle that makes your launch news, and agree the date and goals.",
      },
      {
        when: "Week 2",
        title: "Build",
        detail:
          "Website Studio builds the launch page. Quill drafts the release and posts. A strategist edits everything.",
      },
      {
        when: "Week 3",
        title: "Warm up",
        detail:
          "Hunt finds journalists and communities, and we send personal notes you approve.",
      },
      {
        when: "Launch week",
        title: "Launch and follow up",
        detail:
          "We run the launch day, follow up on coverage and report on what it brought in.",
      },
    ],
    faqs: [
      {
        q: "Can you guarantee press coverage?",
        a: "No honest agency can. We give your story the best chance with the right angle, the right people and good timing.",
      },
      {
        q: "How far ahead should we start?",
        a: "Four to six weeks before the launch date is ideal. Two weeks is the minimum.",
      },
      {
        q: "Do you help with Product Hunt?",
        a: "Yes: assets, timing, supporter outreach and launch-day coordination.",
      },
      {
        q: "Can you announce our funding round?",
        a: "Yes. We coordinate with your investors on timing and messaging, and prepare the release, page and founder posts.",
      },
    ],
  },
];

export const serviceBySlug = (slug: string) =>
  services.find((s) => s.slug === slug);

/** Services that use a given TroviqAI agent (E06 agent → service table). */
export const servicesUsingAgent = (id: Service["agents"][number]["id"]) =>
  services.filter((s) => s.agents.some((a) => a.id === id));
