"use client";

import { useSearchParams } from "next/navigation";
import { CheckCircle2 } from "lucide-react";
import { thankYou, type LeadType } from "@/content/forms";

/** Message and next steps for /thank-you/?type= (E05). */
export function ThankYouContent() {
  const raw = useSearchParams().get("type");
  const type: LeadType = raw && raw in thankYou ? (raw as LeadType) : "contact";
  return <ThankYouBody type={type} />;
}

export function ThankYouBody({ type }: { type: LeadType }) {
  const t = thankYou[type];
  return (
    <div className="max-w-2xl">
      <CheckCircle2
        aria-hidden
        className="text-primary size-12"
        strokeWidth={1.5}
      />
      <h1 className="mt-6 text-3xl font-bold md:text-4xl">{t.title}</h1>
      <p className="text-muted mt-5 text-lg md:text-xl">{t.body}</p>
      <h2 className="mt-10 text-lg font-bold">What happens next</h2>
      <ol className="mt-4 space-y-3">
        {t.steps.map((s, i) => (
          <li key={s} className="flex items-start gap-3">
            <span
              aria-hidden
              className="bg-primary text-on-primary grid size-7 shrink-0 place-items-center rounded-full text-sm font-bold"
            >
              {i + 1}
            </span>
            <span className="pt-0.5">{s}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}
