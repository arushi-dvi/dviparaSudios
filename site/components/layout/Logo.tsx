import Link from "next/link";
import { site } from "@/content/site";

/**
 * Draft mark, option A "D monogram" (public/brand/option-a-monogram.svg):
 * a D built from two parts ("dvi" = two). Pending team approval; options B and
 * C are in public/brand/ if another is chosen.
 */
export function LogoMark({
  className = "size-8",
  onBand,
}: {
  className?: string;
  onBand?: boolean;
}) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden className={className}>
      <rect
        x="5"
        y="4"
        width="8"
        height="24"
        rx="4"
        fill={onBand ? "var(--band-text)" : "var(--primary)"}
      />
      <path d="M15 4a12 12 0 0 1 0 24z" fill="var(--accent)" />
    </svg>
  );
}

export function Logo() {
  return (
    <Link
      href="/"
      className="inline-flex shrink-0 items-center gap-2.5 font-bold tracking-tight whitespace-nowrap"
      aria-label={`${site.name} home`}
    >
      <LogoMark />
      <span className="text-lg">
        Dvipara <span className="text-muted">Studios</span>
      </span>
    </Link>
  );
}
