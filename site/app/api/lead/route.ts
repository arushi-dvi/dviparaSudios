import { NextResponse, type NextRequest } from "next/server";
import { leadSchema, scoreLead } from "@/lib/lead";
import {
  consentRecord,
  pushToHubspot,
  sendAlert,
  sendConfirmation,
  storeConsent,
  verifyTurnstile,
} from "@/lib/leadDelivery";

// E05: every form on the site posts JSON here.
export async function POST(request: NextRequest) {
  const origin = request.headers.get("origin");
  if (origin && new URL(origin).host !== request.headers.get("host")) {
    return NextResponse.json(
      { ok: false, error: "Bad origin" },
      { status: 403 },
    );
  }

  let json: unknown;
  try {
    json = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON" },
      { status: 400 },
    );
  }

  // Honeypot: bots fill every field. Pretend success so they don't retry.
  if (
    json &&
    typeof json === "object" &&
    (json as { website?: unknown }).website
  ) {
    return NextResponse.json({ ok: true });
  }

  const parsed = leadSchema.safeParse(json);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] ?? "form");
      fieldErrors[key] ??= issue.message;
    }
    return NextResponse.json({ ok: false, fieldErrors }, { status: 400 });
  }
  const lead = parsed.data;

  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? null;
  if (!(await verifyTurnstile(lead.turnstileToken, ip))) {
    return NextResponse.json(
      { ok: false, error: "Spam check failed. Please try again." },
      { status: 400 },
    );
  }

  const consent = consentRecord(lead, new Date().toISOString());
  const score = scoreLead(lead);
  await storeConsent(consent);

  const [alert, , hubspot] = await Promise.allSettled([
    sendAlert(lead, score, consent),
    sendConfirmation(lead),
    // Privacy requests go to the team inbox only, never into the CRM.
    lead.type === "data-request" ? Promise.resolve(false) : pushToHubspot(lead),
  ]);
  const ok = (r: PromiseSettledResult<boolean>) =>
    r.status === "fulfilled" && r.value;
  if (!ok(alert) && !ok(hubspot)) {
    // Nothing reached the team: keep the full lead in the server log.
    console.warn("[lead] not delivered to email or CRM", JSON.stringify(lead));
  }

  return NextResponse.json({ ok: true });
}
