import type { ReactNode } from "react";
import { PageHeader } from "@/components/sections/PageHeader";
import { Container, Placeholder } from "@/components/ui/Layout";
import { formatDate } from "@/lib/format";

/** Shell for /privacy/, /cookies/ and /terms/ (E13): dates, version, readable width. */
export function LegalPage({
  title,
  crumb,
  updated,
  version,
  intro,
  children,
}: {
  title: string;
  crumb: string;
  updated: string;
  version: string;
  intro: string;
  children: ReactNode;
}) {
  return (
    <>
      <PageHeader crumbs={[{ label: crumb }]} title={title} sub={intro}>
        <p className="text-muted text-sm">
          Last updated{" "}
          <time dateTime={updated} className="text-ink font-bold">
            {formatDate(updated)}
          </time>{" "}
          · Version {version}
        </p>
        <p className="mt-3">
          <Placeholder>
            draft for counsel review, not legal advice. Remove once approved.
          </Placeholder>
        </p>
      </PageHeader>
      <Container className="py-12 md:py-16">
        <div className="max-w-[70ch]">{children}</div>
      </Container>
    </>
  );
}
