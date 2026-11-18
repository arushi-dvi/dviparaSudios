import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export function Container({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn("mx-auto w-full max-w-[1200px] px-4 sm:px-6", className)}
    >
      {children}
    </div>
  );
}

export function Section({
  children,
  className,
  id,
  tone = "default",
  labelledBy,
}: {
  children: ReactNode;
  className?: string;
  id?: string;
  tone?: "default" | "muted" | "band";
  labelledBy?: string;
}) {
  const tones = {
    default: "",
    muted: "bg-surface-2",
    band: "bg-band text-on-band",
  };
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={cn("scroll-mt-24 py-16 md:py-24", tones[tone], className)}
    >
      <Container>{children}</Container>
    </section>
  );
}

/** True when the caller passed its own utility with this prefix, e.g. hasUtility(cls, "bg-"). */
const hasUtility = (className: string | undefined, prefix: string) =>
  !!className
    ?.split(/\s+/)
    .some(
      (c) => c.startsWith(prefix) && !/^text-(sm|base|lg|xl|\dxl)$/.test(c),
    );

export function Eyebrow({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <p
      className={cn(
        "text-sm font-bold tracking-[0.12em] uppercase",
        !hasUtility(className, "text-") && "text-primary",
        className,
      )}
    >
      {children}
    </p>
  );
}

export function SectionHeader({
  eyebrow,
  title,
  sub,
  id,
  align = "left",
  onBand,
}: {
  eyebrow?: string;
  title: ReactNode;
  sub?: ReactNode;
  id?: string;
  align?: "left" | "center";
  onBand?: boolean;
}) {
  return (
    <div
      className={cn(
        "mb-10 max-w-2xl md:mb-14",
        align === "center" && "mx-auto text-center",
      )}
    >
      {eyebrow && (
        <Eyebrow className={cn("mb-3", onBand && "text-band-muted")}>
          {eyebrow}
        </Eyebrow>
      )}
      <h2 id={id} className="text-2xl font-bold md:text-3xl">
        {title}
      </h2>
      {sub && (
        <p
          className={cn(
            "mt-4 text-lg",
            onBand ? "text-band-muted" : "text-muted",
          )}
        >
          {sub}
        </p>
      )}
    </div>
  );
}

export function Card({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "rounded-card border-line shadow-card border p-6",
        !hasUtility(className, "bg-") && "bg-surface",
        className,
      )}
    >
      {children}
    </div>
  );
}

/** Visible marker for content the team still has to supply. Never ship one unknowingly (E16 greps for these). */
export function Placeholder({ children }: { children: ReactNode }) {
  return (
    <span
      data-placeholder
      className="border-accent text-muted inline-block rounded-md border border-dashed px-2 py-0.5 text-sm font-bold"
    >
      [PLACEHOLDER: {children}]
    </span>
  );
}
