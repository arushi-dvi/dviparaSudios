"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight, X } from "lucide-react";
import { site } from "@/content/site";

const KEY = `dismissed:${site.announcement.id}`;

export function AnnouncementBar() {
  // Hidden until we know it wasn't dismissed, so a dismissed bar never flashes.
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let dismissed = false;
    try {
      dismissed = localStorage.getItem(KEY) === "1";
    } catch {}
    // eslint-disable-next-line react-hooks/set-state-in-effect -- reading browser storage after mount
    setVisible(!dismissed);
  }, []);

  if (!visible) return null;

  return (
    <div className="bg-band text-on-band">
      <div className="mx-auto flex max-w-[1200px] items-center gap-3 px-4 py-2 text-sm sm:px-6">
        <Link
          href={site.announcement.href}
          className="flex-1 font-bold underline-offset-4 hover:underline"
        >
          {site.announcement.text}
          <ArrowRight aria-hidden className="ml-1 inline size-4" />
        </Link>
        <button
          type="button"
          onClick={() => {
            try {
              localStorage.setItem(KEY, "1");
            } catch {}
            setVisible(false);
          }}
          className="hover:bg-on-band/10 grid size-8 shrink-0 place-items-center rounded-full"
          aria-label="Dismiss announcement"
        >
          <X aria-hidden className="size-4" />
        </button>
      </div>
    </div>
  );
}
