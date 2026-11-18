import { Construction } from "lucide-react";
import { Container } from "@/components/ui/Layout";
import { ButtonLink } from "@/components/ui/Button";
import { CTABand } from "./CTABand";
import { PageHeader, type Crumb } from "./PageHeader";

/** Route skeleton (E01). Each page swaps this out when its epic is built. */
export function PagePlaceholder({
  title,
  sub,
  crumbs,
  epic,
}: {
  title: string;
  sub?: string;
  crumbs?: Crumb[];
  epic: string;
}) {
  return (
    <>
      <PageHeader crumbs={crumbs} title={title} sub={sub} />
      <section className="py-16">
        <Container>
          <div className="rounded-card border-line bg-surface-2 flex max-w-2xl items-start gap-4 border border-dashed p-6">
            <Construction
              aria-hidden
              className="text-primary mt-0.5 size-6 shrink-0"
              strokeWidth={1.75}
            />
            <div>
              <p className="font-bold">This page is being built ({epic}).</p>
              <p className="text-muted mt-1">
                In the meantime, a strategist can answer your questions
                directly.
              </p>
              <ButtonLink
                href="/book-a-call/"
                variant="link"
                className="mt-3"
                arrow
              >
                Book a call
              </ButtonLink>
            </div>
          </div>
        </Container>
      </section>
      <CTABand />
    </>
  );
}
