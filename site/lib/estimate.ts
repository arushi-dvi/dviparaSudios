import { planById } from "@/content/pricing";
import { serviceBySlug } from "@/content/services";
import type { PricingPlan, Stage } from "@/content/types";

export interface EstimateInput {
  stage: Stage;
  services: string[]; // Service slugs
  paidAds: boolean;
}

export interface Estimate {
  plan: PricingPlan;
  reasons: string[];
  addOns: string[]; // services outside the suggested plan
}

const baseByStage: Record<Stage, PricingPlan["id"]> = {
  "pre-seed": "launch-sprint",
  seed: "growth-retainer",
  "series-a": "scale-retainer",
};

const notIn = (id: PricingPlan["id"], slugs: string[]) =>
  slugs.filter((s) => !serviceBySlug(s)?.includedIn.includes(id));

const titles = (slugs: string[]) =>
  slugs.map((s) => serviceBySlug(s)?.shortTitle ?? s).join(", ");

/** E09 v1 estimator: pure, client-side, driven by pricing.ts and services.ts. */
export function estimate({
  stage,
  services,
  paidAds,
}: EstimateInput): Estimate {
  const ads = paidAds || services.includes("performance-marketing");
  let id = baseByStage[stage];
  const reasons = [
    `The ${planById(id).name} is built for ${planById(id).forWho.toLowerCase()}.`,
  ];

  if (id === "launch-sprint") {
    const ongoing = notIn("launch-sprint", services);
    if (ads || ongoing.length) {
      id = "growth-retainer";
      reasons.push(
        ads
          ? "Managing paid ads is ongoing work, so a monthly retainer fits better than a one-off sprint."
          : `${titles(ongoing)} ${ongoing.length > 1 ? "are" : "is"} ongoing work, so a monthly retainer fits better than a one-off sprint.`,
      );
    }
  }
  if (id === "growth-retainer" && stage === "pre-seed" && ads) {
    reasons.push(
      "At pre-seed we usually prove one channel before scaling ad spend, so ads management is an add-on here.",
    );
  } else if (id === "growth-retainer") {
    const scaleOnly = notIn("growth-retainer", services);
    if (ads || scaleOnly.length >= 2 || services.length >= 5) {
      id = "scale-retainer";
      reasons.push(
        ads
          ? "Paid media management is included in the Scale Retainer."
          : "That many channels at once needs an embedded multi-channel team.",
      );
    }
  }

  const plan = planById(id);
  const extra = notIn(id, services);
  if (
    ads &&
    !extra.includes("performance-marketing") &&
    !serviceBySlug("performance-marketing")!.includedIn.includes(id)
  )
    extra.push("performance-marketing");
  const addOns = extra.map((s) => serviceBySlug(s)?.title ?? s);
  if (addOns.length)
    reasons.push("Services outside the plan are priced as add-ons.");
  return { plan, reasons, addOns };
}
