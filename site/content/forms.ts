// E05: shared options and consent wording for every lead form.
// Bump NOTICE_VERSION whenever the privacy notice or consent text changes;
// it is stored with each consent record (E13).
export const NOTICE_VERSION = "privacy-1.0-2026-11-16";

export const stageOptions = [
  { value: "pre-seed", label: "Pre-seed" },
  { value: "seed", label: "Seed" },
  { value: "series-a", label: "Series A" },
  { value: "other", label: "Other" },
] as const;

export const budgetOptions = [
  { value: "under-50k", label: "Below ₹50K a month" },
  { value: "50k-1.5l", label: "₹50K–1.5L a month" },
  { value: "1.5l-5l", label: "₹1.5L–5L a month" },
  { value: "over-5l", label: "Above ₹5L a month" },
] as const;

export const consentText = {
  marketing:
    "Send me occasional emails about growth ideas and Dvipara Studios services. I can unsubscribe any time.",
  analysis:
    "Use my website's public content in a TroviqAI analysis so a strategist can prepare my report.",
} as const;

export type LeadType =
  "analysis" | "contact" | "newsletter" | "demo" | "estimate" | "data-request";

export const thankYou: Record<
  LeadType,
  { title: string; body: string; steps: string[] }
> = {
  analysis: {
    title: "Your growth analysis is on its way",
    body: "A strategist will run TroviqAI's Scout on your site and review the findings before anything reaches you.",
    steps: [
      "Check your inbox for a confirmation email",
      "Your report arrives within 48 hours",
      "Book a call if you'd like to walk through it together",
    ],
  },
  contact: {
    title: "Thanks, we've got your message",
    body: "A strategist will reply within one working day.",
    steps: [
      "Check your inbox for a confirmation email",
      "We'll reply with questions or a time to talk",
      "Skip the wait and book a call directly",
    ],
  },
  demo: {
    title: "Thanks, we'll be in touch to book your call",
    body: "A strategist will email you within one working day with times that suit you.",
    steps: [
      "Check your inbox for a confirmation email",
      "Pick a time from the options we send",
      "Bring your questions and your numbers",
    ],
  },
  newsletter: {
    title: "You're subscribed",
    body: "The weekly growth note lands in your inbox. One idea, tested on real startups, in five minutes.",
    steps: [
      "Check your inbox for a welcome email",
      "Add us to your contacts so it doesn't land in spam",
      "Get a free growth analysis while you wait",
    ],
  },
  "data-request": {
    title: "We've received your request",
    body: "Our grievance officer will respond within the timeline set out in our privacy notice.",
    steps: [
      "Check your inbox for a confirmation email",
      "We may ask you to confirm your identity",
      "We'll tell you what we've done, or why we can't",
    ],
  },
  estimate: {
    title: "Your estimate is on its way",
    body: "We've emailed you the package and price range from the estimator.",
    steps: [
      "Check your inbox for your estimate",
      "Book a call to turn it into a plan",
      "Or start with a free growth analysis",
    ],
  },
};
