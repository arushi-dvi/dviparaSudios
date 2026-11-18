"use client";

import { useState } from "react";
import type { Article } from "@/content/types";
import { ArticleCard } from "@/components/ui/Cards";
import { cn } from "@/lib/cn";

/** Category filter for the /blog/ hub (E12). Filters in place, no reload. */
export function BlogGrid({
  articles,
  categories,
}: {
  articles: Article[];
  categories: readonly string[];
}) {
  const [cat, setCat] = useState<string>("All");
  const shown =
    cat === "All" ? articles : articles.filter((a) => a.category === cat);
  return (
    <>
      <div
        role="group"
        aria-label="Filter by topic"
        className="flex flex-wrap gap-2"
      >
        {["All", ...categories].map((c) => (
          <button
            key={c}
            type="button"
            aria-pressed={cat === c}
            onClick={() => setCat(c)}
            className={cn(
              "min-h-11 rounded-full border px-4 text-sm font-bold transition-colors",
              cat === c
                ? "border-primary bg-primary text-on-primary"
                : "border-line bg-surface hover:border-primary hover:text-primary",
            )}
          >
            {c}
          </button>
        ))}
      </div>
      <p className="text-muted mt-6 text-sm" aria-live="polite">
        {shown.length} {shown.length === 1 ? "article" : "articles"}
      </p>
      {shown.length > 0 ? (
        <div className="mt-4 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {shown.map((a) => (
            <ArticleCard key={a.slug} a={a} />
          ))}
        </div>
      ) : (
        <p className="rounded-card border-line bg-surface-2 mt-4 border border-dashed p-8 text-center font-bold">
          New articles on this topic are on the way.
        </p>
      )}
    </>
  );
}
