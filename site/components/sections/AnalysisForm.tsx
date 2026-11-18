"use client";

import { useRef } from "react";
import { buttonClass } from "@/components/ui/Button";
import { track } from "@/lib/analytics";
import { cn } from "@/lib/cn";

/**
 * URL-only entry point to the Free Growth Analysis. A plain GET form, so it works
 * without JavaScript: it hands the URL to /free-growth-analysis/?url= (E05).
 */
export function AnalysisForm({
  location,
  stage,
  onBand,
  className,
}: {
  location: string;
  stage?: string;
  onBand?: boolean;
  className?: string;
}) {
  const started = useRef(false);
  const id = `analysis-url-${location}`;

  return (
    <form
      action="/free-growth-analysis/"
      method="get"
      onSubmit={() =>
        track("cta_click", { location, label: "Get my free growth analysis" })
      }
      className={cn("w-full max-w-xl", className)}
    >
      <label
        htmlFor={id}
        className={cn(
          "mb-2 block text-sm font-bold",
          onBand ? "text-band-muted" : "text-muted",
        )}
      >
        Your startup&apos;s website
      </label>
      <div
        className={cn(
          "shadow-card flex flex-col gap-2 rounded-2xl border p-2 sm:flex-row sm:rounded-full",
          onBand ? "border-on-band/20 bg-surface" : "border-line bg-surface",
        )}
      >
        <input
          id={id}
          name="url"
          type="text"
          inputMode="url"
          autoComplete="url"
          placeholder="yourstartup.com"
          required
          onInput={() => {
            if (!started.current) {
              started.current = true;
              track("audit_start", { location });
            }
          }}
          className="text-ink placeholder:text-muted/80 min-h-12 flex-1 rounded-full bg-transparent px-4 text-base focus:outline-none"
        />
        {stage && <input type="hidden" name="stage" value={stage} />}
        <button type="submit" className={buttonClass("primary", "lg")}>
          Get my free growth analysis
        </button>
      </div>
    </form>
  );
}
