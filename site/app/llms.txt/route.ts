import { site } from "@/content/site";
import { services } from "@/content/services";
import { solutions } from "@/content/solutions";
import { plans } from "@/content/pricing";
import { agents } from "@/content/troviqai";
import { articles } from "@/content/articles";

// E14: plain-text summary for AI assistants (llmstxt.org convention).
// Built from the same content files as the site, so it never drifts.
export function GET() {
  const u = (p: string) => `${site.url}${p}`;
  const body = `# ${site.name}

> ${site.description}

${site.name} works with pre-seed to Series A startups, mainly in B2B SaaS, D2C, fintech and edtech. Senior strategists set direction and approve every output; TroviqAI, an agentic AI platform by ${site.troviqai.owner} (${site.troviqai.url}), does research, drafting, outreach preparation and measurement. First campaigns go live within 14 days of kickoff. Retainers run on 30-day rolling contracts, and prices are published on the pricing page.

## Key pages

- [Free AI growth analysis](${u("/free-growth-analysis/")}): a free, strategist-reviewed report on a startup's website, ICP, SEO and AI-search readiness, delivered within 48 hours
- [Pricing](${u("/pricing/")}): ${plans.map((p) => `${p.name} (${p.forWho}, ${p.billing.toLowerCase()})`).join("; ")}
- [TroviqAI](${u("/troviqai/")}): the platform behind our work
- [How we work](${u("/how-we-work/")}): onboarding timeline, reporting cadence and commitments
- [Why us](${u("/why-us/")}): comparison with agencies, freelancers, in-house hires and AI tools
- [Book a call](${u("/book-a-call/")}): 30-minute strategy call
- [Contact](${u("/contact/")})

## Services

${services.map((s) => `- [${s.title}](${u(`/services/${s.slug}/`)}): ${s.outcome}`).join("\n")}

## Solutions

${solutions.map((s) => `- [${s.title}](${u(`/solutions/${s.slug}/`)}): ${s.mainNeed}`).join("\n")}

## TroviqAI agents

${agents.map((a) => `- ${a.code} ${a.name} (${a.kind}): ${a.summary}`).join("\n")}

## Articles

${articles.map((a) => `- [${a.title}](${u(`/blog/${a.slug}/`)}) (updated ${a.updated}): ${a.description}`).join("\n")}
`;
  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
