"use client";

import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { useLocale } from "@/components/locale-provider";
import { cn } from "@/lib/utils";

/** Home › Section trail shown above a detail page title. */
export function DetailBreadcrumb({
  sectionHref,
  sectionLabel,
  current,
  tone = "dark",
  className,
}: {
  sectionHref: string;
  sectionLabel: string;
  current: string;
  tone?: "dark" | "light";
  className?: string;
}) {
  const { copy, tx } = useLocale();
  const dark = tone === "dark";
  const linkClass = cn(
    "underline-offset-4 hover:underline",
    dark
      ? "av-hero-support text-white/90 hover:text-white"
      : "text-[var(--jade-deep)] hover:text-[var(--jade)]",
  );

  return (
    <nav aria-label={tx(copy.breadcrumbAria)} className={className}>
      <ol className="flex flex-wrap items-center gap-1.5 text-sm font-medium">
        <li>
          <Link href="/" className={linkClass}>
            {tx(copy.navHome)}
          </Link>
        </li>
        <li aria-hidden>
          <ChevronRight
            className={cn("size-4", dark ? "text-white/70" : "text-[var(--ink-soft)]/60")}
          />
        </li>
        <li>
          <Link href={sectionHref} className={linkClass}>
            {sectionLabel}
          </Link>
        </li>
        <li aria-hidden className="hidden sm:block">
          <ChevronRight
            className={cn("size-4", dark ? "text-white/70" : "text-[var(--ink-soft)]/60")}
          />
        </li>
        <li
          aria-current="page"
          className={cn(
            "hidden max-w-[18rem] truncate font-normal sm:block",
            dark ? "av-hero-support opacity-80" : "text-[var(--ink-soft)]",
          )}
        >
          {current}
        </li>
      </ol>
    </nav>
  );
}
