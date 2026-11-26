// Global facts in one place (E01). Values marked TODO need the team's input.

export const site = {
  name: "Dvipara Studios",
  legalName: "Dvipara Studios LLP",
  tagline: "The AI-native growth team for startups",
  description:
    "Dvipara Studios is the growth marketing team for pre-seed to Series A startups. Senior strategists set the direction, and TroviqAI's AI agents do the research, content, outreach and measurement.",
  // Production domain. Override with NEXT_PUBLIC_SITE_URL for previews.
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://dviparastudios.com",
  email: "hello@dviparastudios.com",
  phone: "+91 99457 26614", // display format
  whatsapp: "919945726614", // international format, digits only
  calendlyUrl: "https://calendly.com/dviparastudios/30min",
  address: {
    line1: "BHIVE Premium HSR Sector 6, L-148, 5th Main Rd",
    line2: "near Rajesh Jewellers, Sector 6, HSR Layout",
    city: "Bengaluru",
    region: "Karnataka",
    postalCode: "560102",
    country: "India",
  },
  companyRegistration: "", // TODO: LLPIN
  gstin: "", // TODO
  copyrightYear: 2026, // static on purpose: prerendered pages can't call new Date()
  social: {
    linkedin: "", // TODO
    instagram: "", // TODO
    x: "",
  },
  troviqai: {
    url: "https://troviqai.com",
    waitlistUrl: "https://troviqai.com/demo",
    owner: "Yogam Venture",
    ownerUrl: "https://www.yogamventure.com/",
  },
  announcement: {
    id: "troviqai-waitlist-2026-11", // change the id to show a dismissed bar again
    text: "TroviqAI is opening its waitlist. See the platform behind our work",
    href: "/troviqai/",
  },
  promises: [
    "Live in 14 days",
    "Published prices",
    "Month-to-month",
    "Reporting on pipeline, not impressions",
  ],
} as const;

export type Site = typeof site;

/** Office address as display lines, e.g. for the footer and contact page. */
export const addressLines = [
  site.address.line1,
  site.address.line2,
  `${site.address.city}, ${site.address.region} ${site.address.postalCode}, ${site.address.country}`,
];
