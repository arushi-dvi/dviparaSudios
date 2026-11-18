# E05 · Lead Capture: Free Growth Analysis, Contact, Book a Call

**Day:** 2 · **Depends on:** E03 · **Owner:** Developer

## Goal
Every conversion on the site reaches the team within 5 minutes with the information needed to qualify it. The Free Growth Analysis is the main lead magnet.

## Shared form system
- [ ] One `<LeadForm>` component, configured by type: `analysis`, `contact`, `newsletter`, `demo`
- [ ] A Next.js route handler at `/api/lead` that:
  1. validates input (zod)
  2. checks the spam protection (Cloudflare Turnstile plus a honeypot)
  3. sends an alert email to the team via Resend
  4. sends a confirmation email to the visitor
  5. pushes to the HubSpot Forms API if configured
  6. stores a consent record (timestamp, form, notice version)
- [ ] First-touch forms have **3 fields or fewer**
- [ ] Consent: **separate, unticked** checkboxes for (a) marketing messages and (b) use of the website data in the TroviqAI analysis. Link to `/privacy/`.
- [ ] Inline error states, a disabled button with a spinner while submitting, then redirect to `/thank-you/?type=`
- [ ] Simple lead score in the alert email subject (the full scoring system is Phase 2):
  - +20 funded (seed or later)
  - +20 budget above ₹1.5L
  - −10 personal email domain
  - Subject example: `[Score 40] New analysis: acme.com`

## Page: `/free-growth-analysis/`
- [ ] H1: "Free AI growth analysis for your startup"
- [ ] Form: website URL (pre-filled from `?url=`), work email, stage (Pre-seed / Seed / Series A / Other)
- [ ] "What you get" list:
  - company and ICP read-out (Scout)
  - SEO and AI-search (AEO) readiness
  - top 3 channel opportunities
  - a 30-day action list
- [ ] Sample report preview image, labelled "Sample"
- [ ] Turnaround: "Within 48 hours, reviewed by a strategist"
- [ ] Mini FAQ (is it really free, what data you use, who sees it)
- [ ] v1 fulfilment is **manual**: the strategist runs Scout in TroviqAI and emails the report. API automation is Phase 2.

## Page: `/contact/`
- [ ] Form fields: name, work email, company, stage, monthly budget band (below ₹50K / ₹50K–1.5L / ₹1.5L–5L / above ₹5L), message
- [ ] Beside the form: WhatsApp, email, office address, and a Calendly link

## Page: `/book-a-call/`
- [ ] Calendly inline embed for a 30-minute strategy call, with a short agenda ("what we'll cover")
- [ ] Fires `call_booked` on the Calendly event message

## Page: `/thank-you/`
- [ ] Message per type, the next steps, a Calendly link and 3 related articles

## Done when
- Each form, submitted on the preview URL, delivers an alert email and a visitor email within 1 minute
- Spam protection blocks an empty bot submission
- Consent is stored with a timestamp
