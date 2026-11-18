import Link from "next/link";
import type { MDXComponents } from "mdx/types";
import type { ComponentProps } from "react";

// E12: article typography for content/blog/*.mdx. Required by @next/mdx.
function A({ href = "", ...props }: ComponentProps<"a">) {
  const cls = "text-primary font-bold underline underline-offset-2";
  if (href.startsWith("/") || href.startsWith("#"))
    return <Link href={href} className={cls} {...props} />;
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={cls}
      {...props}
    />
  );
}

const components: MDXComponents = {
  h2: (p) => (
    <h2 className="mt-14 mb-4 scroll-mt-28 text-2xl font-bold" {...p} />
  ),
  h3: (p) => (
    <h3 className="mt-10 mb-3 scroll-mt-28 text-xl font-bold" {...p} />
  ),
  p: (p) => <p className="my-5 leading-relaxed" {...p} />,
  ul: (p) => <ul className="my-5 list-disc space-y-2 pl-6" {...p} />,
  ol: (p) => <ol className="my-5 list-decimal space-y-2 pl-6" {...p} />,
  li: (p) => <li className="marker:text-primary pl-1" {...p} />,
  a: A,
  strong: (p) => <strong className="font-bold" {...p} />,
  blockquote: (p) => (
    <blockquote
      className="border-accent text-muted my-6 border-l-2 pl-5 italic"
      {...p}
    />
  ),
  hr: () => <hr className="border-line my-12" />,
  code: (p) => (
    <code
      className="bg-surface-2 rounded px-1.5 py-0.5 font-mono text-[0.9em]"
      {...p}
    />
  ),
  pre: (p) => (
    <pre
      className="bg-surface-2 border-line my-6 overflow-x-auto rounded-xl border p-4 text-sm [&_code]:bg-transparent [&_code]:p-0"
      {...p}
    />
  ),
  table: (p) => (
    <div
      className="rounded-card border-line my-6 overflow-x-auto border"
      role="region"
      tabIndex={0}
    >
      <table
        className="w-full min-w-[520px] border-collapse text-left text-sm"
        {...p}
      />
    </div>
  ),
  th: (p) => (
    <th className="border-line bg-surface-2 border-b p-3 font-bold" {...p} />
  ),
  td: (p) => <td className="border-line border-b p-3 align-top" {...p} />,
};

export function useMDXComponents(): MDXComponents {
  return components;
}
