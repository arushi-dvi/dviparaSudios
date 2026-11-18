import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Solution } from "@/content/types";
import { planById } from "@/content/pricing";

/** Entry card for a stage or industry page (E08). */
export function SolutionCard({ s }: { s: Solution }) {
  return (
    <Link
      href={`/solutions/${s.slug}/`}
      className="group rounded-card border-line bg-surface shadow-card hover:border-primary flex h-full flex-col border p-6 transition-colors"
    >
      <h3 className="text-xl font-bold">{s.title}</h3>
      {s.team && <p className="text-muted mt-1 text-sm">{s.team}</p>}
      <p className="mt-3 flex-1">{s.mainNeed}</p>
      <p className="text-muted mt-4 text-sm">
        Recommended:{" "}
        <span className="text-ink font-bold">{planById(s.packageId).name}</span>
      </p>
      <span className="text-primary mt-4 inline-flex items-center gap-1 text-sm font-bold">
        See the {s.title} plan
        <ArrowRight
          aria-hidden
          className="size-4 transition-transform group-hover:translate-x-0.5"
        />
      </span>
    </Link>
  );
}
