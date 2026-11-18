// Server-only: imported by app/api/lead/route.ts. Never import from a client component.
import { appendFile, mkdir } from "node:fs/promises";
import path from "node:path";
import { site } from "@/content/site";
import {
  budgetOptions,
  consentText,
  NOTICE_VERSION,
  stageOptions,
} from "@/content/forms";
import type { Lead } from "./lead";

const env = (k: string) => process.env[k]?.trim() || undefined;

const labelOf = (
  opts: readonly { value: string; label: string }[],
  v?: string,
) => opts.find((o) => o.value === v)?.label ?? v ?? "";

export function alertSubject(lead: Lead, score: number) {
  let what: string;
  switch (lead.type) {
    case "analysis":
      what = `New analysis: ${lead.url}`;
      break;
    case "contact":
      what = `New contact: ${lead.name}, ${lead.company}`;
      break;
    case "demo":
      what = `New call request: ${lead.name}`;
      break;
    case "newsletter":
      what = `New newsletter signup: ${lead.email}`;
      break;
    case "estimate":
      what = `New pricing estimate: ${lead.email}`;
      break;
    case "data-request":
      // Privacy requests must be answered within the notice's timeline (E13).
      return `[DATA REQUEST: ${lead.requestType}] ${lead.email}`;
  }
  return `[Score ${score}] ${what}`;
}

export function leadSummary(lead: Lead): [string, string][] {
  const rows: [string, string][] = [
    ["Type", lead.type],
    ["Email", lead.email],
  ];
  if ("name" in lead) rows.push(["Name", lead.name]);
  if ("company" in lead && lead.company) rows.push(["Company", lead.company]);
  if ("url" in lead) rows.push(["Website", lead.url]);
  if ("stage" in lead) rows.push(["Stage", labelOf(stageOptions, lead.stage)]);
  if ("budget" in lead)
    rows.push(["Budget", labelOf(budgetOptions, lead.budget)]);
  if ("message" in lead && lead.message) rows.push(["Message", lead.message]);
  if ("estimate" in lead) {
    const e = lead.estimate;
    rows.push(
      ["Estimate stage", e.stage],
      ["Estimate services", e.services.join(", ") || "none"],
      ["Paid ads handled", e.paidAds ? "yes" : "no"],
      ["Suggested plan", e.plan],
      ["Range shown", e.range],
    );
  }
  if ("requestType" in lead) {
    rows.push(["Request", lead.requestType]);
    if (lead.details) rows.push(["Details", lead.details]);
  }
  rows.push(["Form location", lead.location ?? ""], ["Page", lead.page ?? ""]);
  for (const [k, v] of Object.entries(lead.utm ?? {})) rows.push([k, v]);
  return rows;
}

export interface ConsentRecord {
  timestamp: string;
  email: string;
  form: Lead["type"];
  noticeVersion: string;
  marketing: boolean;
  analysis: boolean;
  marketingText: string;
  analysisText?: string;
  page?: string;
}

export function consentRecord(lead: Lead, timestamp: string): ConsentRecord {
  const analysis = lead.type === "analysis" && lead.consentAnalysis === true;
  return {
    timestamp,
    email: lead.email,
    form: lead.type,
    noticeVersion: NOTICE_VERSION,
    marketing: lead.consentMarketing === true,
    analysis,
    marketingText: consentText.marketing,
    analysisText: analysis ? consentText.analysis : undefined,
    page: lead.page,
  };
}

/**
 * Stores the consent record (E05/E13). v1: a structured server log line (kept by
 * the host's log retention), a copy in the team alert email, and, outside
 * serverless hosts, a local .data/consents.jsonl file. A database store is Phase 2.
 */
export async function storeConsent(record: ConsentRecord) {
  console.info("[consent]", JSON.stringify(record));
  if (process.env.VERCEL) return;
  try {
    const dir = path.join(process.cwd(), ".data");
    await mkdir(dir, { recursive: true });
    await appendFile(
      path.join(dir, "consents.jsonl"),
      JSON.stringify(record) + "\n",
    );
  } catch (err) {
    console.error("[consent] local file write failed", err);
  }
}

export async function verifyTurnstile(
  token: string | undefined,
  ip: string | null,
) {
  const secret = env("TURNSTILE_SECRET_KEY");
  if (!secret) return true; // not configured: honeypot + validation only
  if (!token) return false;
  const body = new URLSearchParams({ secret, response: token });
  if (ip) body.set("remoteip", ip);
  try {
    const res = await fetch(
      "https://challenges.cloudflare.com/turnstile/v0/siteverify",
      { method: "POST", body },
    );
    const data = (await res.json()) as { success?: boolean };
    return data.success === true;
  } catch {
    return false;
  }
}

