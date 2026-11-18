import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/cn";

type Variant = "primary" | "secondary" | "link" | "on-band";
type Size = "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2 font-bold whitespace-nowrap transition-colors duration-200 disabled:opacity-60 disabled:cursor-not-allowed";

const variants: Record<Variant, string> = {
  primary: "rounded-full bg-accent text-on-accent hover:bg-accent-hover",
  secondary:
    "rounded-full border border-line bg-surface text-ink hover:border-primary hover:text-primary",
  "on-band":
    "rounded-full border border-on-band/30 text-on-band hover:bg-on-band/10",
  link: "text-primary underline-offset-4 hover:underline",
};

const sizes: Record<Size, string> = {
  md: "min-h-11 px-5 text-sm",
  lg: "min-h-12 px-6 text-base",
};

export function buttonClass(variant: Variant = "primary", size: Size = "md") {
  return cn(base, variants[variant], variant !== "link" && sizes[size]);
}

interface ButtonLinkProps {
  href: string;
  variant?: Variant;
  size?: Size;
  children: ReactNode;
  className?: string;
  arrow?: boolean;
}

export function ButtonLink({
  href,
  variant = "primary",
  size = "md",
  children,
  className,
  arrow,
}: ButtonLinkProps) {
  const external = /^https?:\/\//.test(href);
  const Icon = external ? ArrowUpRight : ArrowRight;
  const content = (
    <>
      {children}
      {(arrow || external) && (
        <Icon aria-hidden className="size-4 shrink-0" strokeWidth={2} />
      )}
    </>
  );
  if (external) {
    return (
      <a
        href={href}
        data-cta={variant === "primary" ? "" : undefined}
        target="_blank"
        rel="noopener noreferrer"
        className={cn(buttonClass(variant, size), className)}
      >
        {content}
      </a>
    );
  }
  return (
    <Link
      href={href}
      data-cta={variant === "primary" ? "" : undefined}
      className={cn(buttonClass(variant, size), className)}
    >
      {content}
    </Link>
  );
}

export function Button({
  variant = "primary",
  size = "md",
  className,
  ...props
}: ComponentProps<"button"> & { variant?: Variant; size?: Size }) {
  return (
    <button className={cn(buttonClass(variant, size), className)} {...props} />
  );
}
