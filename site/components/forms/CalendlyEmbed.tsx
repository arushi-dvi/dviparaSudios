"use client";

import Script from "next/script";
import { useEffect } from "react";
import { track } from "@/lib/analytics";

/** Calendly inline embed (E05). Fires call_booked when a slot is booked. */
export function CalendlyEmbed({ url }: { url: string }) {
  useEffect(() => {
    function onMessage(e: MessageEvent) {
      if (e.origin !== "https://calendly.com") return;
      const data = e.data as { event?: string } | null;
      if (data?.event === "calendly.event_scheduled") {
        track("call_booked", {
          source_page: document.referrer
            ? new URL(document.referrer).pathname
            : "/book-a-call/",
        });
      }
    }
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, []);

  const src = `${url}${url.includes("?") ? "&" : "?"}hide_gdpr_banner=1`;
  return (
    <>
      <div
        className="calendly-inline-widget h-[780px] w-full min-w-[320px]"
        data-url={src}
      />
      <Script
        src="https://assets.calendly.com/assets/external/widget.js"
        strategy="lazyOnload"
      />
    </>
  );
}
