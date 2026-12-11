"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BedDouble, Heart, Home, Map, Sparkles } from "lucide-react";
import { useLocale } from "@/components/locale-provider";
import { useSaved } from "@/lib/saved";
import { cn } from "@/lib/utils";

const TABS = [
  { href: "/", labelKey: "navHome" as const, icon: Home },
  { href: "/tours", labelKey: "navTours" as const, icon: Map },
  { href: "/homestays", labelKey: "navHomestays" as const, icon: BedDouble },
  { href: "/saved", labelKey: "navSaved" as const, icon: Heart },
  { href: "/plan", labelKey: "navPlan" as const, icon: Sparkles },
];

function shouldHideTabBar(pathname: string) {
  // Detail / booking surfaces use a single sticky inquire CTA instead.
  if (pathname.startsWith("/homestays/") && pathname !== "/homestays") return true;
  if (pathname.startsWith("/tours/") && pathname !== "/tours") return true;
  if (pathname.startsWith("/packages/") && pathname !== "/packages") return true;
  if (pathname === "/booking" || pathname.startsWith("/booking/")) return true;
  if (pathname.startsWith("/share/")) return true;
  return false;
}

function isTabActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function MobileTabBar() {
  const pathname = usePathname();
  const { copy, tx } = useLocale();
  const { saved } = useSaved();

  if (shouldHideTabBar(pathname)) return null;

  return (
    <>
      <div
        className="h-[calc(3.75rem+env(safe-area-inset-bottom))] shrink-0 md:hidden"
        aria-hidden
      />
      <nav
        className="fixed inset-x-0 bottom-0 z-40 border-t border-[var(--jade)]/12 bg-[color-mix(in_oklab,var(--mist)_94%,white)]/97 backdrop-blur-md md:hidden pb-[env(safe-area-inset-bottom)]"
        aria-label="Primary"
      >
        <ul className="mx-auto flex max-w-lg items-stretch justify-between px-1">
          {TABS.map((tab) => {
            const active = isTabActive(pathname, tab.href);
            const Icon = tab.icon;
            return (
              <li key={tab.href} className="flex-1">
                <Link
                  href={tab.href}
                  className={cn(
                    "mx-0.5 flex min-h-14 flex-col items-center justify-center gap-0.5 rounded-xl px-1 pt-1.5 text-[10px] font-medium leading-tight transition-colors",
                    active
                      ? "bg-[var(--jade)]/10 text-[var(--jade-deep)]"
                      : "text-[var(--ink-soft)] hover:bg-[var(--jade)]/5 hover:text-[var(--ink)]",
                  )}
                >
                  <span className="relative">
                    <Icon
                      className={cn(
                        "size-5",
                        active ? "stroke-[2.25px]" : "stroke-[1.75px]",
                      )}
                      aria-hidden
                    />
                    {tab.href === "/saved" && saved.length ? (
                      <span className="absolute -top-1 -right-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-[var(--lantern)] px-1 text-[10px] font-semibold text-white tabular-nums shadow-sm">
                        {saved.length}
                      </span>
                    ) : null}
                  </span>
                  <span className="max-w-full truncate px-0.5">
                    {tx(copy[tab.labelKey])}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </>
  );
}
