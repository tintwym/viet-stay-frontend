"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { LanguageToggle } from "@/components/language-toggle";
import { useLocale } from "@/components/locale-provider";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const { copy, tx } = useLocale();
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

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
  const solid = scrolled || !hasDarkHero;

  function isActive(href: string) {
    if (href === "/") return pathname === "/";
    if (href === "/homestays") {
      return (
        pathname === "/homestays" || pathname.startsWith("/homestays/")
      );
    }
    return pathname === href || pathname.startsWith(`${href}/`);
  }

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-40 transition-[background-color,box-shadow] duration-200",
        solid
          ? "border-b border-[var(--ink-soft)]/10 bg-[var(--mist)]/97 shadow-sm supports-[backdrop-filter]:bg-[var(--mist)]/88 supports-[backdrop-filter]:backdrop-blur-sm"
          : "bg-transparent",
      )}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3.5 md:px-6 md:py-4 xl:max-w-7xl">
        <Link
          href="/"
          className={cn(
            "font-[family-name:var(--font-display),family-name:var(--font-myanmar)] text-2xl tracking-tight md:text-[1.7rem]",
            solid ? "text-[var(--jade-deep)]" : "text-white drop-shadow-sm",
          )}
        >
          {copy.brandMark}
        </Link>

        {/* Desktop / tablet: full nav · Mobile: bottom tabs handle primary links */}
        <nav className="hidden items-center gap-1 md:flex">
          {links.map((link) => {
            const active = isActive(link.href);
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

        <div className="md:hidden">
          <LanguageToggle tone={solid ? "light" : "hero"} />
        </div>
      </div>
    </header>
  );
}
