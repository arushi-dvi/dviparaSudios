// E15: event names are fixed. GTM and consent are wired on Day 3; until then this only fills dataLayer.
export type EventName =
  | "audit_start"
  | "audit_submit"
  | "call_booked"
  | "demo_request"
  | "pricing_estimate"
  | "report_download"
  | "newsletter_signup"
  | "whatsapp_click"
  | "cta_click"
  | "scroll_75";

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
  }
}

export function track(event: EventName, params: Record<string, unknown> = {}) {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer ?? [];
  window.dataLayer.push({ event, ...params });
}
