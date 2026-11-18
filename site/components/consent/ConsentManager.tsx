"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import { Button } from "@/components/ui/Button";
import {
  OPEN_SETTINGS_EVENT,
  consentModeFor,
  readConsent,
  saveConsent,
  type ConsentChoice,
} from "@/lib/consent";

const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID;

/** Same shape as gtag.js: Consent Mode reads an `arguments` object. */
// eslint-disable-next-line @typescript-eslint/no-unused-vars
function gtag(..._args: unknown[]) {
  window.dataLayer = window.dataLayer ?? [];
  // eslint-disable-next-line prefer-rest-params
  window.dataLayer.push(arguments as unknown as Record<string, unknown>);
}

let gtmLoaded = false;
function loadGtm() {
  if (gtmLoaded || !GTM_ID) return;
  gtmLoaded = true;
  window.dataLayer = window.dataLayer ?? [];
  window.dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });
  const s = document.createElement("script");
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(GTM_ID)}`;
  document.head.appendChild(s);
}

function apply(c: Pick<ConsentChoice, "analytics" | "marketing">) {
  gtag("consent", "update", consentModeFor(c));
  // GTM (and through it GA4 and Clarity) loads only after an opt-in.
  if (c.analytics || c.marketing) loadGtm();
}

function ToggleRow({
  id,
  title,
  body,
  checked,
  onChange,
  locked,
}: {
  id: string;
  title: string;
  body: string;
  checked: boolean;
  onChange?: (v: boolean) => void;
  locked?: boolean;
}) {
  return (
    <div className="border-line flex items-start justify-between gap-4 border-b py-4 last:border-0">
      <div>
        <label htmlFor={id} className="font-bold">
          {title}
        </label>
        <p id={`${id}-desc`} className="text-muted mt-1 text-sm">
          {body}
        </p>
      </div>
      <input
        id={id}
        type="checkbox"
        role="switch"
        aria-describedby={`${id}-desc`}
        checked={checked}
        disabled={locked}
        onChange={(e) => onChange?.(e.target.checked)}
        className="mt-1 size-5 shrink-0 cursor-pointer accent-[var(--primary)] disabled:cursor-not-allowed"
      />
    </div>
  );
}

/** Cookie banner + manage panel (E13). Three equal-weight choices. */
export function ConsentManager() {
  const [open, setOpen] = useState<"banner" | "panel" | null>(null);
  const [analytics, setAnalytics] = useState(false);
  const [marketing, setMarketing] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const returnFocus = useRef<HTMLElement | null>(null);

  // Restore a saved choice, or ask.
  useEffect(() => {
    const saved = readConsent();
    const t = setTimeout(() => {
      if (saved) {
        apply(saved);
        setAnalytics(saved.analytics);
        setMarketing(saved.marketing);
      } else {
        setOpen("banner");
      }
    }, 0);
    return () => clearTimeout(t);
  }, []);

  // Footer "Cookie settings" reopens the panel.
  useEffect(() => {
    const onOpen = () => {
      returnFocus.current = document.activeElement as HTMLElement | null;
      const saved = readConsent();
      setAnalytics(saved?.analytics ?? false);
      setMarketing(saved?.marketing ?? false);
      setOpen("panel");
    };
    window.addEventListener(OPEN_SETTINGS_EVENT, onOpen);
    return () => window.removeEventListener(OPEN_SETTINGS_EVENT, onOpen);
  }, []);

  const close = useCallback(() => {
    setOpen(readConsent() ? null : "banner");
    returnFocus.current?.focus();
  }, []);

  useEffect(() => {
    // Lets CSS keep the mobile CTA bar out of the banner's way.
    document.documentElement.toggleAttribute(
      "data-consent-open",
      open !== null,
    );
    if (open !== "panel") return;
    panelRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key !== "Tab" || !panelRef.current) return;
      // Keep focus inside the dialog.
      const items = panelRef.current.querySelectorAll<HTMLElement>(
        "button, a[href], input:not([disabled])",
      );
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, close]);

  function choose(a: boolean, m: boolean) {
    apply(saveConsent(a, m));
    setAnalytics(a);
    setMarketing(m);
    setOpen(null);
    returnFocus.current?.focus();
  }

  if (!open) return null;

  const btn = "flex-1 sm:flex-none";
  const choices = (
    <div className="flex flex-col gap-2 sm:flex-row">
      <Button
        variant="secondary"
        className={btn}
        onClick={() => choose(true, true)}
      >
        Accept all
      </Button>
      <Button
        variant="secondary"
        className={btn}
        onClick={() => choose(false, false)}
      >
        Reject all
      </Button>
      {open === "banner" ? (
        <Button
          variant="secondary"
          className={btn}
          onClick={() => {
            returnFocus.current = document.activeElement as HTMLElement | null;
            setOpen("panel");
          }}
        >
          Manage
        </Button>
      ) : (
        <Button
          variant="secondary"
          className={btn}
          onClick={() => choose(analytics, marketing)}
        >
          Save choices
        </Button>
      )}
    </div>
  );

  if (open === "banner") {
    return (
      <section
        aria-labelledby="cookie-title"
        className="border-line bg-surface shadow-card fixed inset-x-3 bottom-3 z-50 rounded-2xl border p-5 sm:inset-x-auto sm:right-6 sm:bottom-6 sm:max-w-md"
      >
        <h2 id="cookie-title" className="font-bold">
          Cookies, your choice
        </h2>
        <p className="text-muted mt-2 text-sm">
          We use necessary cookies to run this site. With your permission, we
          also use analytics and marketing cookies to learn what&apos;s useful.
          Nothing optional loads until you choose.{" "}
          <Link
            href="/cookies/"
            className="text-primary underline underline-offset-2"
          >
            Cookie notice
          </Link>
        </p>
        <div className="mt-4">{choices}</div>
      </section>
    );
  }

  return (
    <div className="fixed inset-0 z-50 grid place-items-end bg-black/50 p-3 sm:place-items-center">
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="cookie-panel-title"
        tabIndex={-1}
        className="border-line bg-surface shadow-card max-h-[90dvh] w-full max-w-lg overflow-y-auto rounded-2xl border p-6 focus:outline-none"
      >
        <div className="flex items-start justify-between gap-4">
          <h2 id="cookie-panel-title" className="text-xl font-bold">
            Cookie settings
          </h2>
          <button
            type="button"
            onClick={close}
            aria-label="Close cookie settings"
            className="text-muted hover:text-ink -m-2 grid size-11 place-items-center rounded-full"
          >
            <X aria-hidden className="size-5" />
          </button>
        </div>
        <div className="mt-2">
          <ToggleRow
            id="ck-necessary"
            title="Necessary (always on)"
            body="Keep the site working and secure: your theme and cookie choices, and spam protection on forms."
            checked
            locked
          />
          <ToggleRow
            id="ck-analytics"
            title="Analytics"
            body="Google Analytics 4 and Microsoft Clarity help us see which pages are useful. Off unless you turn it on."
            checked={analytics}
            onChange={setAnalytics}
          />
          <ToggleRow
            id="ck-marketing"
            title="Marketing"
            body="Lets ad platforms measure our campaigns. Off unless you turn it on."
            checked={marketing}
            onChange={setMarketing}
          />
        </div>
        <div className="mt-5">{choices}</div>
        <p className="text-muted mt-4 text-sm">
          Change your mind any time with &quot;Cookie settings&quot; in the
          footer. Read the{" "}
          <Link
            href="/cookies/"
            className="text-primary underline underline-offset-2"
          >
            cookie notice
          </Link>
          .
        </p>
      </div>
    </div>
  );
}

export function CookieSettingsButton({ className }: { className?: string }) {
  return (
    <button
      type="button"
      className={className}
      onClick={() => window.dispatchEvent(new Event(OPEN_SETTINGS_EVENT))}
    >
      Cookie settings
    </button>
  );
}
