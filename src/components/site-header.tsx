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
  ];

  const featureLinks = [
    { href: "/packages", label: tx(copy.navPackages), icon: Layers },
    { href: "/plan", label: tx(copy.navPlan), icon: Sparkles },
  ] as const;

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

  const navLinkClass = (active: boolean) =>
    cn(
      "inline-flex h-9 items-center rounded-full px-3 text-[13px] font-medium tracking-[0.01em] transition-colors",
      solid
        ? active
          ? "bg-[var(--jade)]/12 text-[var(--jade-deep)]"
          : "text-[var(--ink-soft)] hover:bg-[var(--jade)]/8 hover:text-[var(--jade-deep)]"
        : active
          ? "bg-white/18 text-white"
          : "text-white/78 hover:bg-white/10 hover:text-white",
    );

  function renderSavedLink() {
    const active = isActive("/saved");
    return (
      <Link
        href="/saved"
        aria-label={`${tx(copy.navSaved)}${saved.length ? ` (${saved.length})` : ""}`}
        className={cn(
          "relative flex size-8 items-center justify-center rounded-full transition-colors md:size-9",
          solid
            ? active
              ? "bg-[var(--jade)]/15 text-[var(--jade-deep)]"
              : "text-[var(--ink-soft)] hover:bg-[var(--jade)]/10 hover:text-[var(--jade-deep)]"
            : active
              ? "bg-white/20 text-white"
              : "text-white/85 hover:bg-white/10 hover:text-white",
        )}
      >
        <Heart className="size-4 md:size-[1.05rem]" aria-hidden />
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
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-3 px-4 md:h-[3.75rem] md:px-6 xl:max-w-7xl">
        <Link
          href="/"
          className={cn(
            "inline-flex min-w-0 shrink-0 items-center gap-2 whitespace-nowrap font-[family-name:var(--font-display),family-name:var(--font-myanmar)] text-[1.35rem] leading-none tracking-tight md:text-[1.55rem]",
            solid ? "text-[var(--jade-deep)]" : "text-white drop-shadow-sm",
          )}
        >
          <BrandMark
            size={28}
            tone={solid ? "color" : "onDark"}
            priority
            className={cn("shrink-0", !solid && "drop-shadow-sm")}
          />
          <span className="hidden truncate min-[420px]:inline">{copy.brandMark}</span>
        </Link>

        {/* Desktop / tablet: full nav · Mobile: bottom tabs handle primary links */}
        <nav
          className="hidden min-w-0 items-center gap-1 md:flex"
          aria-label="Primary"
        >
          <div className="flex items-center gap-0.5">
            {primaryLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={navLinkClass(isActive(link.href))}
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div
            className={cn(
              "mx-1.5 flex items-center gap-1 rounded-full p-0.5",
              solid
                ? "bg-[var(--bay-wash)]/80 ring-1 ring-[var(--lagoon)]/15"
                : "bg-white/10 ring-1 ring-white/20 backdrop-blur-sm",
            )}
          >
            {featureLinks.map((link) => {
              const active = isActive(link.href);
              const Icon = link.icon;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "inline-flex h-8 items-center gap-1.5 rounded-full px-2.5 text-[13px] font-semibold tracking-[0.01em] transition-colors",
                    solid
                      ? active
                        ? "bg-white text-[var(--jade-deep)] shadow-sm"
                        : "text-[var(--jade-deep)] hover:bg-white/70"
                      : active
                        ? "bg-white text-[var(--jade-deep)] shadow-sm"
                        : "text-white hover:bg-white/15",
                  )}
                >
                  <Icon className="size-3.5 shrink-0 opacity-90" aria-hidden />
                  <span className="whitespace-nowrap">{link.label}</span>
                </Link>
              );
            })}
          </div>

          <Link
            href="/booking"
            className={navLinkClass(isActive("/booking"))}
          >
            {tx(copy.navBooking)}
          </Link>

          <div
            className={cn(
              "ml-1 flex items-center gap-0.5 border-l pl-2",
              solid ? "border-[var(--ink-soft)]/15" : "border-white/20",
            )}
          >
            {renderSavedLink()}
            {user ? (
              <Link
                href="/account"
                aria-label={tx(copy.navAccount)}
                className={cn(
                  "flex size-9 items-center justify-center rounded-full transition-colors",
                  solid
                    ? isActive("/account")
                      ? "bg-[var(--jade)]/15 text-[var(--jade-deep)]"
                      : "text-[var(--ink-soft)] hover:bg-[var(--jade)]/10 hover:text-[var(--jade-deep)]"
                    : isActive("/account")
                      ? "bg-white/20 text-white"
                      : "text-white/85 hover:bg-white/10 hover:text-white",
                )}
              >
                <UserRound className="size-[1.05rem]" aria-hidden />
              </Link>
            ) : (
              <button
                type="button"
                aria-label={tx(copy.navSignIn)}
                onClick={() => openAuth("login")}
                className={cn(
                  "flex size-9 items-center justify-center rounded-full transition-colors",
                  solid
                    ? "text-[var(--ink-soft)] hover:bg-[var(--jade)]/10 hover:text-[var(--jade-deep)]"
                    : "text-white/85 hover:bg-white/10 hover:text-white",
                )}
              >
                <UserRound className="size-[1.05rem]" aria-hidden />
              </button>
            )}
            <CurrencyToggle
              tone={solid ? "light" : "hero"}
              className="ml-0.5 hidden lg:inline-flex"
            />
            <LanguageToggle
              tone={solid ? "light" : "hero"}
              className="ml-0.5"
            />
          </div>
        </nav>

        <div className="flex min-w-0 shrink-0 items-center gap-1 md:hidden">
          {renderSavedLink()}
          {user ? (
            <Link
              href="/account"
              aria-label={tx(copy.navAccount)}
              className={cn(
                "flex size-8 items-center justify-center rounded-full",
                solid ? "text-[var(--jade-deep)]" : "text-white",
              )}
            >
              <UserRound className="size-4" aria-hidden />
            </Link>
          ) : (
            <button
              type="button"
              aria-label={tx(copy.navSignIn)}
              onClick={() => openAuth("login")}
              className={cn(
                "flex size-8 items-center justify-center rounded-full",
                solid ? "text-[var(--jade-deep)]" : "text-white",
              )}
            >
              <UserRound className="size-4" aria-hidden />
            </button>
          )}
          <CurrencyToggle compact tone={solid ? "light" : "hero"} />
          <LanguageToggle compact tone={solid ? "light" : "hero"} />
        </div>
      </div>
    </header>
  );
}
