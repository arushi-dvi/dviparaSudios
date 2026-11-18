import { NewsletterForm } from "@/components/layout/NewsletterForm";

/** Newsletter sign-up block for the blog hub and articles (E12). */
export function NewsletterBlock({ location }: { location: string }) {
  return (
    <div className="bg-band text-on-band rounded-card grid gap-6 p-6 md:p-10 lg:grid-cols-2 lg:items-center">
      <div>
        <h2 className="text-2xl font-bold">The weekly growth note</h2>
        <p className="text-band-muted mt-2">
          One tactic, one teardown, one AI-search insight. Five minutes, every
          week.
        </p>
      </div>
      <NewsletterForm location={location} />
    </div>
  );
}
