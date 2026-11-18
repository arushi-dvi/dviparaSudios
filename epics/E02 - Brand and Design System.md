# E02 · Brand and Design System

**Day:** 1 · **Depends on:** E01 · **Owner:** Designer + Developer

## Goal
The site should look like a modern product company, not a traditional agency. All colours, type and spacing live as tokens, so the theme can change in one file.

## Colour decision (make it on the morning of Day 1, in 30 minutes or less)
Each option has one brand primary, one CTA accent and neutral greys, and supports light and dark mode. CTA buttons use the accent with dark text, which meets 4.5:1 contrast.

| Option | Primary | Accent (CTA) | Light bg / text | Dark bg / text | Feel |
|---|---|---|---|---|---|
| **A. Indigo + Lime** (recommended) | `#3730A3` | `#C5F135` | `#FAFAF8` / `#0E0E14` | `#0B0B12` / `#EDEDF2` | AI-native, product-like, stands out from blue agency sites |
| B. Deep Teal + Coral | `#0F4C4A` | `#FF7A59` | `#F8FAF9` / `#0F1A1A` | `#0A1414` / `#E8F0EF` | Calm, trustworthy, warm CTA |
| C. Ink + Saffron | `#16161D` | `#F5A524` | `#FBFAF7` / `#16161D` | `#0F0F14` / `#F2F0EA` | Premium and editorial, with an Indian nod that suits the Sanskrit name "Dvipara" |

- [ ] Check the TroviqAI logo and site colours, and pick the option that sits best beside them as a sibling brand
- [x] Record the decision here: **Chosen: B. Deep Teal + Coral** (13 Nov 2026). Tokens live in `site/app/globals.css`.

## Tokens (`app/globals.css`, mapped into the Tailwind theme)
- [ ] Colour: `--bg`, `--surface`, `--surface-2`, `--text`, `--text-muted`, `--border`, `--primary`, `--primary-contrast`, `--accent`, `--accent-contrast`, `--success`, `--danger`
- [ ] Dark mode follows `prefers-color-scheme`, with a header toggle saved in localStorage
- [ ] Type: **Manrope** (via `next/font`), weights 400 and 700 only. Body 17px, line-height 1.6. Scale 14 / 17 / 20 / 24 / 32 / 44 / 60.
- [ ] Spacing on a 4px base; section padding 96px desktop, 64px mobile; container 1200px max with a 16px mobile gutter
- [ ] Radius 12px for cards and 999px for pills; one soft shadow token
- [ ] Icons: **Lucide** only, 1.75 stroke
- [ ] Motion: 150–250ms fades and slides only, disabled under `prefers-reduced-motion`

## Component library (`components/ui` + `components/sections`)
- [ ] Button: primary (accent), secondary (outline), link
- [ ] Input, select, checkbox, all with visible labels and error states
- [ ] Badge / eyebrow label (uppercase, small, tracked); this echoes TroviqAI's "R.01 / C.02" labels
- [ ] Card types: service card, case study card, testimonial card, team card, article card, agent card
- [ ] Stat block (number + label + date or source)
- [ ] Logo strip
- [ ] Pricing table and comparison table
- [ ] FAQ accordion (keyboard accessible)
- [ ] CTA band, timeline / steps, breadcrumb, section header (eyebrow + H2 + sub)
- [ ] `/styleguide` dev-only page that shows every component in light and dark mode

## Rules
- One primary CTA per screen; secondary actions are styled as links
- No stock photos; use real team photos and TroviqAI UI screenshots. Until those exist, use abstract token-coloured shapes.
- No auto-rotating carousels

## Done when
- `/styleguide` shows every component in both themes
- Contrast checks pass at WCAG AA
- Changing `--primary` and `--accent` re-themes the whole site
