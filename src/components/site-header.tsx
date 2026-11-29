"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { LanguageToggle } from "@/components/language-toggle";
import { useLocale } from "@/components/locale-provider";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const { copy, tx } = useLocale();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const links = [
    { href: "/", label: tx(copy.navHome) },
    { href: "/tours", label: tx(copy.navTours) },
    { href: "/homestays", label: tx(copy.navHomestays) },
    { href: "/plan", label: tx(copy.navPlan) },
    { href: "/booking", label: tx(copy.navBooking) },
  ];

  // Stay detail and other light-top pages need a solid header from first paint.
  const hasDarkHero =
    pathname === "/" ||
    pathname === "/tours" ||
    pathname === "/homestays" ||
    pathname === "/booking" ||
    pathname === "/plan" ||
    pathname.startsWith("/tours/");
  const solid = scrolled || open || !hasDarkHero;

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-40 transition-[background-color,box-shadow] duration-200",
        solid
          ? "border-b border-[var(--ink-soft)]/10 bg-[var(--mist)]/97 shadow-sm supports-[backdrop-filter]:bg-[var(--mist)]/88 supports-[backdrop-filter]:backdrop-blur-sm"
          : "bg-transparent",
      )}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
        <Link
          href="/"
          className={cn(
            "font-[family-name:var(--font-display),family-name:var(--font-myanmar)] text-2xl tracking-tight sm:text-[1.7rem]",
            solid ? "text-[var(--jade-deep)]" : "text-white drop-shadow-sm",
          )}
        >
          {copy.brandMark}
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {links.map((link) => {
            const active =
              link.href === "/"
                ? pathname === "/"
                : link.href === "/homestays"
                  ? pathname === "/homestays" ||
                    pathname.startsWith("/homestays/")
                  : pathname === link.href ||
                    pathname.startsWith(`${link.href}/`);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "rounded-full px-3 py-1.5 text-sm transition-colors",
                  solid
                    ? active
                      ? "bg-[var(--jade)]/15 text-[var(--jade-deep)]"
                      : "text-[var(--ink-soft)] hover:bg-[var(--jade)]/10 hover:text-[var(--jade-deep)]"
                    : active
                      ? "bg-white/20 text-white"
                      : "text-white/80 hover:bg-white/10 hover:text-white",
                )}
              >
                {link.label}
              </Link>
            );
          })}
          <LanguageToggle
            tone={solid ? "light" : "hero"}
            className="ml-2"
          />
        </nav>

        <div className="flex items-center gap-2 md:hidden">
          <LanguageToggle tone={solid ? "light" : "hero"} />
          <Button
            variant="ghost"
            size="icon"
            className={cn(
              solid
                ? "text-[var(--jade-deep)] hover:bg-[var(--jade)]/10"
                : "text-white drop-shadow-[0_1px_6px_rgba(12,40,34,0.45)] hover:bg-white/15 hover:text-white",
            )}
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label="Menu"
          >
            {open ? <X /> : <Menu />}
          </Button>
        </div>
      </div>

      {open ? (
        <div
          className={cn(
            "mx-4 mb-3 rounded-2xl border p-3 shadow-lg md:hidden",
            solid
              ? "border-[var(--ink-soft)]/15 bg-white"
              : "border-white/15 bg-[var(--jade-deep)]/95 backdrop-blur",
          )}
        >
          <nav className="flex flex-col gap-1">
            {links.map((link) => {
              const active =
                link.href === "/"
                  ? pathname === "/"
                  : link.href === "/homestays"
                    ? pathname === "/homestays" ||
                      pathname.startsWith("/homestays/")
                    : pathname === link.href ||
                      pathname.startsWith(`${link.href}/`);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "rounded-xl px-3 py-2.5 text-sm",
                    solid
                      ? active
                        ? "bg-[var(--jade)]/12 font-medium text-[var(--jade-deep)]"
                        : "text-[var(--ink)] hover:bg-[var(--jade)]/10"
                      : active
                        ? "bg-white/15 font-medium text-white"
                        : "text-white/90 hover:bg-white/10",
                  )}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>
        </div>
      ) : null}
    </header>
  );
}
