"use client";

import { readUtm } from "@/lib/utm";

export type SubmitResult =
  | { ok: true }
  | { ok: false; fieldErrors: Record<string, string>; error?: string };

/** Validates on the client with the same schema as /api/lead, then posts. */
export async function submitLead(
  input: Record<string, unknown>,
): Promise<SubmitResult> {
  const payload = { ...input, utm: readUtm() };
  // Loaded on submit, so zod stays out of every page's initial JavaScript.
  const { leadSchema } = await import("@/lib/lead");
  const check = leadSchema.safeParse(payload);
  if (!check.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of check.error.issues) {
      const key = String(issue.path[0] ?? "form");
      fieldErrors[key] ??= issue.message;
    }
    return { ok: false, fieldErrors };
  }
  try {
    const res = await fetch("/api/lead/", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const data = (await res.json().catch(() => ({}))) as {
      ok?: boolean;
      fieldErrors?: Record<string, string>;
      error?: string;
    };
    if (res.ok && data.ok) return { ok: true };
    return {
      ok: false,
      fieldErrors: data.fieldErrors ?? {},
      error: data.error ?? "That didn't go through. Please try again.",
    };
  } catch {
    return {
      ok: false,
      fieldErrors: {},
      error:
        "We couldn't reach the server. Check your connection and try again.",
    };
  }
}
