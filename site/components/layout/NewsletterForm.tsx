"use client";

import { useCallback, useRef, useState } from "react";
import { Loader2 } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { CheckboxField, TextField } from "@/components/ui/Fields";
import { submitLead } from "@/components/forms/submitLead";
import { Turnstile } from "@/components/forms/Turnstile";
import { track } from "@/lib/analytics";

// Compact newsletter form (E03/E12). Posts through the shared E05 pipeline.
export function NewsletterForm({ location = "footer" }: { location?: string }) {
  const [state, setState] = useState<"idle" | "sending" | "done">("idle");
  const [error, setError] = useState<string>();
  const token = useRef("");
  const onToken = useCallback((t: string) => (token.current = t), []);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    setState("sending");
    setError(undefined);
    const result = await submitLead({
      type: "newsletter",
      location,
      page: window.location.pathname,
      email: String(fd.get("email") ?? ""),
      consentMarketing: fd.get("consentMarketing") === "yes",
      website: fd.get("website") || undefined,
      turnstileToken: token.current || undefined,
    });
    if (result.ok) {
      track("newsletter_signup", { location });
      setState("done");
      return;
    }
    setState("idle");
    setError(
      result.fieldErrors.email ??
        result.fieldErrors.consentMarketing ??
        result.error ??
        "That didn't go through. Please try again.",
    );
  }

  if (state === "done") {
    return (
      <p role="status" className="text-on-band font-bold">
        You&apos;re in. The next issue lands in your inbox.
      </p>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="flex flex-col gap-3">
      <div className="flex flex-col gap-2 sm:flex-row">
        <div className="flex-1">
          <TextField
            id={`nl-email-${location}`}
            name="email"
            type="email"
            label="Work email"
            hideLabel
            placeholder="you@startup.com"
            autoComplete="email"
            required
          />
        </div>
        <Button type="submit" disabled={state === "sending"} size="lg">
          {state === "sending" && (
            <Loader2 aria-hidden className="size-4 animate-spin" />
          )}
          {state === "sending" ? "Subscribing…" : "Subscribe"}
        </Button>
      </div>
      <div
        aria-hidden
        className="absolute -left-[9999px] h-px w-px overflow-hidden"
      >
        <label htmlFor={`nl-website-${location}`}>Leave this field empty</label>
        <input
          id={`nl-website-${location}`}
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>
      <div className="[&_label]:text-band-muted">
        <CheckboxField
          id={`nl-consent-${location}`}
          name="consentMarketing"
          value="yes"
          label="Send me the weekly growth note. I can unsubscribe any time."
        />
      </div>
      <Turnstile onToken={onToken} />
      {error && (
        <p role="alert" className="text-on-band text-sm font-bold">
          {error}
        </p>
      )}
    </form>
  );
}
