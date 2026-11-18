"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";
import { mainNav, type NavGroup, type NavLink } from "@/content/navigation";
import { buttonClass } from "@/components/ui/Button";
import { cn } from "@/lib/cn";
import { Logo } from "./Logo";
import { ThemeToggle } from "./ThemeToggle";

function MenuLink({
  link,
  onNavigate,
}: {
  link: NavLink;
  onNavigate: () => void;
}) {
  const inner = (
    <>
      <span className="text-ink flex items-center gap-1 font-bold">
        {link.label}
        {link.external && <ArrowUpRight aria-hidden className="size-3.5" />}
      </span>
      {link.description && (
        <span className="text-muted mt-0.5 block text-sm">
          {link.description}
        </span>
      )}
    </>
  );
  const cls = "block rounded-lg p-3 transition-colors hover:bg-surface-2";
  return link.external ? (
    <a
      href={link.href}
      target="_blank"
      rel="noopener noreferrer"
      className={cls}
      onClick={onNavigate}
    >
      {inner}
    </a>
  ) : (
    <Link href={link.href} className={cls} onClick={onNavigate}>
      {inner}
    </Link>
  );
}

function DesktopGroup({
  group,
  open,
  setOpen,
  close,
}: {
  group: NavGroup;
  open: boolean;
  setOpen: (v: boolean) => void;
  close: () => void;
}) {
  const btn = useRef<HTMLButtonElement>(null);
  const id = `menu-${group.label.toLowerCase()}`;

  if (group.columns.length === 0) {
    return (
      <li>
        <Link
          href={group.href}
          className="hover:text-primary flex min-h-11 items-center rounded-full px-3 font-bold"
        >
          {group.label}
        </Link>
      </li>
    );
  }

  return (
    <li
      onKeyDown={(e) => {
        if (e.key === "Escape" && open) {
          setOpen(false);
          btn.current?.focus();
        }
      }}
    >
      <button
        ref={btn}
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen(!open)}
        className={cn(
          "hover:text-primary flex min-h-11 items-center gap-1 rounded-full px-3 font-bold transition-colors",
          open && "text-primary",
        )}
      >
        {group.label}
        <ChevronDown
          aria-hidden
          className={cn("size-4 transition-transform", open && "rotate-180")}
        />
      </button>
      <div
        id={id}
        hidden={!open}
        className="border-line bg-surface shadow-card absolute inset-x-0 top-full border-b"
      >
        <div className="mx-auto grid max-w-[1200px] gap-8 px-6 py-6 md:grid-cols-[1fr_auto]">
          <div
            className={cn(
              "grid gap-6",
              group.columns.length > 1 ? "grid-cols-2" : "",
            )}
          >
            {group.columns.map((col, i) => (
              <div key={i}>
                {col.heading && (
                  <p className="text-muted mb-1 px-3 text-sm font-bold tracking-[0.12em] uppercase">
                    {col.heading}
                  </p>
                )}
                <ul
                  className={cn(
                    "grid gap-1",
                    col.links.length > 4 &&
                      group.columns.length === 1 &&
                      "grid-cols-2",
                  )}
                >
                  {col.links.map((l) => (
                    <li key={l.href}>
                      <MenuLink link={l} onNavigate={close} />
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="rounded-card bg-soft hidden w-64 p-5 md:block">
            <p className="font-bold">Not sure where to start?</p>
            <p className="text-muted mt-1 text-sm">
              Get a free AI growth analysis of your site, reviewed by a
              strategist.
            </p>
            <Link
              href="/free-growth-analysis/"
              onClick={close}
              className={cn(buttonClass("primary"), "mt-4 w-full")}
            >
              Free growth analysis
            </Link>
          </div>
        </div>
      </div>
    </li>
  );
}

export function Header() {
  const [openGroup, setOpenGroup] = useState<string | null>(null);
  const [drawer, setDrawer] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [drawerTop, setDrawerTop] = useState(72);
  const headerRef = useRef<HTMLElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);
  const burgerRef = useRef<HTMLButtonElement>(null);

  const closeAll = useCallback(() => {
    setOpenGroup(null);
    setDrawer(false);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the desktop menu on outside click
  useEffect(() => {
    if (!openGroup) return;
    const onClick = (e: MouseEvent) => {
      if (!headerRef.current?.contains(e.target as Node)) setOpenGroup(null);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [openGroup]);

  // Mobile drawer: lock scroll, trap focus, close on Escape
  useEffect(() => {
    if (!drawer) return;
    const burger = burgerRef.current;
    document.body.style.overflow = "hidden";
    const el = drawerRef.current;
    const focusables = () =>
      Array.from(
        el?.querySelectorAll<HTMLElement>("a, button, summary") ?? [],
      ).filter((n) => n.offsetParent);
    focusables()[0]?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setDrawer(false);
      if (e.key !== "Tab") return;
      const f = focusables();
      if (!f.length) return;
      const first = f[0];
      const last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKey);
      burger?.focus();
    };
  }, [drawer]);

  return (
    <header
      ref={headerRef}
      className={cn(
        "bg-canvas/95 sticky top-0 z-40 border-b backdrop-blur transition-[border-color] duration-200",
        scrolled || openGroup ? "border-line" : "border-transparent",
      )}
    >
      <div
        className={cn(
          "mx-auto flex max-w-[1200px] items-center gap-4 px-4 transition-[height] duration-200 sm:px-6",
          scrolled ? "h-15" : "h-18",
        )}
      >
        <Logo />

        <nav aria-label="Main" className="ml-4 hidden xl:block">
          <ul className="flex items-center">
            {mainNav.map((g) => (
              <DesktopGroup
                key={g.label}
                group={g}
                open={openGroup === g.label}
                setOpen={(v) => setOpenGroup(v ? g.label : null)}
                close={closeAll}
              />
            ))}
          </ul>
        </nav>

        <div className="ml-auto flex items-center gap-1 sm:gap-2">
          <ThemeToggle />
          <Link
            href="/book-a-call/"
            className="text-primary hidden px-3 font-bold whitespace-nowrap hover:underline 2xl:inline"
          >
            Book a call
          </Link>
          <Link
            href="/free-growth-analysis/"
            className={cn(buttonClass("primary"), "max-sm:hidden")}
          >
            Free growth analysis
          </Link>
          <button
            ref={burgerRef}
            type="button"
            className="hover:bg-surface-2 grid size-11 place-items-center rounded-full xl:hidden"
            aria-expanded={drawer}
            aria-controls="mobile-menu"
            aria-label={drawer ? "Close menu" : "Open menu"}
            onClick={() => {
              setDrawerTop(
                headerRef.current?.getBoundingClientRect().bottom ?? 72,
              );
              setDrawer((d) => !d);
            }}
          >
            {drawer ? (
              <X aria-hidden className="size-6" />
            ) : (
              <Menu aria-hidden className="size-6" />
            )}
          </button>
        </div>
      </div>

      {/* Portalled to <body>: the header's backdrop-blur would otherwise trap position:fixed inside it */}
      {drawer &&
        createPortal(
          <div
            id="mobile-menu"
            ref={drawerRef}
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            className="bg-canvas fixed inset-x-0 bottom-0 z-50 flex flex-col xl:hidden"
            style={{ top: drawerTop }}
          >
            <nav
              aria-label="Mobile"
              className="flex-1 overflow-y-auto px-4 py-2"
            >
              <ul className="divide-line divide-y">
                {mainNav.map((g) =>
                  g.columns.length === 0 ? (
                    <li key={g.label}>
                      <Link
                        href={g.href}
                        onClick={closeAll}
                        className="flex min-h-14 items-center text-lg font-bold"
                      >
                        {g.label}
                      </Link>
                    </li>
                  ) : (
                    <li key={g.label}>
                      <details className="group">
                        <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between text-lg font-bold [&::-webkit-details-marker]:hidden">
                          {g.label}
                          <ChevronDown
                            aria-hidden
                            className="size-5 transition-transform group-open:rotate-180"
                          />
                        </summary>
                        <div className="pb-3">
                          {g.columns.map((col, i) => (
                            <div key={i}>
                              {col.heading && (
                                <p className="text-muted px-3 pt-2 text-sm font-bold tracking-[0.12em] uppercase">
                                  {col.heading}
                                </p>
                              )}
                              <ul>
                                {col.links.map((l) => (
                                  <li key={l.href}>
                                    <MenuLink link={l} onNavigate={closeAll} />
                                  </li>
                                ))}
                              </ul>
                            </div>
                          ))}
                        </div>
                      </details>
                    </li>
                  ),
                )}
                <li>
                  <Link
                    href="/book-a-call/"
                    onClick={closeAll}
                    className="flex min-h-14 items-center text-lg font-bold"
                  >
                    Book a call
                  </Link>
                </li>
              </ul>
            </nav>
            <div className="border-line border-t p-4">
              <Link
                href="/free-growth-analysis/"
                onClick={closeAll}
                className={cn(buttonClass("primary", "lg"), "w-full")}
              >
                Get my free growth analysis
              </Link>
            </div>
          </div>,
          document.body,
        )}
    </header>
  );
}
