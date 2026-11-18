import type { TeamMember } from "./types";

// E11: the people behind the AI. Add real people only, with their approval.
// Photos go in public/team/ (square, at least 400px, WebP). While this list is
// empty, /about/ shows a placeholder instead of invented profiles.
export const team: TeamMember[] = [];

// Open roles for the careers teaser. Empty = "we're always happy to hear from" note.
export const openRoles: { title: string; type: string }[] = [];

export const values = [
  {
    name: "Grounded, not guessed",
    line: "Every plan starts from research on your company, market and buyers, with sources you can check.",
  },
  {
    name: "Approved, not assumed",
    line: "AI drafts, people decide. Nothing goes out under your name until a strategist has approved it.",
  },
  {
    name: "Numbers over adjectives",
    line: "We report on leads, pipeline and cost, with dates. If something didn't work, we say so.",
  },
  {
    name: "Month-to-month trust",
    line: "30-day rolling contracts. We'd rather earn the next month than lock you in.",
  },
];
