# E04 · Homepage

**Day:** 1 · **Depends on:** E03 · **Owner:** Developer + Copywriter

## Goal
In under 10 seconds, explain what we do, who we do it for, and why TroviqAI makes us different. The one primary action is to get a Free Growth Analysis.

## Sections (in this exact order)
1. **Hero**
   - [ ] H1: "Your startup's growth team, powered by AI"
   - [ ] Sub-line: "Senior strategists plus TroviqAI's six AI agents. Live in 14 days, published prices, month-to-month."
   - [ ] Inline form: website URL field plus a **"Get my free growth analysis"** button. The URL is passed to `/free-growth-analysis/?url=` (E05).
   - [ ] Micro-copy: "Free. Report in 48 hours. No sales call required."
   - [ ] Visual: a styled mock of a TroviqAI company profile card (industry, ICP, confidence score), labelled "Sample"
2. **Trust strip:** [ ] client and accelerator logos with ratings. Hidden until real logos exist; until then show "Built on TroviqAI by Yogam Venture" (wording to be confirmed).
3. **Problem block:** [ ] three cards: "No marketing hire yet", "Ad spend with no pipeline", "Invisible in Google and AI answers"
4. **How it works:** [ ] 4 steps, each with its TroviqAI agent:
   - Analyse (Scout)
   - Approve the strategy (Human Approval)
   - Create and reach (Quill, Reach)
   - Measure (Pulse)
5. **Services grid:** [ ] 7 cards from `content/services.ts`, each with an outcome line and a link
6. **TroviqAI spotlight:**
   - [ ] Three modules (Research & Strategize, Create & Engage, Measure & Improve)
   - [ ] The line "Nothing sends without your approval"
   - [ ] CTA "See TroviqAI in action" linking to `/troviqai/`
7. **Results in numbers:** [ ] 4 stat blocks (number, label, date). Show only verified numbers; until then show commitment stats such as "14 days to launch", "30-day rolling contracts", "6 AI agents", "1 senior strategist per account".
8. **Featured case studies:** [ ] 3 cards (baseline → result, date), drawn from E10. Use "Sample" labels until real ones exist.
9. **Solutions by stage:** [ ] 3 tiles (Pre-seed, Seed, Series A), each with its main need and recommended package
10. **Pricing teaser:** [ ] "Plans from ₹X / month · no lock-in" linking to `/pricing/`
11. **Testimonials:** [ ] 2–3 named quotes (name, role, company). The section is hidden if there are none.
12. **Latest insights:** [ ] 3 newest dated articles from E12
13. **Final CTA band:** [ ] `<CTABand>`

## Rules
- Only one accent button per screen
- Show no number without a source or date
- Hero section under 200KB; no carousel

## Done when
- Every section renders from `content/` data
- At 360px the hero CTA is visible without scrolling
- Lighthouse mobile performance is 90 or above
