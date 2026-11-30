import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, Minus, Quote } from "lucide-react";
import { LinkedinIcon } from "./BrandIcons";
import type {
  Agent,
  Article,
  CaseStudy,
  PricingPlan,
  Service,
  Stat,
  TeamMember,
  Testimonial,
} from "@/content/types";
import { agentById } from "@/content/troviqai";
import { ButtonLink } from "./Button";
import { Card } from "./Layout";
import { cn } from "@/lib/cn";
import { formatDate } from "@/lib/format";

const cardLink =
  "group relative flex h-full flex-col rounded-card border border-line bg-surface p-6 shadow-card transition-colors hover:border-primary";

export function AgentChip({ id }: { id: Agent["id"] }) {
  const a = agentById(id);
  return (
    <span className="bg-soft text-primary inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-sm font-bold">
      <span className="font-normal">{a.code}</span> {a.name}
    </span>
  );
}

export function ServiceCard({ service }: { service: Service }) {
  return (
    <Link href={`/services/${service.slug}/`} className={cardLink}>
      <h3 className="text-lg font-bold">{service.title}</h3>
      <p className="text-muted mt-2 flex-1">{service.outcome}</p>
      <div className="mt-5 flex flex-wrap gap-2">
        {service.agents.map((a) => (
          <AgentChip key={a.id} id={a.id} />
        ))}
      </div>
      <span className="text-primary mt-5 inline-flex items-center gap-1 text-sm font-bold">
        Explore {service.shortTitle}
        <ArrowRight
          aria-hidden
          className="size-4 transition-transform group-hover:translate-x-0.5"
        />
      </span>
    </Link>
  );
}

export function AgentCard({ agent }: { agent: Agent }) {
  return (
    <Card className="flex h-full flex-col">
      <p className="text-primary text-sm font-bold tracking-[0.12em] uppercase">
        {agent.code} · {agent.kind}
      </p>
      <h3 className="mt-2 text-xl font-bold">{agent.name}</h3>
      <p className="text-muted mt-2">{agent.summary}</p>
    </Card>
  );
}

export function StatBlock({ stat }: { stat: Stat }) {
  return (
    <div className="border-accent border-l-2 pl-5">
      <p className="text-3xl font-bold tracking-tight">{stat.value}</p>
      <p className="mt-1">{stat.label}</p>
      <p className="text-muted mt-1 text-sm">{stat.note}</p>
    </div>
  );
}

export function CaseStudyCard({ study }: { study: CaseStudy }) {
  return (
    <Link href={`/work/${study.slug}/`} className={cardLink}>
      {study.isSample && (
        <span className="bg-surface-2 text-muted mb-3 self-start rounded-full px-2.5 py-0.5 text-sm font-bold">
          Sample: illustrative structure
        </span>
      )}
      <p className="text-muted text-sm">
        {study.sector} · {study.period}
      </p>
      <h3 className="mt-1 text-lg font-bold">{study.client}</h3>
      <p className="text-muted mt-4 text-sm">{study.headlineMetric.label}</p>
      <p className="text-2xl font-bold">
        {study.headlineMetric.baseline}{" "}
        <span aria-hidden className="text-accent">
          →
        </span>
        <span className="sr-only">to</span> {study.headlineMetric.result}
      </p>
      <p className="text-muted mt-3 flex-1">{study.summary}</p>
      <time dateTime={study.date} className="text-muted mt-4 text-sm">
        Published {formatDate(study.date)}
      </time>
    </Link>
  );
}

export function TestimonialCard({ t }: { t: Testimonial }) {
  return (
    <Card className="flex h-full flex-col">
      <Quote aria-hidden className="text-accent size-6" strokeWidth={1.75} />
      <blockquote className="mt-4 flex-1 text-lg">{t.quote}</blockquote>
      <div className="mt-5 flex items-center gap-3">
        {t.photo && (
          <Image
            src={t.photo}
            alt=""
            width={48}
            height={48}
            className="size-12 rounded-full object-cover"
          />
        )}
        <div>
          <p className="font-bold">{t.name}</p>
          <p className="text-muted text-sm">
            {t.role}, {t.company}
          </p>
        </div>
      </div>
    </Card>
  );
}

