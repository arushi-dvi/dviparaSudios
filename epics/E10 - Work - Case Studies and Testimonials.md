# E10 · Work: Case Studies and Testimonials

**Day:** 2 · **Depends on:** E03 · **Owner:** Developer + Copywriter

## Goal
Provide proof that a buyer can verify. Every case study shows a baseline, an outcome and a date. Primary CTA: **Get similar results**, which goes to the free analysis.

## Hard rule
Publish no client name or number without the client's **written approval**. Until approvals exist, show 2 entries labelled **"Sample: illustrative structure"**, or show the "Our first case studies are being published" state.

## `/work/` hub
- [ ] Intro: "Results, with dates."
- [ ] Filters (client-side) for service, stage and industry
- [ ] Case study cards showing: client or sector, the headline metric (baseline → result), period, service tags and date
- [ ] **Testimonials** section on the same page: quote, name, role, company and photo
- [ ] Empty state when there are no results

## `/work/[slug]/` detail template
1. [ ] **Header:** client, sector, stage, date, headline metric
2. [ ] **At a glance:** 3 stat blocks (baseline → result, with the period)
3. [ ] **Challenge**
4. [ ] **What we did:** strategy plus actions
5. [ ] **How TroviqAI was used:** agent chips with a specific role
6. [ ] **Results:** a simple bar or line chart, labelled with dates
7. [ ] **What didn't work:** an honest lesson (editorial rule 7.7)
8. [ ] **Client quote**
9. [ ] **Related services** and the CTA band

## Data model (`content/caseStudies.ts`)
`slug`, `client`, `isSample`, `sector`, `stage`, `services[]`, `agents[]`, `date`, `period`, `headlineMetric`, `stats[]`, `challenge`, `approach`, `troviqaiRole`, `results`, `chartData`, `lesson`, `quote`, `approvalOnFile` (bool; the build warns if this is false and `isSample` is false)

## Done when
- The hub filters work with no reload
- The detail page renders from data
- Sample entries are visibly labelled
- Review schema is added only to real testimonials
