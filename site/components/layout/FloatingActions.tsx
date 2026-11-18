"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { site } from "@/content/site";
import { buttonClass } from "@/components/ui/Button";
import { WhatsappIcon } from "@/components/ui/BrandIcons";
import { track } from "@/lib/analytics";
import { cn } from "@/lib/cn";

const WA_TEXT =
  "Hi Dvipara Studios, I'd like to talk about growth for my startup.";

export function WhatsAppButton() {
  const pathname = usePathname();
  // Until the number is set in content/site.ts, the button falls back to the contact page.
  const href = site.whatsapp
    ? `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(WA_TEXT)}`
    : "/contact/";
  return (
    <a
      href={href}
      target={site.whatsapp ? "_blank" : undefined}
      rel={site.whatsapp ? "noopener noreferrer" : undefined}
      onClick={() => track("whatsapp_click", { page: pathname })}
      aria-label="Chat with us on WhatsApp"
      className="shadow-card fixed right-4 bottom-20 z-30 grid size-14 place-items-center rounded-full bg-[#25d366] text-[#073b1d] transition-transform hover:scale-105 sm:right-6 sm:bottom-6"
    >
      <WhatsappIcon className="size-7" />
    </a>
  );
}

/** Mobile-only sticky CTA after 30% scroll; hidden on the analysis page itself (E03). */
export function MobileCtaBar() {
  const pathname = usePathname();
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setShow(max > 0 && window.scrollY / max > 0.3);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  if (pathname.startsWith("/free-growth-analysis")) return null;

  return (
    <div
      data-mobile-cta
      className={cn(
        "border-line bg-canvas/95 fixed inset-x-0 bottom-0 z-30 border-t p-3 backdrop-blur transition-transform duration-200 sm:hidden",
        show ? "translate-y-0" : "translate-y-full",
      )}
      aria-hidden={!show}
    >
      <Link
        href="/free-growth-analysis/"
        tabIndex={show ? 0 : -1}
        onClick={() =>
          track("cta_click", {
            location: "mobile_bar",
            label: "Free growth analysis",
          })
        }
        className={cn(buttonClass("primary", "lg"), "w-full")}
      >
        Get my free growth analysis
      </Link>
    </div>
  );
}
