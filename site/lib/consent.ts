// E13: cookie consent state, stored per browser. Bump CONSENT_VERSION when the
// cookie notice changes, so every visitor is asked again.
export const CONSENT_VERSION = "2026-11-16";
const KEY = "dv-consent";
export const CONSENT_EVENT = "dv-consent-change";
export const OPEN_SETTINGS_EVENT = "dv-open-cookie-settings";

export interface ConsentChoice {
  analytics: boolean;
  marketing: boolean;
  version: string;
  timestamp: string;
}

export function readConsent(): ConsentChoice | null {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return null;
    const c = JSON.parse(raw) as ConsentChoice;
    return c.version === CONSENT_VERSION ? c : null;
  } catch {
    return null;
  }
}

export function saveConsent(analytics: boolean, marketing: boolean) {
  const c: ConsentChoice = {
    analytics,
    marketing,
    version: CONSENT_VERSION,
    timestamp: new Date().toISOString(),
  };
  try {
    localStorage.setItem(KEY, JSON.stringify(c));
  } catch {
    // Storage blocked: the choice still applies for this page view.
  }
  window.dispatchEvent(new CustomEvent(CONSENT_EVENT, { detail: c }));
  return c;
}

/** Google Consent Mode v2 values for a choice. */
export const consentModeFor = (
  c: Pick<ConsentChoice, "analytics" | "marketing">,
) => ({
  analytics_storage: c.analytics ? "granted" : "denied",
  ad_storage: c.marketing ? "granted" : "denied",
  ad_user_data: c.marketing ? "granted" : "denied",
  ad_personalization: c.marketing ? "granted" : "denied",
});

/**
 * Inline in <head>, before anything else: Consent Mode v2 defaults are all
 * "denied". GTM itself is only injected after the visitor opts in (see
 * ConsentManager), so rejecting means no tag requests at all.
 */
export const consentDefaultsScript = `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag("consent","default",{ad_storage:"denied",ad_user_data:"denied",ad_personalization:"denied",analytics_storage:"denied",functionality_storage:"granted",security_storage:"granted",wait_for_update:500});`;
