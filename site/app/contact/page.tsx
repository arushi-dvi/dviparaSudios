import { CalendarDays, Mail, MapPin, Phone } from "lucide-react";
import type { ReactNode } from "react";
import { PageHeader } from "@/components/sections/PageHeader";
import { Card, Container, Placeholder } from "@/components/ui/Layout";
import { ButtonLink } from "@/components/ui/Button";
import { WhatsappIcon } from "@/components/ui/BrandIcons";
import { LeadForm } from "@/components/forms/LeadForm";
import { addressLines, site } from "@/content/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Contact Dvipara Studios",
  description:
    "Talk to a senior growth strategist about your startup. Send a message, WhatsApp us or book a 30-minute strategy call.",
  path: "/contact/",
});

function Row({
  icon,
  label,
  children,
}: {
  icon: ReactNode;
  label: string;
  children: ReactNode;
}) {
  return (
    <li className="flex gap-4">
      <span className="bg-soft text-primary grid size-10 shrink-0 place-items-center rounded-full">
        {icon}
      </span>
      <div className="min-w-0">
        <p className="text-muted text-sm">{label}</p>
        <div className="font-bold break-words">{children}</div>
      </div>
    </li>
  );
}

export default function Page() {
  return (
    <>
      <PageHeader
        crumbs={[{ label: "Contact" }]}
        title="Talk to a growth strategist"
        sub="Tell us where you are and what you need. A senior strategist, not a sales rep, replies within one working day."
      />
      <section className="py-16 md:py-20">
        <Container className="grid gap-10 lg:grid-cols-[1.4fr_1fr] [&>*]:min-w-0">
          <Card className="p-6 md:p-8">
            <h2 className="mb-6 text-xl font-bold">Send us a message</h2>
            <LeadForm type="contact" location="contact_page" />
          </Card>
          <aside aria-labelledby="other-ways" className="flex flex-col gap-6">
            <h2 id="other-ways" className="text-xl font-bold">
              Other ways to reach us
            </h2>
            <ul className="flex flex-col gap-5">
              <Row icon={<WhatsappIcon className="size-5" />} label="WhatsApp">
                {site.whatsapp ? (
                  <a
                    href={`https://wa.me/${site.whatsapp}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-primary"
                  >
                    {site.phone}
                  </a>
                ) : (
                  <Placeholder>WhatsApp number</Placeholder>
                )}
              </Row>
              <Row
                icon={<Phone aria-hidden className="size-5" />}
                label="Phone"
              >
                <a
                  href={`tel:+${site.whatsapp}`}
                  className="hover:text-primary"
                >
                  {site.phone}
                </a>
              </Row>
              <Row icon={<Mail aria-hidden className="size-5" />} label="Email">
                <a href={`mailto:${site.email}`} className="hover:text-primary">
                  {site.email}
                </a>
              </Row>
              <Row
                icon={<MapPin aria-hidden className="size-5" />}
                label="Office"
              >
                <address className="not-italic">
                  {addressLines.map((l) => (
                    <span key={l} className="block">
                      {l}
                    </span>
                  ))}
                </address>
              </Row>
              <Row
                icon={<CalendarDays aria-hidden className="size-5" />}
                label="Prefer to talk?"
              >
                <ButtonLink href="/book-a-call/" variant="link" arrow>
                  Book a 30-minute strategy call
                </ButtonLink>
              </Row>
            </ul>
          </aside>
        </Container>
      </section>
    </>
  );
}
