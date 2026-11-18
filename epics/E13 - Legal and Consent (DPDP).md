# E13 · Legal and Consent (DPDP)

**Day:** 3 · **Depends on:** E05 · **Owner:** Developer + Agency lead (counsel sign-off)

## Goal
Build to India's DPDP Rules 2025 standard from launch (the substantive obligations apply from 14 May 2027), so no rework is needed later. *Not legal advice: counsel must review the text.*

## Cookie consent
- [ ] Banner with three equal-weight buttons: **Accept all / Reject all / Manage**
- [ ] Manage panel: Necessary (always on), Analytics, Marketing
- [ ] **No GA4, Clarity or marketing tags load before consent.** GTM uses Consent Mode v2 with defaults set to `denied`.
- [ ] The choice is saved; a "Cookie settings" footer link reopens the panel

## Form consent (with E05)
- [ ] Separate, unticked checkboxes: marketing communications, and data use in the TroviqAI analysis
- [ ] Consent log per submission: timestamp, form ID, notice version, choices. Sent with the lead to email/HubSpot.

## Pages (plain language, with an "Last updated" date and version)
- [ ] **`/privacy/`:**
  - what we collect, why, and how long we keep it
  - who processes it (Vercel, Resend, HubSpot, Calendly, Google, Microsoft Clarity, TroviqAI)
  - your rights: access, correction, erasure, withdrawing consent
  - **grievance officer**: name and email [PLACEHOLDER]
  - a 90-day resolution commitment
- [ ] **`/cookies/`:** cookie table (name, purpose, duration, category)
- [ ] **`/terms/`:** website terms of use
- [ ] **Data request:** a form on the privacy page (type: access / correct / erase; email; details), routed via `/api/lead` with type `data-request`
- [ ] Accessibility statement (a short section in Terms, or its own page)

## Security basics
- [ ] HTTPS only, plus security headers in `next.config` (CSP, HSTS, X-Frame-Options, Referrer-Policy, Permissions-Policy)
- [ ] Turnstile on all forms (E05)

## Done when
- Rejecting cookies results in zero analytics requests (checked in the DevTools network tab)
- All 3 legal pages are live and linked in the footer
- A data request reaches the team inbox
