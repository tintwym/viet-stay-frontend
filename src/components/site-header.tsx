"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Heart, UserRound } from "lucide-react";
import { AlertsBell } from "@/components/alerts-bell";
import { useAuthModal } from "@/components/auth-modal";
import { BrandMark } from "@/components/brand-mark";
import { useHeaderSurface } from "@/components/header-surface";
import { CurrencyToggle } from "@/components/currency-toggle";
import { LanguageToggle } from "@/components/language-toggle";
import { useLocale } from "@/components/locale-provider";
import { useGuestSession } from "@/lib/auth";
import { useSaved } from "@/lib/saved";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const { copy, tx } = useLocale();
  const { saved } = useSaved();
  const { user } = useGuestSession();
  const { openAuth } = useAuthModal();
  const { darkHero: pageDarkHero } = useHeaderSurface();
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
    { href: "/packages", label: tx(copy.navPackages) },
    { href: "/plan", label: tx(copy.navPlan) },
    { href: "/booking", label: tx(copy.navBooking) },
  ];

  // Listing/marketing pages with PageHero, plus tour detail (opts in via context).
  // Tour 404 stays solid — it has no dark hero image.
  const hasDarkHero =
    pageDarkHero ||
    pathname === "/" ||
    pathname === "/tours" ||
    pathname === "/homestays" ||
    pathname === "/packages" ||
    pathname === "/booking" ||
    pathname === "/plan" ||
    pathname === "/terms" ||
    pathname === "/privacy" ||
    pathname === "/auth" ||
    pathname === "/account";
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

  function renderSavedLink() {
    const active = isActive("/saved");
    return (
      <Link
        href="/saved"
        aria-label={`${tx(copy.navSaved)}${saved.length ? ` (${saved.length})` : ""}`}
        className={cn(
          "relative ml-1 flex size-9 items-center justify-center rounded-full transition-colors",
          solid
            ? active
              ? "bg-[var(--jade)]/15 text-[var(--jade-deep)]"
              : "text-[var(--ink-soft)] hover:bg-[var(--jade)]/10 hover:text-[var(--jade-deep)]"
            : active
              ? "bg-white/20 text-white"
              : "text-white/85 hover:bg-white/10 hover:text-white",
        )}
      >
        <Heart className="size-[1.1rem]" aria-hidden />
        {saved.length ? (
          <span className="absolute -top-0.5 -right-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[var(--lantern)] px-1 text-[10px] font-semibold text-white tabular-nums shadow-sm">
            {saved.length}
          </span>
        ) : null}
      </Link>
    );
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
            "inline-flex items-center gap-2 font-[family-name:var(--font-display),family-name:var(--font-myanmar)] text-2xl tracking-tight md:text-[1.7rem]",
            solid ? "text-[var(--jade-deep)]" : "text-white drop-shadow-sm",
          )}
        >
          <BrandMark
            size={34}
            tone={solid ? "color" : "onDark"}
            priority
            className={cn(!solid && "drop-shadow-sm")}
          />
          <span>{copy.brandMark}</span>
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
          {renderSavedLink()}
          <div className="ml-1">
            <AlertsBell tone={solid ? "light" : "hero"} />
          </div>
          {user ? (
            <Link
              href="/account"
              aria-label={tx(copy.navAccount)}
              className={cn(
                "relative ml-1 flex size-9 items-center justify-center rounded-full transition-colors",
                solid
                  ? isActive("/account")
                    ? "bg-[var(--jade)]/15 text-[var(--jade-deep)]"
                    : "text-[var(--ink-soft)] hover:bg-[var(--jade)]/10 hover:text-[var(--jade-deep)]"
                  : isActive("/account")
                    ? "bg-white/20 text-white"
                    : "text-white/85 hover:bg-white/10 hover:text-white",
              )}
            >
              <UserRound className="size-[1.1rem]" aria-hidden />
            </Link>
          ) : (
            <button
              type="button"
              aria-label={tx(copy.navSignIn)}
              onClick={() => openAuth("login")}
              className={cn(
                "relative ml-1 flex size-9 items-center justify-center rounded-full transition-colors",
                solid
                  ? "text-[var(--ink-soft)] hover:bg-[var(--jade)]/10 hover:text-[var(--jade-deep)]"
                  : "text-white/85 hover:bg-white/10 hover:text-white",
              )}
            >
              <UserRound className="size-[1.1rem]" aria-hidden />
            </button>
          )}
          <CurrencyToggle
            tone={solid ? "light" : "hero"}
            className="ml-1 hidden lg:inline-flex"
          />
          <LanguageToggle
            tone={solid ? "light" : "hero"}
            className="ml-1"
          />
        </nav>

        <div className="flex items-center gap-1 md:hidden">
          <AlertsBell tone={solid ? "light" : "hero"} />
          {user ? (
            <Link
              href="/account"
              aria-label={tx(copy.navAccount)}
              className={cn(
                "flex size-9 items-center justify-center rounded-full",
                solid ? "text-[var(--jade-deep)]" : "text-white",
              )}
            >
              <UserRound className="size-[1.1rem]" aria-hidden />
            </Link>
          ) : (
            <button
              type="button"
              aria-label={tx(copy.navSignIn)}
              onClick={() => openAuth("login")}
              className={cn(
                "flex size-9 items-center justify-center rounded-full",
                solid ? "text-[var(--jade-deep)]" : "text-white",
              )}
            >
              <UserRound className="size-[1.1rem]" aria-hidden />
            </button>
          )}
          <CurrencyToggle tone={solid ? "light" : "hero"} />
          <LanguageToggle tone={solid ? "light" : "hero"} />
        </div>
      </div>
    </header>
  );
}
