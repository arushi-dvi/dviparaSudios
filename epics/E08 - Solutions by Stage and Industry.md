# E08 · Solutions by Stage and Industry (1 template → 7 pages)

**Day:** 2 · **Depends on:** E07 · **Owner:** Developer + Copywriter

## Goal
Give each founder an entry point that speaks to their stage or sector and recommends one package. Primary CTA: **Get my stage plan**, which goes to the free analysis with the stage pre-selected.

## Stage pages
| Slug | Team | Main need | Package | 90-day focus |
|---|---|---|---|---|
| `pre-seed` | 2–5, no marketer | Positioning, landing page, waitlist | **Launch Sprint** | Do things that don't scale: founder outreach, community seeding, customer interviews, one landing page (Website Studio) |
| `seed` | 5–25, founder runs marketing | First repeatable channel, leads | **Growth Retainer** | Pick 1–2 channels, then SEO/AEO and outbound with Hunt and Reach |
| `series-a` | 25–80, 1–2 marketers | Scale channels, pipeline reporting | **Scale Retainer** | Embedded team, multi-channel, Pulse pipeline reporting |

## Industry pages
`saas`, `d2c`, `fintech`, `edtech`. Each covers: sector pains, the channels that work, compliance notes (fintech: advertising rules), the recommended services, and a case study if one exists.

## Template sections (`/solutions/[slug]/`)
1. [ ] **Hero:** "Marketing for [stage/sector] startups", one line on the pain, CTA
2. [ ] **Your pains:** 3 cards
3. [ ] **Recommended package:** a card from `content/pricing.ts` with a link to pricing
4. [ ] **90-day plan:** a timeline split into month 1, month 2 and month 3
5. [ ] **Services we'd use:** service cards (E07)
6. [ ] **Relevant case study:** hidden if there is none
7. [ ] **Fit check:** "You're in the right place if…": 3–4 statements
8. [ ] **CTA band** with the stage pre-filled

## Also build
- [ ] A `/solutions/` index with two groups: By stage and By industry

## Done when
- 7 pages are generated from `content/solutions.ts`
- The CTA passes `?stage=` to the analysis form, which pre-selects it
- Each page links to at least 2 service pages
