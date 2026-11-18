import { Plus } from "lucide-react";
import type { FAQ } from "@/content/types";

/** Native <details> accordion: keyboard accessible with no JavaScript. */
export function FaqAccordion({ items }: { items: FAQ[] }) {
  return (
    <div className="divide-line rounded-card border-line bg-surface divide-y border">
      {items.map((item) => (
        <details key={item.q} className="group px-5 md:px-6">
          <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-4 font-bold [&::-webkit-details-marker]:hidden">
            {item.q}
            <Plus
              aria-hidden
              strokeWidth={1.75}
              className="text-primary size-5 shrink-0 transition-transform duration-200 group-open:rotate-45"
            />
          </summary>
          <p className="text-muted pb-5">{item.a}</p>
        </details>
      ))}
    </div>
  );
}
