# E07 · Services (1 template → 7 pages)

**Day:** 2 · **Depends on:** E03 · **Owner:** Developer + Copywriter

## Goal
Prove depth in each discipline with one reusable template, filled from `content/services.ts`. Primary CTA: **Book a strategy call**.

## The 7 services

| Slug | Service | Startup outcome | TroviqAI agents |
|---|---|---|---|
| `go-to-market-strategy` | GTM strategy | ICP, messaging and channel plan | Scout, Compass |
| `seo-and-ai-search` | SEO and AI search (AEO/GEO) | Organic demand and citations in AI answers | Scout, Quill, Pulse |
| `content-marketing` | Content marketing | Founder-led thought leadership | Quill |
| `performance-marketing` | Performance ads (Google, Meta, LinkedIn) | Paid leads at a target CAC | Quill (ad copy variants), Pulse |
| `email-and-lifecycle` | Email and lifecycle | Activation, nurture, retention | Reach, Quill, Pulse |
| `conversion-optimisation` | Conversion (CRO) | More signups from existing traffic | Scout, Pulse |
| `launch-and-pr` | Launch and PR | Product Hunt, funding and launch announcements | Hunt, Quill, Website Studio |

Paid ad buying and campaign management are **strategist-led**. Do not claim that TroviqAI runs ads.

## Template sections (`/services/[slug]/`)
1. [ ] **Hero:** outcome headline, a "who it's for" line, CTA "Book a strategy call", and a secondary link to the free analysis
2. [ ] **Who it's for / not for:** 3 bullets each
3. [ ] **Deliverables:** 6–8 concrete items (for example "Keyword cluster map", "8 articles a month")
4. [ ] **How TroviqAI helps:** agent chips with a one-line role each, linking to `/troviqai/`
5. [ ] **Process:** 4 steps with week markers (week 1 strategy, live by day 14)
6. [ ] **Pricing range:** "From ₹X / month", included in the Growth or Scale package, linking to `/pricing/`
7. [ ] **Case study:** 1 card from E10 matching the service, or hidden if there is none
8. [ ] **FAQ:** 4–5 service-specific questions (FAQPage schema)
9. [ ] **CTA band**

## Also build
- [ ] A `/services/` index page: intro plus the 7 cards
- [ ] Data type fields: `slug`, `title`, `metaTitle`, `metaDescription`, `outcome`, `forWho[]`, `notFor[]`, `deliverables[]`, `agents[]`, `process[]`, `priceFrom`, `faqs[]`, `relatedCaseStudy`

## Copy rules
Write founder to founder. Use short sentences and real numbers. Avoid "revolutionary" and "best in India".

## Done when
- All 7 pages are generated statically from data
- Each has a unique title (under 60 characters) and meta description (under 155 characters)
- No lorem ipsum anywhere; any missing content is marked `[PLACEHOLDER]`
