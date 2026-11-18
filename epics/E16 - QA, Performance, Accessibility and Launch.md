# E16 · QA, Performance, Accessibility and Launch

**Day:** 3 (final 3–4 hours) · **Depends on:** all · **Owner:** Whole team

## Goal
Pass the pre-launch gate and put the site live on the production domain.

## Performance (Core Web Vitals on mobile)
- [ ] LCP under 2.5s, INP under 200ms, CLS under 0.1 on Home, Service, TroviqAI, Pricing, Blog article and Analysis
- [ ] Page weight under 1.5MB; hero under 200KB; fonts self-hosted through `next/font`; no unused JS libraries
- [ ] Lighthouse mobile: Performance 90 or above, Accessibility 95 or above, Best Practices 95 or above, SEO 100

## Accessibility (WCAG 2.2 AA)
- [ ] Keyboard-only run through the header menu, forms, FAQ, estimator, cookie banner and mobile drawer
- [ ] Visible focus rings; skip-to-content link; labels on every input; error messages announced
- [ ] Contrast 4.5:1 in **both** light and dark themes
- [ ] axe DevTools shows zero critical issues on every template

## Cross-device QA
- [ ] Widths 360, 768, 1024 and 1440; Chrome, Safari (iOS), Firefox and Edge
- [ ] No horizontal scroll; tap targets 44px or larger; sticky elements don't cover content

## Content QA
- [ ] Search the code for `[PLACEHOLDER]`, `lorem` and `TODO`. Every hit is either resolved or deliberately hidden.
- [ ] Every number has a date or source; sample case studies are labelled; TroviqAI claims match troviqai.com
- [ ] Every link checked (no 404s); forms tested end to end from production

## Launch steps
1. [ ] Connect the production domain in Vercel; HTTPS on; redirect `www` to the apex (or the reverse)
2. [ ] Set production environment variables; switch the email sender to the verified domain (SPF/DKIM)
3. [ ] Submit the sitemap in Search Console and Bing
4. [ ] Smoke test: the analysis form, contact form, Calendly, WhatsApp, the cookie reject path, and GA4 real-time
5. [ ] Set up Google Business Profile and a Clutch profile (needed for the trust strip later)
6. [ ] Announce: LinkedIn post from the founders, a link from troviqai.com (if approved), and a note to the team's network

## Pre-launch checklist (final gate, from the framework appendix)
- [ ] All pages approved against these epics
- [ ] TroviqAI claims confirmed in writing
- [ ] Case study figures verified and dated, or labelled as samples
- [ ] Forms tested end to end
- [ ] Consent, privacy and cookie flows tested
- [ ] GA4 events firing; Search Console and Bing verified
- [ ] Core Web Vitals passing on mobile
- [ ] WCAG 2.2 AA check done
- [ ] Sitemap submitted

## Done when
The production URL is live, every checklist item is ticked, and the first real lead has been received end to end.
