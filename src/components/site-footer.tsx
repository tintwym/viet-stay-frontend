"use client";

import Link from "next/link";
import { useLocale } from "@/components/locale-provider";

export function SiteFooter() {
  const { copy, tx } = useLocale();

  return (
    <footer className="mt-auto border-t border-[var(--ink-soft)]/10 bg-[var(--mist)]">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10 sm:flex-row sm:items-end sm:justify-between sm:px-6">
        <div className="max-w-md">
          <p className="font-[family-name:var(--font-display)] text-2xl text-[var(--jade-deep)]">
            {copy.brandMark}
          </p>
          <p className="mt-2 text-sm leading-relaxed text-[var(--ink-soft)]">
            {tx(copy.footerTagline)}
          </p>
        </div>
        <div className="flex flex-wrap gap-4 text-sm text-[var(--ink-soft)]">
          <Link href="/tours" className="hover:text-[var(--jade-deep)]">
            {tx(copy.navTours)}
          </Link>
          <Link href="/homestays" className="hover:text-[var(--jade-deep)]">
            {tx(copy.navHomestays)}
          </Link>
          <Link href="/plan" className="hover:text-[var(--jade-deep)]">
            {tx(copy.navPlan)}
          </Link>
          <Link href="/booking" className="hover:text-[var(--jade-deep)]">
            {tx(copy.navBooking)}
          </Link>
        </div>
      </div>
    </footer>
  );
}
