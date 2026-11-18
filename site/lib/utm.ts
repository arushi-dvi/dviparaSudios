// E15: first-touch campaign parameters, kept for the browser session and sent
// with every lead, so alert emails and HubSpot show where a lead came from.
const KEY = "dv-utm";
const PARAMS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_term",
  "utm_content",
  "gclid",
  "fbclid",
  "li_fat_id",
] as const;

export type Utm = Partial<
  Record<(typeof PARAMS)[number] | "landing_page" | "referrer", string>
>;

/** Call once per page load. Stores the first set of UTMs seen this session. */
export function captureUtm() {
  try {
    if (sessionStorage.getItem(KEY)) return;
    const q = new URLSearchParams(window.location.search);
    const utm: Utm = {};
    for (const p of PARAMS) {
      const v = q.get(p);
      if (v) utm[p] = v.slice(0, 200);
    }
    utm.landing_page = window.location.pathname;
    if (
      document.referrer &&
      !document.referrer.startsWith(window.location.origin)
    )
      utm.referrer = document.referrer.slice(0, 300);
    sessionStorage.setItem(KEY, JSON.stringify(utm));
  } catch {
    // Storage blocked: leads simply arrive without a source.
  }
}

export function readUtm(): Utm | undefined {
  try {
    const raw = sessionStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as Utm) : undefined;
  } catch {
    return undefined;
  }
}
