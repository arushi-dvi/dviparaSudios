# Dvipara Studios Website: Epic Index

Source of truth: *Website Framework v1.1* (3 Nov 2026) + troviqai.com (read 12 Nov 2026).
Rule: we build only what is in these epics. Anything else goes to the **Phase 2 backlog** below.

## What we are building

Dvipara Studios is the AI-native growth team for startups. Senior strategists set the direction, and **TroviqAI** does the research, content, outreach and measurement work.

- **Audience:** pre-seed to Series A founders in India (B2B SaaS, D2C, Fintech, Edtech)
- **Primary conversion:** a **Free AI Growth Analysis**. The founder pastes their URL, TroviqAI's Scout agent analyses the site, and a strategist sends the report.
- **Promise:** live in 14 days, published price ranges, month-to-month contracts, reporting on pipeline rather than impressions

## TroviqAI facts to use (from troviqai.com)

- An agentic AI platform for B2B marketing by Yogam Venture. Its status is **waitlist** ("Join Waitlist").
- Six agents in three modules:
  - **Research & Strategize:** Scout (company intelligence), Compass (market intelligence), Hunt (lead intelligence)
  - **Create & Engage:** Website Studio, Quill (content), Reach (outreach)
  - **Measure & Improve:** Pulse (analytics), plus third-party integrations
- Principles: Verified Understanding, Human Approval ("nothing sends without your approval"), Explainable Results. Tagline: "Grounded, not guessed. Approved, not assumed."
- **Do not claim** what the site does not claim. That rules out ad budget pacing, anomaly alerts, SOC 2 and named integrations beyond Apollo and LinkedIn.

## Tech decisions (fixed for the 2–3 day build)

| Layer | Choice | Why |
|---|---|---|
| Framework | Next.js (App Router, latest stable) + TypeScript | Fast, SEO-friendly, as recommended in the framework |
| Styling | Tailwind CSS with CSS-variable design tokens | Lets us swap the colour theme in one file |
| Content | Typed data files in `/content` (TS/MDX), **no CMS in v1** | No CMS setup time; moving to Sanity is a Phase 2 task |
| Forms | Next.js route handler → email (Resend) + HubSpot Forms API (if an account is ready) | Leads stored and alerted on the same day |
| Booking | Calendly embed | No build needed |
| Hosting | Vercel | Preview URL for every push |
| Analytics | GA4 via GTM + Microsoft Clarity | As set out in the framework |

## Epics and schedule

| # | Epic | Day | Depends on |
|---|---|---|---|
| E01 | Project setup and foundation | 1 | — |
| E02 | Brand and design system (incl. colour decision) | 1 | E01 |
| E03 | Global layout: header, footer, floating elements | 1 | E02 |
| E04 | Homepage | 1 | E03 |
| E05 | Lead capture: Free Growth Analysis, contact, book a call | 2 | E03 |
| E06 | TroviqAI platform page | 2 | E03 |
| E07 | Services (1 template, 7 pages) | 2 | E03 |
| E08 | Solutions by stage and industry (1 template, 7 pages) | 2 | E07 |
| E09 | Pricing | 2 | E03 |
| E10 | Work: case studies and testimonials | 2 | E03 |
| E11 | About, How we work and Why us | 3 | E03 |
| E12 | Resources: blog, guides and newsletter | 3 | E03 |
| E13 | Legal and consent (DPDP) | 3 | E05 |
| E14 | SEO and AI search readiness | 3 | all pages |
| E15 | Analytics and event tracking | 3 | E05 |
| E16 | QA, performance, accessibility and launch | 3 | all |

**Day 1:** foundation and homepage. **Day 2:** conversion and core pages. **Day 3:** supporting pages, SEO, tracking and launch.

## Content we need from the team (the real bottleneck)

- [ ] Logo (SVG) and domain name
- [ ] Colour choice (E02, morning of Day 1)
- [ ] Price points in ₹ for 3 packages (Launch Sprint / Growth Retainer / Scale Retainer)
- [ ] Case studies clients have approved, with dated numbers (otherwise we use clearly labelled sample templates)
- [ ] Client and partner logos we may show
- [ ] Team names, roles, photos, LinkedIn links and founder/operator history
- [ ] Contact email, WhatsApp number, Calendly link, office address, company registration / GSTIN
- [ ] Relationship wording: is Dvipara Studios also a Yogam Venture company?

**Placeholder rule:** never invent numbers, logos or quotes. Use visible `[PLACEHOLDER]` blocks or "Sample" labels until real content arrives.

## Phase 2 backlog (not in this build)

- Headless CMS (Sanity)
- HubSpot lead scoring and nurture automation
- TroviqAI API-driven automated audit
- AI chat assistant
- Community, events and demo rooms
- Startup spotlight and founder stories
- Startup perks, client directory and programmes
- Newsletter archive
- Startup growth report (gated)
- Interactive pricing estimator v2
- UAE, UK and US regional pages
- Client portal
