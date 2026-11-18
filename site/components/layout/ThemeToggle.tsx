"use client";

import { Moon, Sun } from "lucide-react";

/**
 * Flips between light and dark. The initial theme is set before paint by the
 * inline script in app/layout.tsx, so this component reads the DOM, not React state.
 */
export function ThemeToggle() {
  function toggle() {
    const root = document.documentElement;
    const current =
      root.dataset.theme ??
      (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
    const next = current === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {}
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Toggle dark mode"
      className="text-muted hover:bg-surface-2 hover:text-ink grid size-11 place-items-center rounded-full transition-colors"
    >
      <Sun aria-hidden className="theme-icon-sun size-5" strokeWidth={1.75} />
      <Moon aria-hidden className="theme-icon-moon size-5" strokeWidth={1.75} />
    </button>
  );
}
