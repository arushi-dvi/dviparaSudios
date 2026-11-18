import Link from "next/link";
import { footerNav } from "@/content/navigation";
import { CookieSettingsButton } from "@/components/consent/ConsentManager";
import { addressLines, site } from "@/content/site";
import { InstagramIcon, LinkedinIcon } from "@/components/ui/BrandIcons";
import { Container } from "@/components/ui/Layout";
import { LogoMark } from "./Logo";
import { NewsletterForm } from "./NewsletterForm";

export function Footer() {
  return (
    <footer className="bg-band text-on-band">
      <Container className="py-16">
        <div className="grid gap-12 lg:grid-cols-[1.2fr_2fr]">
          <div>
            <Link
              href="/"
              className="inline-flex items-center gap-2.5 text-lg font-bold"
            >
              <LogoMark onBand /> Dvipara Studios
            </Link>
            <p className="text-band-muted mt-4 max-w-sm">
              {site.tagline}. Senior strategists, powered by TroviqAI.
            </p>

            <div className="mt-8">
              <p className="font-bold">The weekly growth note</p>
              <p className="text-band-muted mt-1 mb-4 text-sm">
                One tactic, one teardown, one AI-search insight.
              </p>
              <NewsletterForm location="footer" />
            </div>
          </div>

          <nav
            aria-label="Footer"
            className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:grid-cols-5"
          >
            {footerNav.map((col) => (
              <div key={col.heading}>
                <p className="text-band-muted mb-3 text-sm font-bold tracking-[0.12em] uppercase">
                  {col.heading}
                </p>
                <ul className="space-y-2">
                  {col.links.map((l) => (
                    <li key={l.href}>
                      <Link
                        href={l.href}
                        className="text-sm underline-offset-4 hover:underline"
                      >
                        {l.label}
                      </Link>
                    </li>
                  ))}
                  {col.heading === "Legal" && (
                    <li>
                      <CookieSettingsButton className="text-left text-sm underline-offset-4 hover:underline" />
                    </li>
                  )}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className="border-on-band/15 mt-14 flex flex-col gap-6 border-t pt-8 md:flex-row md:items-center md:justify-between">
          <a
            href={site.troviqai.url}
            target="_blank"
            rel="noopener noreferrer"
            className="border-on-band/25 hover:bg-on-band/10 inline-flex items-center gap-2 self-start rounded-full border px-4 py-2 text-sm font-bold"
          >
            Powered by TroviqAI
          </a>
          <div className="flex items-center gap-2">
            {site.social.linkedin && (
              <a
                href={site.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="hover:bg-on-band/10 grid size-11 place-items-center rounded-full"
              >
                <LinkedinIcon className="size-5" />
              </a>
            )}
            {site.social.instagram && (
              <a
                href={site.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="hover:bg-on-band/10 grid size-11 place-items-center rounded-full"
              >
                <InstagramIcon className="size-5" />
              </a>
            )}
            <a
              href={`mailto:${site.email}`}
              className="text-sm underline-offset-4 hover:underline"
            >
              {site.email}
            </a>
          </div>
        </div>

        <div className="text-band-muted mt-6 space-y-1 text-sm">
          <p>
            {site.legalName}, {addressLines.join(", ")}
          </p>
          <p>
            <a
              href={`tel:+${site.whatsapp}`}
              className="underline-offset-4 hover:underline"
            >
              {site.phone}
            </a>
            {site.companyRegistration && (
              <> · LLPIN {site.companyRegistration}</>
            )}
            {site.gstin && <> · GSTIN {site.gstin}</>}
          </p>
          <p>
            © {site.copyrightYear} {site.legalName}. All rights reserved.
          </p>
        </div>
      </Container>
    </footer>
  );
}
