import { services } from "./services";
import { industrySolutions, stageSolutions } from "./solutions";

export interface NavLink {
  label: string;
  href: string;
  description?: string;
  external?: boolean;
}

export interface NavGroup {
  label: string;
  href: string;
  columns: { heading?: string; links: NavLink[] }[];
}

export const mainNav: NavGroup[] = [
  {
    label: "Services",
    href: "/services/",
    columns: [
      {
        links: services.map((s) => ({
          label: s.shortTitle,
          href: `/services/${s.slug}/`,
          description: s.navDescription,
        })),
      },
    ],
  },
  {
    label: "TroviqAI",
    href: "/troviqai/",
    columns: [
      {
        links: [
          {
            label: "Platform overview",
            href: "/troviqai/",
            description: "The agentic platform behind our work",
          },
          {
            label: "The six agents",
            href: "/troviqai/#agents",
            description: "Scout, Compass, Hunt, Quill, Reach, Pulse",
          },
          {
            label: "Human approval",
            href: "/troviqai/#approval",
            description: "Nothing sends without your approval",
          },
          {
            label: "troviqai.com",
            href: "https://troviqai.com",
            description: "Visit the product site",
            external: true,
          },
        ],
      },
    ],
  },
  {
    label: "Solutions",
    href: "/solutions/",
    columns: [
      {
        heading: "By stage",
        links: stageSolutions.map((s) => ({
          label: s.title,
          href: `/solutions/${s.slug}/`,
          description: s.navDescription,
        })),
      },
      {
        heading: "By industry",
        links: industrySolutions.map((s) => ({
          label: s.title,
          href: `/solutions/${s.slug}/`,
          description: s.navDescription,
        })),
      },
    ],
  },
  {
    label: "Work",
    href: "/work/",
    columns: [
      {
        links: [
          {
            label: "Case studies",
            href: "/work/",
            description: "Results, with dates",
          },
          {
            label: "Testimonials",
            href: "/work/#testimonials",
            description: "What founders say",
          },
        ],
      },
    ],
  },
  {
    label: "Pricing",
    href: "/pricing/",
    columns: [],
  },
  {
    label: "Resources",
    href: "/blog/",
    columns: [
      {
        links: [
          {
            label: "Blog",
            href: "/blog/",
            description: "Dated playbooks for startup growth",
          },
          {
            label: "Guides",
            href: "/blog/?category=guides",
            description: "How to choose an agency, first customers",
          },
          {
            label: "Newsletter",
            href: "/blog/#newsletter",
            description: "One tactic, one teardown, one AI-search insight",
          },
        ],
      },
    ],
  },
  {
    label: "About",
    href: "/about/",
    columns: [
      {
        links: [
          {
            label: "Our story",
            href: "/about/",
            description: "Senior strategists, AI leverage",
          },
          {
            label: "How we work",
            href: "/how-we-work/",
            description: "From analysis to live in 14 days",
          },
          {
            label: "Why us",
            href: "/why-us/",
            description: "Compare us, and who we're for",
          },
          {
            label: "Contact",
            href: "/contact/",
            description: "Talk to a strategist",
          },
        ],
      },
    ],
  },
];

export const footerNav: { heading: string; links: NavLink[] }[] = [
  {
    heading: "Services",
    links: services.map((s) => ({
      label: s.shortTitle,
      href: `/services/${s.slug}/`,
    })),
  },
  {
    heading: "Solutions",
    links: [...stageSolutions, ...industrySolutions].map((s) => ({
      label: s.title,
      href: `/solutions/${s.slug}/`,
    })),
  },
  {
    heading: "Resources",
    links: [
      { label: "Blog", href: "/blog/" },
      { label: "TroviqAI", href: "/troviqai/" },
      { label: "Pricing", href: "/pricing/" },
      { label: "Case studies", href: "/work/" },
      { label: "Free growth analysis", href: "/free-growth-analysis/" },
    ],
  },
  {
    heading: "Company",
    links: [
      { label: "About", href: "/about/" },
      { label: "How we work", href: "/how-we-work/" },
      { label: "Why us", href: "/why-us/" },
      { label: "Careers", href: "/about/#careers" },
      { label: "Contact", href: "/contact/" },
    ],
  },
  {
    heading: "Legal",
    links: [
      { label: "Privacy", href: "/privacy/" },
      { label: "Cookies", href: "/cookies/" },
      { label: "Terms", href: "/terms/" },
      { label: "Accessibility", href: "/terms/#accessibility" },
    ],
  },
];
