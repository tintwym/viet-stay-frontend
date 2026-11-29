"use client";

import Link from "next/link";
import { useLocale } from "@/components/locale-provider";

export function SiteFooter() {
  const { copy, tx } = useLocale();

  return (
    <footer className="mt-auto border-t border-[var(--jade)]/10 bg-[var(--jade-deep)] text-white">
      <div className="h-1 bg-[linear-gradient(90deg,var(--lantern),transparent_55%)]" />
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10 sm:flex-row sm:items-end sm:justify-between sm:px-6">
        <div className="max-w-md">
          <p className="font-[family-name:var(--font-display)] text-2xl">
            {copy.brandMark}
          </p>
          <p className="mt-2 text-sm leading-relaxed text-white/75">
            {tx(copy.footerTagline)}
          </p>
        </div>
        <div className="flex flex-wrap gap-4 text-sm text-white/75">
          <Link href="/tours" className="hover:text-white">
            {tx(copy.navTours)}
          </Link>
          <Link href="/homestays" className="hover:text-white">
            {tx(copy.navHomestays)}
          </Link>
          <Link href="/plan" className="hover:text-white">
            {tx(copy.navPlan)}
          </Link>
          <Link href="/booking" className="hover:text-white">
            {tx(copy.navBooking)}
          </Link>
        </div>
      </div>
    </footer>
  );
}
