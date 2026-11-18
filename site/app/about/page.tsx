import { Mail, Users } from "lucide-react";
import { PageHeader } from "@/components/sections/PageHeader";
import { CTABand } from "@/components/sections/CTABand";
import { ButtonLink, buttonClass } from "@/components/ui/Button";
import { cn } from "@/lib/cn";
import {
  Card,
  Placeholder,
  Section,
  SectionHeader,
} from "@/components/ui/Layout";
import { TeamCard } from "@/components/ui/Cards";
import { openRoles, team, values } from "@/content/team";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "About Dvipara Studios",
  description:
    "Meet the senior strategists behind Dvipara Studios, the AI-native growth team for startups.",
  path: "/about/",
});

// Media mentions and partners stay hidden until real, approved items exist (E11).
const media: { name: string; href: string }[] = [];

export default function Page() {
  return (
    <>
      <PageHeader
        crumbs={[{ label: "About" }]}
        eyebrow="About us"
        title="Senior strategists. AI leverage. Built for startups."
        sub="We're a growth marketing team for pre-seed to Series A startups. Experienced people set the direction and own the results; TroviqAI's agents do the research, drafting and measurement that used to need a much bigger team."
      >
        <ButtonLink href="/book-a-call/" size="lg">
          Meet the team on a call
        </ButtonLink>
      </PageHeader>

      {/* Our story */}
      <Section labelledBy="story-title">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr]">
          <SectionHeader
            id="story-title"
            eyebrow="Our story"
            title="Why we exist"
          />
          <div className="text-muted space-y-5 text-lg">
            <p>
              Early-stage founders face a bad choice. Big agencies are built for
              big budgets and long contracts. Freelancers cover one skill at a
              time. A full in-house team takes months to hire and a large share
              of runway.
            </p>
            <p>
              We started Dvipara Studios to offer a fourth option: a small
              senior team that moves at startup speed, publishes its prices and
              works month to month. What makes that possible is TroviqAI, an
              agentic AI platform that researches companies and markets, drafts
              content and outreach, and tracks results, with a person approving
              every step.
            </p>
            <p>
              TroviqAI is built by{" "}
              <a
                href={site.troviqai.ownerUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary font-bold underline underline-offset-2"
              >
                {site.troviqai.owner}
              </a>
              .{" "}
              <Placeholder>
                confirm wording of the relationship between Dvipara Studios,
                TroviqAI and Yogam Venture
              </Placeholder>
            </p>
          </div>
        </div>
      </Section>

      {/* Team */}
      <Section tone="muted" labelledBy="team-title">
        <SectionHeader
          id="team-title"
          eyebrow="The team"
          title="The people who approve every output"
          sub="Every client has a named senior strategist. These are the people behind the work."
        />
        {team.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {team.map((m) => (
              <TeamCard key={m.name} m={m} />
            ))}
          </div>
        ) : (
          <Card className="flex max-w-2xl items-start gap-4 border-dashed">
            <Users
              aria-hidden
              className="text-primary mt-0.5 size-6 shrink-0"
              strokeWidth={1.75}
            />
            <div>
              <p>
                <Placeholder>
                  team profiles: photo, name, role, one-line history, LinkedIn
                  (content/team.ts)
                </Placeholder>
              </p>
              <p className="text-muted mt-3">
                Want to know who you&apos;d work with? We&apos;ll introduce your
                strategist on the first call.
              </p>
            </div>
          </Card>
        )}
      </Section>

      {/* Values */}
      <Section labelledBy="values-title">
        <SectionHeader
          id="values-title"
          eyebrow="How we think"
          title="Four values we hold ourselves to"
        />
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {values.map((v, i) => (
            <Card key={v.name}>
              <p className="text-primary text-sm font-bold">0{i + 1}</p>
              <h3 className="mt-2 text-lg font-bold">{v.name}</h3>
              <p className="text-muted mt-2">{v.line}</p>
            </Card>
          ))}
        </div>
      </Section>

      {/* Media and partners: hidden until real items exist */}
      {media.length > 0 && (
        <Section tone="muted" labelledBy="media-title">
          <SectionHeader id="media-title" eyebrow="Media" title="In the news" />
          <ul className="flex flex-wrap gap-4">
            {media.map((m) => (
              <li key={m.href}>
                <a href={m.href} className="text-primary font-bold">
                  {m.name}
                </a>
              </li>
            ))}
          </ul>
        </Section>
      )}

      {/* Careers */}
      <Section tone="muted" labelledBy="careers-title" id="careers">
        <div className="grid items-center gap-8 md:grid-cols-[1.4fr_1fr]">
          <div>
            <SectionHeader
              id="careers-title"
              eyebrow="Careers"
              title="We're hiring"
              sub="We look for strategists and specialists who like startups, respect data and want AI to do the busywork."
            />
            {openRoles.length > 0 ? (
              <ul className="-mt-6 space-y-2">
                {openRoles.map((r) => (
                  <li key={r.title} className="font-bold">
                    {r.title}{" "}
                    <span className="text-muted font-normal">· {r.type}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-muted -mt-6">
                No open roles listed right now, but we&apos;re always glad to
                hear from senior marketers.
              </p>
            )}
          </div>
          <a
            href={`mailto:${site.email}?subject=Careers%20at%20Dvipara%20Studios`}
            className={cn(
              buttonClass("secondary", "lg"),
              "md:justify-self-end",
            )}
          >
            <Mail aria-hidden className="size-4" /> Email us your profile
          </a>
        </div>
      </Section>

      <CTABand
        title="Meet the team on a call, or start with a free analysis"
        location="about_cta"
      />
    </>
  );
}
