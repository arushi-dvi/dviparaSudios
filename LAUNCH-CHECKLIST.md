# Dvipara Studios: launch checklist (E16)

The site is built and passes QA locally (16 Nov 2026). These steps need the team's accounts or decisions.

## 1. Content still marked `[PLACEHOLDER]` or `TODO`

| Where | What's needed |
|---|---|
| `site/content/site.ts` | Calendly link, LLPIN, GSTIN, LinkedIn/Instagram URLs. (Done 17 Nov: email, phone/WhatsApp, LLP name, office address, domain) |
| Logo | Pradeepa to pick from `Dvipara-Logo-Options.pdf`; option A is on the site as a draft |
| `site/content/pricing.ts` | ₹ price for each plan, estimator ranges, add-on prices |
| `site/content/services.ts` | "From ₹X / month" for each service |
| `site/app/pricing/page.tsx` | In-house salary ranges for 4 roles, with source and date |
| `site/content/team.ts` | Team photos, names, roles, one-line history, LinkedIn |
| `site/content/blog/*.mdx` | Named author and credentials for each article (`author`, `authorRole`) |
| `site/app/about/page.tsx`, `site/app/page.tsx` | Approved wording for the Dvipara Studios / TroviqAI / Yogam Venture relationship |
| `site/content/legal/*.mdx` | Grievance officer name and email, legal entity, retention periods, court city, contact emails; **counsel sign-off**, then remove the "draft" marker in `components/legal/LegalPage.tsx` |
| `site/content/proof.ts` | First real case study (with written approval) to replace the two labelled samples |
| TroviqAI | Written confirmation of TroviqAI claims; confirm "client data not used to train shared models" before publishing it |
| Copy to confirm | "Prices exclude GST", billing terms, fintech/D2C/edtech compliance notes |

## 2. Accounts and environment variables (Vercel → Settings → Environment Variables)

| Variable | From |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Production domain, e.g. `https://dviparastudios.com` |
| `RESEND_API_KEY`, `LEAD_FROM_EMAIL`, `LEAD_ALERT_EMAIL` | Resend, with the sending domain verified (SPF/DKIM) |
| `HUBSPOT_PORTAL_ID`, `HUBSPOT_FORM_ID` | HubSpot form with email, firstname, company, website, message fields |
| `TURNSTILE_SECRET_KEY`, `NEXT_PUBLIC_TURNSTILE_SITE_KEY` | Cloudflare Turnstile (add the domain) |
| `NEXT_PUBLIC_GTM_ID` | Google Tag Manager container |

Inside GTM: add the GA4 tag and the Microsoft Clarity tag, set both to require `analytics_storage` consent, and add Custom Event triggers for the 10 E15 events. In GA4, mark `audit_submit`, `call_booked` and `demo_request` as key events.

## 3. Launch steps

1. Import the project into Vercel (root directory: `site`), set the variables above, deploy a preview.
2. On the preview: submit every form and confirm the alert and visitor emails arrive; reject cookies and confirm no Google/Clarity requests in DevTools → Network; accept and check GA4 DebugView.
3. Run Lighthouse (mobile) on Home, a service page, TroviqAI, Pricing, an article and the analysis page. Target: Performance ≥ 90, others ≥ 95/100.
4. Connect the production domain, enforce HTTPS, redirect `www` ↔ apex.
5. Verify Google Search Console and Bing Webmaster Tools; submit `/sitemap.xml`.
6. Set up Google Business Profile and Clutch.
7. Announce: founder LinkedIn posts, link from troviqai.com (if approved), team network.

## 4. Known limits in v1

- Consent records on Vercel go to the server log and the alert email; a database store is Phase 2.
- `report_download` has no trigger until a downloadable guide exists.
- The CSP allows inline scripts (`'unsafe-inline'`) so pages stay statically generated.