/** "Kameswari SSL" -> "KS": first letter of the first two words. */
function initials(name: string) {
  return name
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() ?? "")
    .join("");
}

export function TeamCard({ m }: { m: TeamMember }) {
  return (
    <Card className="flex h-full flex-col">
      {m.photo ? (
        <Image
          src={m.photo}
          alt={`Photo of ${m.name}`}
          width={400}
          height={400}
          className="mb-4 aspect-square w-full rounded-lg object-cover"
        />
      ) : (
        <div
          className="bg-primary text-on-primary mb-5 grid size-16 place-items-center rounded-full text-xl font-bold"
          aria-hidden
        >
          {initials(m.name)}
        </div>
      )}
      <h3 className="text-lg font-bold">{m.name}</h3>
      <p className="text-primary text-sm font-bold">{m.role}</p>
      {m.history && (
        <p className="text-muted mt-2 flex-1 text-sm">{m.history}</p>
      )}
      {m.linkedin && (
        <a
          href={m.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="text-primary mt-4 inline-flex items-center gap-1.5 text-sm font-bold"
        >
          <LinkedinIcon className="size-4" /> LinkedIn
          <span className="sr-only"> profile of {m.name}</span>
        </a>
      )}
    </Card>
  );
}

export function ArticleCard({ a }: { a: Article }) {
  return (
    <Link href={`/blog/${a.slug}/`} className={cardLink}>
      <p className="text-primary text-sm font-bold">
        {a.category}
        {a.format === "Guide" && (
          <span className="bg-soft ml-2 rounded-full px-2 py-0.5">Guide</span>
        )}
      </p>
      <h3 className="mt-2 text-lg font-bold">{a.title}</h3>
      <p className="text-muted mt-2 flex-1">{a.description}</p>
      <p className="text-muted mt-4 text-sm">
        {a.author} ·{" "}
        <time dateTime={a.published}>{formatDate(a.published)}</time> ·{" "}
        {a.readingMinutes} min read
      </p>
    </Link>
  );
}

export function PricingCard({
  plan,
  compact,
  showNotIncluded,
}: {
  plan: PricingPlan;
  compact?: boolean;
  showNotIncluded?: boolean;
}) {
  return (
    <div
      className={cn(
        "rounded-card bg-surface shadow-card relative flex h-full flex-col border p-6",
        plan.highlighted ? "border-primary ring-primary ring-1" : "border-line",
      )}
    >
      {plan.highlighted && (
        <span className="bg-primary text-on-primary absolute -top-3 left-6 rounded-full px-3 py-0.5 text-sm font-bold">
          Most chosen
        </span>
      )}
      <p className="text-primary text-sm font-bold">{plan.forWho}</p>
      <h3 className="mt-1 text-xl font-bold">{plan.name}</h3>
      {plan.priceLabel && (
        <p className="mt-3 text-2xl font-bold">{plan.priceLabel}</p>
      )}
      <p
        className={
          plan.priceLabel ? "text-muted text-sm" : "text-muted mt-3 text-sm"
        }
      >
        {plan.billing}
      </p>
      <p className="text-muted mt-4">{plan.summary}</p>
      {!compact && (
        <ul className="mt-5 flex-1 space-y-2.5">
          {plan.inclusions.map((i) => (
            <li key={i} className="flex gap-2.5">
              <Check
                aria-hidden
                className="text-primary mt-1 size-4 shrink-0"
                strokeWidth={2.25}
              />
              <span>{i}</span>
            </li>
          ))}
        </ul>
      )}
      {!compact && showNotIncluded && plan.notIncluded.length > 0 && (
        <div className="border-line mt-5 border-t pt-4">
          <p className="text-muted text-sm font-bold">Not included</p>
          <ul className="mt-2 space-y-1.5">
            {plan.notIncluded.map((i) => (
              <li key={i} className="text-muted flex gap-2.5 text-sm">
                <Minus aria-hidden className="mt-0.5 size-4 shrink-0" />
                <span>{i}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
      <ButtonLink
        href="/book-a-call/"
        variant={plan.highlighted ? "primary" : "secondary"}
        className="mt-6 w-full"
      >
        Start with {plan.name}
      </ButtonLink>
    </div>
  );
}
