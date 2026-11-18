"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useRef, useState, type FormEvent } from "react";
import { Loader2 } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { CheckboxField, SelectField, TextField } from "@/components/ui/Fields";
import { budgetOptions, consentText, stageOptions } from "@/content/forms";
import { track, type EventName } from "@/lib/analytics";
import { cn } from "@/lib/cn";
import { submitLead } from "./submitLead";
import { Turnstile } from "./Turnstile";

type FormType = "analysis" | "contact" | "demo";

const submitLabels: Record<FormType, string> = {
  analysis: "Get my free growth analysis",
  contact: "Send message",
  demo: "Request a call",
};

const events: Record<FormType, EventName> = {
  analysis: "audit_submit",
  contact: "demo_request",
  demo: "demo_request",
};

const withPlaceholder = (
  opts: readonly { value: string; label: string }[],
  placeholder: string,
) => [{ value: "", label: placeholder }, ...opts];

/**
 * One form component for every first-touch lead (E05), configured by type.
 * Newsletter and the pricing estimate post through the same submitLead().
 */
export function LeadForm({
  type,
  location,
  defaults = {},
  className,
}: {
  type: FormType;
  location: string;
  defaults?: { url?: string; stage?: string };
  className?: string;
}) {
  const router = useRouter();
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState<string>();
  const [sending, setSending] = useState(false);
  const token = useRef("");
  const started = useRef(false);
  const onToken = useCallback((t: string) => (token.current = t), []);
  const id = (f: string) => `${type}-${location}-${f}`;

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const payload: Record<string, unknown> = {
      type,
      location,
      page: window.location.pathname,
      website: fd.get("website") || undefined,
      turnstileToken: token.current || undefined,
      consentMarketing: fd.get("consentMarketing") === "yes",
    };
    for (const k of [
      "name",
      "email",
      "company",
      "url",
      "stage",
      "budget",
      "message",
    ]) {
      const v = fd.get(k);
      if (typeof v === "string" && v.trim() !== "") payload[k] = v;
    }
    if (type === "analysis")
      payload.consentAnalysis = fd.get("consentAnalysis") === "yes";

    setSending(true);
    setFormError(undefined);
    const result = await submitLead(payload);
    if (result.ok) {
      track(events[type], {
        location,
        form: type,
        ...(type === "analysis" ? { stage: payload.stage } : {}),
      });
      router.push(`/thank-you/?type=${type}`);
      return;
    }
    setSending(false);
    setErrors(result.fieldErrors);
    setFormError(result.error);
    const first = Object.keys(result.fieldErrors)[0];
    if (first) document.getElementById(id(first))?.focus();
  }

  const onFirstInput = () => {
    if (type === "analysis" && !started.current) {
      started.current = true;
      track("audit_start", { location });
    }
  };

  return (
    <form
      onSubmit={onSubmit}
      onInput={onFirstInput}
      noValidate
      className={cn("flex flex-col gap-5", className)}
      aria-describedby={formError ? id("form-error") : undefined}
    >
      {(type === "contact" || type === "demo") && (
        <TextField
          id={id("name")}
          name="name"
          label="Your name"
          autoComplete="name"
          required
          error={errors.name}
        />
      )}
      {type === "analysis" && (
        <TextField
          id={id("url")}
          name="url"
          label="Your startup's website"
          inputMode="url"
          autoComplete="url"
          placeholder="yourstartup.com"
          defaultValue={defaults.url}
          required
          error={errors.url}
        />
      )}
      <TextField
        id={id("email")}
        name="email"
        type="email"
        label="Work email"
        autoComplete="email"
        placeholder="you@startup.com"
        required
        error={errors.email}
      />
      {(type === "contact" || type === "demo") && (
        <TextField
          id={id("company")}
          name="company"
          label={type === "demo" ? "Company (optional)" : "Company"}
          autoComplete="organization"
          required={type === "contact"}
          error={errors.company}
        />
      )}
      {(type === "analysis" || type === "contact") && (
        <SelectField
          id={id("stage")}
          name="stage"
          label="Stage"
          options={withPlaceholder(stageOptions, "Choose your stage")}
          defaultValue={
            stageOptions.some((o) => o.value === defaults.stage)
              ? defaults.stage
              : ""
          }
          required
          error={errors.stage ? "Choose your stage" : undefined}
        />
      )}
      {type === "contact" && (
        <>
          <SelectField
            id={id("budget")}
            name="budget"
            label="Monthly marketing budget"
            options={withPlaceholder(budgetOptions, "Choose a range")}
            defaultValue=""
            required
            error={errors.budget ? "Choose a budget range" : undefined}
          />
          <div className="flex flex-col gap-1.5">
            <label htmlFor={id("message")} className="text-sm font-bold">
              What do you need help with? (optional)
            </label>
            <textarea
              id={id("message")}
              name="message"
              rows={4}
              maxLength={3000}
              className="border-line bg-surface text-ink focus:border-primary focus-visible:outline-accent w-full rounded-xl border px-4 py-3 text-base focus:outline-none focus-visible:outline-2"
            />
          </div>
        </>
      )}

      {/* Honeypot: hidden from people and assistive tech; bots fill it. */}
      <div
        aria-hidden
        className="absolute -left-[9999px] h-px w-px overflow-hidden"
      >
        <label htmlFor={id("website")}>Leave this field empty</label>
        <input
          id={id("website")}
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <fieldset className="flex flex-col gap-3">
        <legend className="sr-only">Consent</legend>
        {type === "analysis" && (
          <div className="flex flex-col gap-1">
            <CheckboxField
              id={id("consentAnalysis")}
              name="consentAnalysis"
              value="yes"
              aria-invalid={errors.consentAnalysis ? true : undefined}
              aria-describedby={
                errors.consentAnalysis ? id("consentAnalysis-error") : undefined
              }
              label={<>{consentText.analysis} (required)</>}
            />
            {errors.consentAnalysis && (
              <p
                id={id("consentAnalysis-error")}
                role="alert"
                className="text-danger pl-8 text-sm font-bold"
              >
                {errors.consentAnalysis}
              </p>
            )}
          </div>
        )}
        <CheckboxField
          id={id("consentMarketing")}
          name="consentMarketing"
          value="yes"
          label={<>{consentText.marketing} (optional)</>}
        />
        <p className="text-muted text-sm">
          We use your details only to respond to this request. See our{" "}
          <Link
            href="/privacy/"
            className="text-primary underline underline-offset-2"
          >
            privacy notice
          </Link>
          .
        </p>
      </fieldset>

      <Turnstile onToken={onToken} />

      {formError && (
        <p
          id={id("form-error")}
          role="alert"
          className="text-danger text-sm font-bold"
        >
          {formError}
        </p>
      )}

      <Button
        type="submit"
        size="lg"
        disabled={sending}
        aria-busy={sending}
        className="w-full sm:w-auto sm:self-start"
      >
        {sending && <Loader2 aria-hidden className="size-4 animate-spin" />}
        {sending ? "Sending…" : submitLabels[type]}
      </Button>
    </form>
  );
}
