# E14 · SEO and AI Search Readiness

**Day:** 3 · **Depends on:** all page epics · **Owner:** Developer + SEO

## Goal
Every page is indexable, fast and understandable by both Google and AI answer engines (ChatGPT, Gemini, Perplexity). Target: top 10 for 25 priority keywords, and cited in AI answers for 10 queries.

## On-page (one helper, `lib/seo.ts`, using the Next.js `generateMetadata`)
- [ ] One H1 per page that includes the primary keyword
- [ ] Title under 60 characters and meta description under 155, both unique on every page (taken from the content data)
- [ ] Canonical URL on every page; lowercase, hyphenated URLs with a trailing slash and no dates
- [ ] Open Graph and Twitter cards; a default OG image plus per-page OG images generated with `next/og`
- [ ] Images: WebP or AVIF through `next/image`, descriptive file names, alt text on every image
- [ ] Internal linking: every article links to its pillar, a service and the analysis page; every service links to its solutions and case studies

## Structured data (JSON-LD)
- [ ] `Organization` + `WebSite` (site-wide)
- [ ] `Service` on each service page
- [ ] `FAQPage` wherever there is an FAQ accordion
- [ ] `Article` on blog posts (author, datePublished, dateModified)
- [ ] `BreadcrumbList` on every page below level 1
- [ ] `SoftwareApplication` on `/troviqai/`
- [ ] `Review` only on real, approved testimonials
- [ ] Validate in Google's Rich Results Test

## Technical
- [ ] `app/sitemap.ts` (all routes plus blog posts with `lastModified`) and `app/robots.ts`
- [ ] **`/llms.txt`**: a plain-text summary of who we are, our services, pricing model, TroviqAI agents and key URLs
- [ ] Every important piece of content is in server-rendered HTML (nothing that only appears through client-side JS)
- [ ] A custom 404 page with search-style links (home, services, analysis)
- [ ] `hreflang` placeholder note for Phase 2 regions

## Keyword map
- [ ] Assign each page 1 primary keyword and 2–3 secondary keywords in its content data. Starter clusters:
  - startup marketing agency India
  - SEO for startups
  - AI search optimisation / AEO
  - performance marketing for startups
  - growth marketing for SaaS
  - Product Hunt launch

## Done when
- Lighthouse SEO score is 100 on all templates
- Schema validates
- The sitemap is reachable at `/sitemap.xml`
- `/llms.txt` is live
