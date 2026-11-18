import type { Metadata, Viewport } from "next";
import { Manrope } from "next/font/google";
import { Suspense } from "react";
import { site } from "@/content/site";
import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import {
  MobileCtaBar,
  WhatsAppButton,
} from "@/components/layout/FloatingActions";
import { ConsentManager } from "@/components/consent/ConsentManager";
import { AnalyticsEvents } from "@/components/analytics/AnalyticsEvents";
import { JsonLd } from "@/components/seo/JsonLd";
import { consentDefaultsScript } from "@/lib/consent";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name}: ${site.tagline}`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  openGraph: { siteName: site.name, type: "website", locale: "en_IN" },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f8faf9" },
    { media: "(prefers-color-scheme: dark)", color: "#0a1414" },
  ],
};

// Applies a saved theme before first paint, so there is no light/dark flash.
const themeScript = `try{var t=localStorage.getItem("theme");if(t==="light"||t==="dark")document.documentElement.dataset.theme=t}catch(e){}`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en-IN"
      className={`${manrope.variable} antialiased`}
      suppressHydrationWarning
    >
      <head>
        {/* E13: Consent Mode v2 defaults (all denied) before any tag can run. */}
        <script dangerouslySetInnerHTML={{ __html: consentDefaultsScript }} />
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="flex min-h-dvh flex-col">
        <a
          href="#main"
          className="bg-accent text-on-accent sr-only z-50 rounded-full px-4 py-2 font-bold focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
        >
          Skip to content
        </a>
        <AnnouncementBar />
        <Header />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
        <Suspense fallback={null}>
          <WhatsAppButton />
          <MobileCtaBar />
          <AnalyticsEvents />
        </Suspense>
        <ConsentManager />
        {/* E14: site-wide structured data */}
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "Organization",
                "@id": `${site.url}/#organization`,
                name: site.name,
                legalName: site.legalName,
                url: site.url,
                logo: `${site.url}/icon.svg`,
                description: site.description,
                email: site.email,
                telephone: site.phone.replace(/\s/g, ""),
                address: {
                  "@type": "PostalAddress",
                  streetAddress: `${site.address.line1}, ${site.address.line2}`,
                  addressLocality: site.address.city,
                  addressRegion: site.address.region,
                  postalCode: site.address.postalCode,
                  addressCountry: "IN",
                },
                sameAs: Object.values(site.social).filter(Boolean),
              },
              {
                "@type": "WebSite",
                "@id": `${site.url}/#website`,
                name: site.name,
                url: site.url,
                inLanguage: "en-IN",
                publisher: { "@id": `${site.url}/#organization` },
              },
            ],
          }}
        />
      </body>
    </html>
  );
}
