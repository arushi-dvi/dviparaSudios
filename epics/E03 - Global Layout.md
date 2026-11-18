# E03 · Global Layout: Header, Footer, Floating Elements

**Day:** 1 · **Depends on:** E02 · **Owner:** Developer

## Goal
Shared chrome on every page that keeps the **Free Growth Analysis** one click away and every page within two clicks of home.

## Announcement bar
- [ ] Single line, dismissible (the dismissal is remembered); text and link come from `content/site.ts`
- [ ] Default text: "TroviqAI is opening its waitlist. See the platform behind our work →" linking to `/troviqai/`

## Header
- [ ] Logo (left) links to `/`
- [ ] Mega-menu with 7 items, each link carrying a one-line description:
  - **Services:** the 7 services
  - **TroviqAI:** overview, the six agents, how human approval works, link to troviqai.com
  - **Solutions:** Pre-seed, Seed, Series A | SaaS, D2C, Fintech, Edtech
  - **Work:** case studies, testimonials
  - **Pricing**
  - **Resources:** blog, guides, how to choose an agency
  - **About:** our story, how we work, why us, contact
- [ ] Sticky on scroll, shrinking from 72px to 60px; theme toggle
- [ ] Right side: "Book a call" (link style) and **"Free growth analysis"** (accent button)
- [ ] Mobile: hamburger opens a full-screen drawer with accordion groups and the CTA pinned at the bottom
- [ ] Keyboard: menus open on Enter/Space, close on Esc, and focus is trapped in the drawer

## Breadcrumbs
- [ ] On every page below level 1, generated from the route, with BreadcrumbList schema (see E14)

## Footer
- [ ] Columns:
  - Services
  - Solutions
  - Resources
  - Company (About, How we work, Why us, Careers — "We're hiring" placeholder, Contact)
  - Legal (Privacy, Cookies, Terms)
- [ ] Newsletter sign-up: email field only, plus an unticked consent checkbox (uses the E05 form handler)
- [ ] "Powered by TroviqAI" mark linking to troviqai.com
- [ ] Social links, email, office address, company registration and GSTIN placeholders
- [ ] © year, auto-calculated

## Floating elements
- [ ] WhatsApp button (bottom right) opening `wa.me/<number>` with a prefilled message; fires the `whatsapp_click` event
- [ ] Mobile only: sticky bottom bar with "Free growth analysis" after 30% scroll, hidden on the analysis page itself

## Shared section
- [ ] `<CTABand>`: H2 "Find out where your growth is leaking", sub-line, URL field and CTA. Reused at the bottom of every page.

## Done when
- Header, footer and floating elements appear on every route
- Works at 360px width with no horizontal scroll
- Fully usable by keyboard
