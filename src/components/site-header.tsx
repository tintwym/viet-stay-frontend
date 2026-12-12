"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Heart, Layers, Sparkles, UserRound } from "lucide-react";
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
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const primaryLinks = [
    { href: "/", label: tx(copy.navHome) },
    { href: "/tours", label: tx(copy.navTours) },
    { href: "/homestays", label: tx(copy.navHomestays) },
    { href: "/booking", label: tx(copy.navBooking) },
  ];

  const featureLinks = [
    {
      href: "/packages",
      label: tx(copy.navPackages),
      icon: Layers,
    },
    {
      href: "/plan",
      label: tx(copy.navPlan),
      icon: Sparkles,
    },
  ];

  // Photo-hero marketing pages use a transparent white header until scroll.
  // Detail tours/packages opt in via useDarkHeroHeader(); 404s stay solid.
  const hasDarkHero =
    pageDarkHero ||
    pathname === "/" ||
    pathname === "/tours" ||
    pathname === "/homestays" ||
    pathname === "/packages" ||
    pathname === "/booking" ||
    pathname === "/plan" ||
    pathname === "/phrases" ||
    pathname === "/travel-tips" ||
    pathname === "/terms" ||
    pathname === "/privacy" ||
    pathname === "/account" ||
    pathname.startsWith("/share/");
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
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-4 py-3 sm:gap-4 md:px-6 md:py-3.5 xl:max-w-7xl">
        <Link
          href="/"
          className={cn(
            "inline-flex min-w-0 shrink-0 items-center gap-2 whitespace-nowrap font-[family-name:var(--font-display),family-name:var(--font-myanmar)] text-[1.35rem] tracking-tight sm:text-2xl md:text-[1.65rem]",
            solid ? "text-[var(--jade-deep)]" : "text-white drop-shadow-sm",
          )}
        >
          <BrandMark
            size={32}
            tone={solid ? "color" : "onDark"}
            priority
            className={cn("shrink-0", !solid && "drop-shadow-sm")}
          />
          <span className="hidden min-[360px]:inline truncate">{copy.brandMark}</span>
        </Link>

        {/* Desktop / tablet: full nav · Mobile: bottom tabs handle primary links */}
        <nav className="hidden items-center gap-0.5 lg:gap-1 md:flex">
          {primaryLinks.map((link) => {
            const active = isActive(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "rounded-full px-2.5 py-1.5 text-sm transition-colors xl:px-3",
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

          <span
            className={cn(
              "mx-1 hidden h-5 w-px xl:mx-1.5 xl:block",
              solid ? "bg-[var(--ink-soft)]/20" : "bg-white/25",
            )}
            aria-hidden
          />

          {featureLinks.map((link) => {
            const active = isActive(link.href);
            const Icon = link.icon;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1.5 text-sm font-medium transition-colors xl:px-3",
                  solid
                    ? active
                      ? "bg-[var(--lantern)]/18 text-[var(--jade-deep)] ring-1 ring-[var(--lantern)]/35"
                      : "text-[var(--jade-deep)] ring-1 ring-[var(--jade)]/18 hover:bg-[var(--jade)]/8 hover:ring-[var(--jade)]/30"
                    : active
                      ? "bg-white/22 text-white ring-1 ring-white/45"
                      : "text-white ring-1 ring-white/30 hover:bg-white/12 hover:ring-white/50",
                )}
              >
                <Icon className="size-3.5 shrink-0 opacity-90" aria-hidden />
                <span className="whitespace-nowrap">{link.label}</span>
              </Link>
            );
          })}

          {renderSavedLink()}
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

        <div className="flex shrink-0 items-center gap-0.5 md:hidden">
          {renderSavedLink()}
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
