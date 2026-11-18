# E15 · Analytics and Event Tracking

**Day:** 3 · **Depends on:** E05, E13 · **Owner:** Developer

## Goal
Measure what matters: qualified pipeline, not just traffic. Every conversion point fires a named event, and all tracking respects consent.

## Setup
- [ ] Google Tag Manager container, loaded only according to Consent Mode (E13)
- [ ] GA4 property + web stream; Microsoft Clarity (heatmaps and recordings), both through GTM
- [ ] Google Search Console + Bing Webmaster Tools verified; sitemap submitted
- [ ] `lib/analytics.ts`: a `track(event, params)` helper that pushes to `dataLayer`

## Events (exact names)
| Event | Fires when | Key params |
|---|---|---|
| `audit_start` | URL typed in any analysis form | `location` |
| `audit_submit` | Analysis form submitted successfully | `stage` |
| `call_booked` | Calendly booking completed | `source_page` |
| `demo_request` | Demo / TroviqAI form submitted | — |
| `pricing_estimate` | Estimator result shown / emailed | `package` |
| `report_download` | Guide or template downloaded | `asset` |
| `newsletter_signup` | Newsletter submitted | `location` |
| `whatsapp_click` | WhatsApp button clicked | `page` |
| `cta_click` | Any primary CTA clicked | `location`, `label` |
| `scroll_75` | 75% scroll depth | `page` |

- [ ] Mark `audit_submit`, `call_booked` and `demo_request` as **key events (conversions)** in GA4
- [ ] Capture UTM parameters into the lead payload (E05), so leads in email/HubSpot show their source

## Reporting
- [ ] A Looker Studio dashboard covering sessions, conversion rate, analyses per week, top pages and the share of sessions that view TroviqAI
- [ ] Weekly check: leads, analyses, top pages. Monthly: full KPI review against the framework targets (2.5% conversion rate, 120 analyses a month, 40 SQLs by month 12).

## Done when
- All 10 events show in GA4 DebugView on the preview URL (with consent accepted)
- No events fire with consent rejected
- UTMs arrive in the lead email
