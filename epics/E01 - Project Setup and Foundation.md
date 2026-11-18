# E01 · Project Setup and Foundation

**Day:** 1 (first 2 hours) · **Depends on:** — · **Owner:** Developer

## Goal
Set up a running Next.js project that deploys to Vercel, with the folder structure and content model every other epic plugs into.

## Scope
**In:** repo, framework, styling, linting, folder structure, typed content model, deploy pipeline.
**Out:** CMS, authentication, tests beyond lint and build.

## Build checklist
- [ ] Create a Next.js app (App Router, TypeScript, Tailwind CSS, ESLint) in `/site` of this repo
- [ ] Add Prettier; scripts `dev`, `build`, `lint`
- [ ] Folder structure:
  - `app/` routes
  - `components/ui/` primitives (button, card, input, badge, accordion)
  - `components/sections/` page sections (hero, CTA band, FAQ, and so on)
  - `content/` typed data: `services.ts`, `solutions.ts`, `caseStudies.ts`, `pricing.ts`, `team.ts`, `faqs.ts`, `site.ts`
  - `content/blog/` MDX articles
  - `lib/` helpers (seo, analytics, forms)
  - `public/` images (WebP) and logo
- [ ] `content/site.ts` holds global facts in one place: brand name, tagline, email, WhatsApp, Calendly URL, address, GSTIN, social links, TroviqAI URL (https://troviqai.com)
- [ ] Define TypeScript types for Service, Solution, CaseStudy, PricingPlan, TeamMember, FAQ, Article
- [ ] Route skeleton with empty pages for every v1 URL:
  - `/`
  - `/troviqai/`
  - `/services/[slug]/`
  - `/solutions/[slug]/`
  - `/work/`
  - `/work/[slug]/`
  - `/pricing/`
  - `/about/`
  - `/how-we-work/`
  - `/why-us/`
  - `/blog/`
  - `/blog/[slug]/`
  - `/free-growth-analysis/`
  - `/contact/`
  - `/book-a-call/`
  - `/privacy/`
  - `/cookies/`
  - `/terms/`
  - `/thank-you/`
- [ ] Use static generation (`generateStaticParams`) for all dynamic routes
- [ ] Connect the repo to Vercel; get a preview URL working
- [ ] `.env.example` lists `RESEND_API_KEY`, `LEAD_ALERT_EMAIL`, `HUBSPOT_PORTAL_ID`, `HUBSPOT_FORM_ID`, `NEXT_PUBLIC_GTM_ID`, `NEXT_PUBLIC_CLARITY_ID`, `NEXT_PUBLIC_SITE_URL`

## Done when
- `npm run build` passes with no errors
- Every v1 route loads a page on the Vercel preview URL
- Changing a value in `content/site.ts` updates it site-wide
