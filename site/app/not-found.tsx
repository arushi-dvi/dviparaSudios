import Link from "next/link";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Layout";

export default function NotFound() {
  return (
    <section className="py-24">
      <Container className="max-w-2xl text-center">
        <p className="text-primary text-sm font-bold tracking-[0.12em] uppercase">
          404
        </p>
        <h1 className="mt-3 text-3xl font-bold md:text-4xl">
          This page doesn&apos;t exist
        </h1>
        <p className="text-muted mt-4 text-lg">
          It may have moved. These are good places to start:
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <ButtonLink href="/free-growth-analysis/">
            Free growth analysis
          </ButtonLink>
          <ButtonLink href="/services/" variant="secondary">
            Services
          </ButtonLink>
        </div>
        <p className="mt-6">
          <Link href="/" className="text-primary font-bold hover:underline">
            Back to home
          </Link>
        </p>
      </Container>
    </section>
  );
}
