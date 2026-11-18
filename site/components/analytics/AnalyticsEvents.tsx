"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { track } from "@/lib/analytics";
import { captureUtm } from "@/lib/utm";

/**
 * Site-wide events (E15): UTM capture, scroll_75 once per page, and cta_click
 * for every element marked data-cta (all primary ButtonLinks). Events only go
 * to dataLayer; GTM forwards them only after consent (E13).
 */
export function AnalyticsEvents() {
  const pathname = usePathname();

  useEffect(() => {
    captureUtm();
  }, []);

  useEffect(() => {
    let fired = false;
    const onScroll = () => {
      if (fired) return;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (max > 0 && window.scrollY / max >= 0.75) {
        fired = true;
        track("scroll_75", { page: pathname });
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const el = (e.target as Element | null)?.closest<HTMLElement>(
        "[data-cta]",
      );
      if (!el) return;
      track("cta_click", {
        location: el.dataset.cta || window.location.pathname,
        label: el.textContent?.trim().slice(0, 80),
      });
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return null;
}
