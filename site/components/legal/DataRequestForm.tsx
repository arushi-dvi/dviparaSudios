"use client";

import { useRouter } from "next/navigation";
import { useCallback, useRef, useState, type FormEvent } from "react";
import { Loader2 } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { SelectField, TextField } from "@/components/ui/Fields";
import { submitLead } from "@/components/forms/submitLead";
import { Turnstile } from "@/components/forms/Turnstile";

const requestTypes = [
  { value: "", label: "Choose a request" },
  { value: "access", label: "Tell me what data you hold about me" },
  { value: "correct", label: "Correct or update my data" },
  { value: "erase", label: "Erase my data" },
  { value: "withdraw", label: "Withdraw my consent" },
];

/** E13 data rights request. Routed through /api/lead/ as type "data-request". */
export function DataRequestForm() {
  const router = useRouter();
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState<string>();
  const [sending, setSending] = useState(false);
  const token = useRef("");
  const onToken = useCallback((t: string) => (token.current = t), []);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    setSending(true);
    setFormError(undefined);
    const details = String(fd.get("details") ?? "").trim();
    const r = await submitLead({
      type: "data-request",
      location: "privacy_page",
      page: window.location.pathname,
      email: String(fd.get("email") ?? "") || undefined,
      requestType: String(fd.get("requestType") ?? "") || undefined,
      details: details || undefined,
      consentMarketing: false,
      website: fd.get("website") || undefined,
      turnstileToken: token.current || undefined,
    });
    if (r.ok) {
      router.push("/thank-you/?type=data-request");
      return;
    }
    setSending(false);
    setErrors(r.fieldErrors);
    setFormError(r.error);
  }

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className="rounded-card border-line bg-surface mt-6 flex flex-col gap-5 border p-6"
    >
      <SelectField
        id="dr-type"
        name="requestType"
        label="What would you like us to do?"
        options={requestTypes}
        defaultValue=""
        required
        error={errors.requestType}
      />
      <TextField
        id="dr-email"
        name="email"
        type="email"
        label="The email address you used with us"
        autoComplete="email"
        required
        error={errors.email}
      />
      <div className="flex flex-col gap-1.5">
        <label htmlFor="dr-details" className="text-sm font-bold">
          Details (optional)
        </label>
        <textarea
          id="dr-details"
          name="details"
          rows={4}
          maxLength={3000}
          className="border-line bg-surface text-ink focus:border-primary focus-visible:outline-accent w-full rounded-xl border px-4 py-3 text-base focus:outline-none focus-visible:outline-2"
        />
      </div>
      <div
        aria-hidden
        className="absolute -left-[9999px] h-px w-px overflow-hidden"
      >
        <label htmlFor="dr-website">Leave this field empty</label>
        <input
          id="dr-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>
      <Turnstile onToken={onToken} />
      {formError && (
        <p role="alert" className="text-danger text-sm font-bold">
          {formError}
        </p>
      )}
      <Button
        type="submit"
        disabled={sending}
        aria-busy={sending}
        className="self-start"
      >
        {sending && <Loader2 aria-hidden className="size-4 animate-spin" />}
        {sending ? "Sending…" : "Send request"}
      </Button>
    </form>
  );
}
