# E12 · Resources: Blog, Guides and Newsletter

**Day:** 3 · **Depends on:** E03 · **Owner:** Developer + Copywriter

## Goal
Teach first, sell second. Set up a dated, fast and citable content engine that earns search and AI-answer traffic and feeds the newsletter.

## `/blog/` hub
- [ ] Featured article plus a grid of article cards (title, excerpt, author, date, category, reading time)
- [ ] Category filter matching the topic clusters:
  - Startup marketing
  - SEO & AI search
  - Performance
  - AI in marketing
  - Launch & fundraising
- [ ] Newsletter sign-up block: "The weekly growth note: one tactic, one teardown, one AI-search insight"

## `/blog/[slug]/` article template (MDX in `content/blog/`)
- [ ] Frontmatter: `title`, `description`, `author`, `published`, `updated`, `category`, `pillar`, `relatedService`, `cover`
- [ ] H1, author byline with credentials, and "Published / Updated on" dates
- [ ] A **40–60 word direct-answer paragraph** at the top, in a highlighted box (for AI citations)
- [ ] Auto table of contents for H2s, readable 70-character line width, code and table styles
- [ ] End of article: links to the pillar, one related service and the free analysis CTA, plus 3 related articles
- [ ] Article schema (E14)

## Launch content (minimum 3 articles, so the site isn't empty)
- [ ] **"How to choose a marketing agency as a startup founder"** (the "how to choose" guide), placed under Guides
- [ ] **"First customers playbook: do things that don't scale"**, for pre-seed founders
- [ ] **"How to get your startup cited by ChatGPT and Gemini"**, the AEO pillar
- Optional: adapt a TroviqAI blog post with credit (e.g. "The Rise of Invisible Buyer Journeys")

## Editorial rules (enforced in review)
- Every piece has a named author, a date and an "updated on" line
- Every result claim states the client, period and metric
- No AI draft is published unedited; a human reviews the angle and the facts
- No client numbers without written approval

## Done when
- The 3 articles are live with correct dates and schema
- The hub filters by category
- Newsletter sign-up submits through the E05 handler