async function sendEmail(msg: {
  to: string;
  subject: string;
  text: string;
  replyTo?: string;
}) {
  const key = env("RESEND_API_KEY");
  if (!key) {
    console.info(
      "[lead] RESEND_API_KEY not set; email not sent:",
      msg.subject,
      "->",
      msg.to,
    );
    return false;
  }
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${key}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: env("LEAD_FROM_EMAIL") ?? `${site.name} <onboarding@resend.dev>`,
      to: [msg.to],
      subject: msg.subject,
      text: msg.text,
      reply_to: msg.replyTo,
    }),
  });
  if (!res.ok) {
    console.error("[lead] Resend error", res.status, await res.text());
    return false;
  }
  return true;
}

export async function sendAlert(
  lead: Lead,
  score: { score: number; reasons: string[] },
  consent: ConsentRecord,
) {
  const to = env("LEAD_ALERT_EMAIL");
  const text = [
    ...leadSummary(lead).map(([k, v]) => `${k}: ${v}`),
    "",
    `Score: ${score.score}${score.reasons.length ? ` (${score.reasons.join(", ")})` : ""}`,
    "",
    "Consent record:",
    JSON.stringify(consent, null, 2),
  ].join("\n");
  if (!to) {
    console.info("[lead] LEAD_ALERT_EMAIL not set. Lead:\n" + text);
    return false;
  }
  return sendEmail({
    to,
    subject: alertSubject(lead, score.score),
    text,
    replyTo: lead.email,
  });
}

const confirmations: Record<Lead["type"], { subject: string; body: string }> = {
  analysis: {
    subject: "Your free growth analysis is in progress",
    body: "Thanks for requesting a free growth analysis. A strategist will run TroviqAI's Scout agent on your website, review the findings, and email your report within 48 hours.",
  },
  contact: {
    subject: "We've got your message",
    body: "Thanks for getting in touch. A strategist will reply within one working day.",
  },
  demo: {
    subject: "Let's find a time to talk",
    body: "Thanks for requesting a strategy call. We'll email you within one working day with times that suit you.",
  },
  newsletter: {
    subject: "You're subscribed to the weekly growth note",
    body: "Thanks for subscribing. You'll get one practical growth idea a week. Reply to any issue to unsubscribe.",
  },
  "data-request": {
    subject: "We've received your data request",
    body: "Thanks. We've logged your request about your personal data and will respond as set out in our privacy notice. We may email you to confirm your identity first.",
  },
  estimate: {
    subject: "Your Dvipara Studios estimate",
    body: "Here's the estimate you asked for. Prices are confirmed in a proposal after a short call.",
  },
};

export async function sendConfirmation(lead: Lead) {
  const c = confirmations[lead.type];
  const extra =
    lead.type === "estimate"
      ? `\n\nSuggested plan: ${lead.estimate.plan}\nPrice range: ${lead.estimate.range}`
      : "";
  const greeting = "name" in lead ? `Hi ${lead.name},` : "Hi,";
  const text = `${greeting}\n\n${c.body}${extra}\n\nTo talk sooner, book a call: ${site.url}/book-a-call/\n\nThe ${site.name} team\n${site.url}`;
  return sendEmail({
    to: lead.email,
    subject: c.subject,
    text,
    replyTo: env("LEAD_ALERT_EMAIL"),
  });
}

export async function pushToHubspot(lead: Lead) {
  const portal = env("HUBSPOT_PORTAL_ID");
  const form = env("HUBSPOT_FORM_ID");
  if (!portal || !form) return false;
  // Only standard contact properties, so the HubSpot form accepts them.
  const fields = [{ name: "email", value: lead.email }];
  if ("name" in lead) fields.push({ name: "firstname", value: lead.name });
  if ("company" in lead && lead.company)
    fields.push({ name: "company", value: lead.company });
  if ("url" in lead) fields.push({ name: "website", value: lead.url });
  fields.push({
    name: "message",
    value: leadSummary(lead)
      .map(([k, v]) => `${k}: ${v}`)
      .join("\n"),
  });
  const res = await fetch(
    `https://api.hsforms.com/submissions/v3/integration/submit/${portal}/${form}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        fields,
        context: {
          pageUri: lead.page ? `${site.url}${lead.page}` : site.url,
          pageName: lead.type,
        },
      }),
    },
  );
  if (!res.ok)
    console.error("[lead] HubSpot error", res.status, await res.text());
  return res.ok;
}
