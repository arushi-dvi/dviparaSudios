# E09 · Pricing (`/pricing/`)

**Day:** 2 · **Depends on:** E03 · **Owner:** Developer + Agency lead (prices)

## Goal
Remove price uncertainty. Only 7 of 13 agencies publish prices, so publishing ours is a trust signal in itself. Primary CTA: **Start with a plan**, which goes to book a call.

## Sections
1. [ ] **Hero:** H1 "Simple pricing. Month-to-month. No lock-in." with the sub-line "Every retainer runs on a 30-day rolling contract."
2. [ ] **3 package cards** from `content/pricing.ts`:

| Package | For | Price (₹ / month) | Core inclusions |
|---|---|---|---|
| **Launch Sprint** | Pre-seed | [PLACEHOLDER] (one-off, 4–6 weeks) | Positioning, ICP (Scout), 1 landing page (Website Studio), founder outreach plan, community seeding, 5 customer interviews |
| **Growth Retainer** (highlighted) | Seed | From [PLACEHOLDER] | GTM plan, 1–2 channels, SEO/AEO, 4–8 content pieces, outbound with Hunt and Reach, monthly Pulse report |
| **Scale Retainer** | Series A | From [PLACEHOLDER] | Embedded senior team, multi-channel, paid media management, CRO, weekly reporting tied to pipeline |

   Each card has: who it's for, inclusions (tick list), "Not included", and a CTA
3. [ ] **Add-ons:** a list with "from" prices (Product Hunt launch, PR push, extra content pack, ad creative pack)
4. [ ] **Simple estimator (v1):**
   - Inputs: stage, services (checkboxes), and paid ad spend handled (yes/no)
   - Output: the suggested package and a price range. Pure client-side logic over `pricing.ts`.
   - An optional "Email me this estimate" field fires `pricing_estimate` through the E05 form
5. [ ] **Cost comparison:** agency vs hiring a 4-person in-house team (salary ranges labelled as estimates, with the source cited)
6. [ ] **Pricing FAQ** (FAQPage schema):
   - Why month-to-month?
   - What's not included?
   - Is ad spend included? (No)
   - Can we switch plans?
   - GST?
   - How does billing work?
7. [ ] **CTA band**

## Done when
- All prices come from one data file
- The estimator gives a sensible output for all stage × service combinations
- "No lock-in / 30-day rolling" is visible above the fold
