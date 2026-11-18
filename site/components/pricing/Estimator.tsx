"use client";

import { useRouter } from "next/navigation";
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type FormEvent,
} from "react";
import { Loader2 } from "lucide-react";
import { services } from "@/content/services";
import { consentText } from "@/content/forms";
import type { Stage } from "@/content/types";
import { estimate } from "@/lib/estimate";
import { track } from "@/lib/analytics";
import { Button, ButtonLink } from "@/components/ui/Button";
import { CheckboxField, TextField } from "@/components/ui/Fields";
import { submitLead } from "@/components/forms/submitLead";
import { Turnstile } from "@/components/forms/Turnstile";
import { cn } from "@/lib/cn";

const stages: { value: Stage; label: string }[] = [
  { value: "pre-seed", label: "Pre-seed" },
  { value: "seed", label: "Seed" },
  { value: "series-a", label: "Series A" },
];

const PLACEHOLDER_RANGE = "[PLACEHOLDER: ₹ range]";

/** E09 v1 estimator. Pure client-side logic over content/pricing.ts. */
export function Estimator() {
  const router = useRouter();
  const [stage, setStage] = useState<Stage>("seed");
  const [picked, setPicked] = useState<string[]>([]);
  const [paidAds, setPaidAds] = useState(false);
  const [error, setError] = useState<string>();
  const [sending, setSending] = useState(false);
  const token = useRef("");
  const onToken = useCallback((t: string) => (token.current = t), []);

  const result = useMemo(
    () => estimate({ stage, services: picked, paidAds }),
    [stage, picked, paidAds],
  );
  const range = result.plan.estimateRange;

  // E15: pricing_estimate fires each time a visitor's choices show a result.
  const interacted = useRef(false);
  useEffect(() => {
    if (!interacted.current) return;
    track("pricing_estimate", {
      package: result.plan.id,
      stage,
      emailed: false,
    });
  }, [result, stage]);

  const touch = () => (interacted.current = true);
  const toggle = (slug: string) => {
    touch();
    setPicked((p) =>
      p.includes(slug) ? p.filter((x) => x !== slug) : [...p, slug],
    );
  };

  async function onEmail(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    setSending(true);
    setError(undefined);
    const r = await submitLead({
      type: "estimate",
      location: "pricing_estimator",
      page: window.location.pathname,
      email: String(fd.get("email") ?? ""),
      consentMarketing: fd.get("consentMarketing") === "yes",
      website: fd.get("website") || undefined,
      turnstileToken: token.current || undefined,
      estimate: {
        stage,
        services: picked,
        paidAds,
        plan: result.plan.name,
        range: range ?? "To be confirmed",
      },
    });
    if (r.ok) {
      track("pricing_estimate", {
        package: result.plan.id,
        stage,
        emailed: true,
      });
      router.push("/thank-you/?type=estimate");
      return;
    }
    setSending(false);
    setError(r.fieldErrors.email ?? r.error ?? "Please check your email.");
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[1.2fr_1fr] [&>*]:min-w-0">
      <div className="rounded-card border-line bg-surface shadow-card space-y-8 border p-6 md:p-8">
        <fieldset>
          <legend className="font-bold">1. Your stage</legend>
          <div className="mt-3 flex flex-wrap gap-2">
            {stages.map((s) => (
              <label
                key={s.value}
                className={cn(
                  "has-focus-visible:outline-accent cursor-pointer rounded-full border px-4 py-2 text-sm font-bold transition-colors has-focus-visible:outline-2",
                  stage === s.value
                    ? "border-primary bg-primary text-on-primary"
                    : "border-line hover:border-primary",
                )}
              >
                <input
                  type="radio"
                  name="est-stage"
                  value={s.value}
                  checked={stage === s.value}
                  onChange={() => {
                    touch();
                    setStage(s.value);
                  }}
                  className="sr-only"
                />
                {s.label}
              </label>
            ))}
          </div>
        </fieldset>
        <fieldset>
          <legend className="font-bold">2. Services you need</legend>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            {services.map((s) => (
              <CheckboxField
                key={s.slug}
                id={`est-${s.slug}`}
                checked={picked.includes(s.slug)}
                onChange={() => toggle(s.slug)}
                label={<span className="text-ink">{s.shortTitle}</span>}
              />
            ))}
          </div>
        </fieldset>
        <fieldset>
          <legend className="font-bold">
            3. Should we manage your paid ad spend?
          </legend>
          <div className="mt-3 flex gap-2">
            {[
              { v: true, l: "Yes" },
              { v: false, l: "No" },
            ].map((o) => (
              <label
                key={o.l}
                className={cn(
                  "has-focus-visible:outline-accent cursor-pointer rounded-full border px-5 py-2 text-sm font-bold transition-colors has-focus-visible:outline-2",
                  paidAds === o.v
                    ? "border-primary bg-primary text-on-primary"
                    : "border-line hover:border-primary",
                )}
              >
                <input
                  type="radio"
                  name="est-ads"
                  checked={paidAds === o.v}
                  onChange={() => {
                    touch();
                    setPaidAds(o.v);
                  }}
                  className="sr-only"
                />
                {o.l}
              </label>
            ))}
          </div>
        </fieldset>
      </div>

      <div
        className="bg-band text-on-band rounded-card self-start p-6 md:p-8"
        aria-live="polite"
      >
        <p className="text-band-muted text-sm font-bold tracking-[0.12em] uppercase">
          Suggested plan
        </p>
        <p className="mt-2 text-2xl font-bold">{result.plan.name}</p>
        <p className="mt-1 text-xl">
          {range ?? (
            <span
              data-placeholder
              className="border-accent inline-block rounded-md border border-dashed px-2 py-0.5 text-sm font-bold"
            >
              {PLACEHOLDER_RANGE}
            </span>
          )}
        </p>
        <p className="text-band-muted text-sm">{result.plan.billing}</p>
        <ul className="text-band-muted mt-5 space-y-2 text-sm">
          {result.reasons.map((r) => (
            <li key={r}>{r}</li>
          ))}
        </ul>
        {result.addOns.length > 0 && (
          <p className="mt-4 text-sm">
            <span className="font-bold">Add-ons: </span>
            {result.addOns.join(", ")}
          </p>
        )}
        <ButtonLink href="/book-a-call/" className="mt-6 w-full">
          Start with a plan
        </ButtonLink>

        <form
          onSubmit={onEmail}
          noValidate
          className="border-on-band/20 mt-6 flex flex-col gap-3 border-t pt-6"
        >
          <p className="font-bold">Email me this estimate</p>
          <TextField
            id="est-email"
            name="email"
            type="email"
            label="Work email"
            hideLabel
            placeholder="you@startup.com"
            autoComplete="email"
            aria-invalid={error ? true : undefined}
            aria-describedby={error ? "est-email-error" : undefined}
          />
          {error && (
            <p
              id="est-email-error"
              role="alert"
              className="text-on-band text-sm font-bold"
            >
              {error}
            </p>
          )}
          <div
            aria-hidden
            className="absolute -left-[9999px] h-px w-px overflow-hidden"
          >
            <label htmlFor="est-website">Leave this field empty</label>
            <input
              id="est-website"
              name="website"
              type="text"
              tabIndex={-1}
              autoComplete="off"
            />
          </div>
          <div className="[&_label]:text-band-muted">
            <CheckboxField
              id="est-consent"
              name="consentMarketing"
              value="yes"
              label={<>{consentText.marketing} (optional)</>}
            />
          </div>
          <Turnstile onToken={onToken} />
          <Button
            type="submit"
            variant="on-band"
            disabled={sending}
            aria-busy={sending}
          >
            {sending && <Loader2 aria-hidden className="size-4 animate-spin" />}
            {sending ? "Sending…" : "Send my estimate"}
          </Button>
        </form>
      </div>
    </div>
  );
}
