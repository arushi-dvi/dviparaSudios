"use client";

import { useSearchParams } from "next/navigation";
import { LeadForm } from "./LeadForm";

/**
 * LeadForm pre-filled from ?url= and ?stage= (E05, E08). Reads the URL on the
 * client, so the page stays static. Wrap in <Suspense> with a plain LeadForm
 * as the fallback.
 */
export function QueryLeadForm(props: Parameters<typeof LeadForm>[0]) {
  const q = useSearchParams();
  return (
    <LeadForm
      {...props}
      defaults={{
        url: q.get("url")?.slice(0, 300) ?? undefined,
        stage: q.get("stage") ?? undefined,
      }}
    />
  );
}
