import { z } from "zod";

// E05: one schema for every form. Shared by the client (types) and /api/lead.
const email = z
  .string({ required_error: "Enter your email address" })
  .trim()
  .toLowerCase()
  .email("Enter a valid email address")
  .max(200);
const stage = z.enum(["pre-seed", "seed", "series-a", "other"]);
const budget = z.enum(["under-50k", "50k-1.5l", "1.5l-5l", "over-5l"]);

const common = {
  email,
  consentMarketing: z.boolean().default(false),
  location: z.string().max(60).optional(),
  page: z.string().max(300).optional(),
  website: z.string().max(0).optional(), // honeypot: must stay empty
  turnstileToken: z.string().max(4096).optional(),
  utm: z.record(z.string().max(300)).optional(), // E15 first-touch source
};

export const leadSchema = z.discriminatedUnion("type", [
  z.object({
    type: z.literal("analysis"),
    ...common,
    url: z
      .string({ required_error: "Enter your website" })
      .trim()
      .min(3, "Enter your website")
      .max(300)
      .regex(
        /^(https?:\/\/)?[\w-]+(\.[\w-]+)+(\/\S*)?$/i,
        "Enter a valid website, e.g. yourstartup.com",
      ),
    stage,
    consentAnalysis: z.literal(true, {
      errorMap: () => ({ message: "We need this to prepare your analysis" }),
    }),
  }),
  z.object({
    type: z.literal("contact"),
    ...common,
    name: z
      .string({ required_error: "Enter your name" })
      .trim()
      .min(1, "Enter your name")
      .max(120),
    company: z
      .string({ required_error: "Enter your company" })
      .trim()
      .min(1, "Enter your company")
      .max(160),
    stage,
    budget,
    message: z.string().trim().max(3000).optional(),
  }),
  z.object({
    type: z.literal("demo"),
    ...common,
    name: z
      .string({ required_error: "Enter your name" })
      .trim()
      .min(1, "Enter your name")
      .max(120),
    company: z.string().trim().max(160).optional(),
  }),
  z.object({
    type: z.literal("newsletter"),
    ...common,
    consentMarketing: z.literal(true, {
      errorMap: () => ({ message: "Tick the box to subscribe" }),
    }),
  }),
  z.object({
    type: z.literal("data-request"), // E13 privacy rights request
    ...common,
    requestType: z.enum(["access", "correct", "erase", "withdraw"], {
      errorMap: () => ({ message: "Choose what you'd like us to do" }),
    }),
    details: z.string().trim().max(3000).optional(),
  }),
  z.object({
    type: z.literal("estimate"),
    ...common,
    estimate: z.object({
      stage: z.enum(["pre-seed", "seed", "series-a"]),
      services: z.array(z.string().max(60)).max(10),
      paidAds: z.boolean(),
      plan: z.string().max(60),
      range: z.string().max(120),
    }),
  }),
]);

export type Lead = z.infer<typeof leadSchema>;

const personalDomains = new Set([
  "gmail.com",
  "googlemail.com",
  "yahoo.com",
  "yahoo.co.in",
  "hotmail.com",
  "outlook.com",
  "live.com",
  "icloud.com",
  "me.com",
  "aol.com",
  "rediffmail.com",
  "proton.me",
  "protonmail.com",
  "zoho.com",
]);

/** Simple v1 score for the alert subject (full scoring is Phase 2). */
export function scoreLead(lead: Lead) {
  let score = 0;
  const reasons: string[] = [];
  if ("stage" in lead && (lead.stage === "seed" || lead.stage === "series-a")) {
    score += 20;
    reasons.push("+20 funded (seed or later)");
  }
  if (
    "budget" in lead &&
    (lead.budget === "1.5l-5l" || lead.budget === "over-5l")
  ) {
    score += 20;
    reasons.push("+20 budget above ₹1.5L");
  }
  const domain = lead.email.split("@")[1] ?? "";
  if (personalDomains.has(domain)) {
    score -= 10;
    reasons.push("−10 personal email domain");
  }
  return { score, reasons };
}
