import { Container } from "@/components/ui/Layout";
import { AnalysisForm } from "./AnalysisForm";

/** Shared closing section on every page (E03). */
export function CTABand({
  title = "Find out where your growth is leaking",
  sub = "Paste your URL. TroviqAI's Scout agent reads your site, a strategist reviews it, and you get a report with your top opportunities within 48 hours. Free.",
  stage,
  location = "cta_band",
}: {
  title?: string;
  sub?: string;
  stage?: string;
  location?: string;
}) {
  return (
    <section aria-labelledby="cta-band-title" className="py-16 md:py-24">
      <Container>
        <div className="bg-band text-on-band relative overflow-hidden rounded-[24px] px-6 py-12 md:px-14 md:py-16">
          <div
            aria-hidden
            className="bg-accent pointer-events-none absolute -top-24 -right-24 size-72 rounded-full opacity-20 blur-3xl"
          />
          <div className="relative grid items-end gap-8 lg:grid-cols-2">
            <div>
              <h2
                id="cta-band-title"
                className="text-2xl font-bold md:text-3xl"
              >
                {title}
              </h2>
              <p className="text-band-muted mt-4 max-w-lg">{sub}</p>
            </div>
            <AnalysisForm location={location} stage={stage} onBand />
          </div>
        </div>
      </Container>
    </section>
  );
}
