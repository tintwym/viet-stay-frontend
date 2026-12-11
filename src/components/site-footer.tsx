"use client";

import Link from "next/link";
import { Mail, MapPin, MessageCircle, Phone, Clock } from "lucide-react";
import { useLocale } from "@/components/locale-provider";
import { CONTACT } from "@/lib/contact";

export function SiteFooter() {
  const { copy, tx } = useLocale();

  return (
    <footer className="mt-auto border-t border-[var(--jade)]/10 bg-[var(--jade-deep)] text-white">
      <div className="h-1 bg-[linear-gradient(90deg,var(--lantern),transparent_55%)]" />
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-8 md:grid-cols-2 md:gap-10 md:px-6 md:py-12 xl:max-w-7xl xl:grid-cols-[1.2fr_0.8fr_1.2fr] xl:gap-12">
        <div className="max-w-md md:col-span-2 xl:col-span-1">
          <p className="font-[family-name:var(--font-display),family-name:var(--font-myanmar)] text-2xl">
            {copy.brandMark}
          </p>
          <p className="mt-2 text-sm leading-relaxed text-white/75">
            {tx(copy.footerTagline)}
          </p>
        </div>

        <div>
          <p className="text-xs font-semibold tracking-[0.16em] text-[var(--lantern)] uppercase">
            {tx(copy.footerExplore)}
          </p>
          <nav className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2 text-sm text-white/80 md:mt-4 md:flex md:flex-col md:gap-2.5">
            <Link href="/tours" className="hover:text-white">
              {tx(copy.navTours)}
            </Link>
            <Link href="/homestays" className="hover:text-white">
              {tx(copy.navHomestays)}
            </Link>
            <Link href="/packages" className="hover:text-white">
              {tx(copy.navPackages)}
            </Link>
            <Link href="/plan" className="hover:text-white">
              {tx(copy.navPlan)}
            </Link>
            <Link href="/booking" className="hover:text-white">
              {tx(copy.navBooking)}
            </Link>
            <Link href="/phrases" className="hover:text-white">
              {tx(copy.phrasesTitle)}
            </Link>
            <Link href="/travel-tips" className="hover:text-white">
              {tx(copy.travelTipsTitle)}
            </Link>
            <Link href="/terms" className="hover:text-white">
              {tx(copy.footerTerms)}
            </Link>
            <Link href="/privacy" className="hover:text-white">
              {tx(copy.footerPrivacy)}
            </Link>
          </nav>
        </div>

        <div>
          <p className="text-xs font-semibold tracking-[0.16em] text-[var(--lantern)] uppercase">
            {tx(copy.footerContact)}
          </p>
          <p className="mt-2 text-sm leading-relaxed text-white/70 md:mt-3">
            {tx(copy.footerContactHint)}
          </p>

          <ul className="mt-4 space-y-2.5 text-sm text-white/85 md:mt-5 md:space-y-3">
            <li className="flex items-center gap-2.5">
              <Mail className="size-4 shrink-0 text-[var(--lantern)]" aria-hidden />
              <a href={`mailto:${CONTACT.email}`} className="min-w-0 truncate hover:text-white">
                {CONTACT.email}
              </a>
            </li>
            <li className="flex flex-wrap items-center gap-x-2 gap-y-1">
              <Phone className="size-4 shrink-0 text-[var(--lantern)]" aria-hidden />
              <a href={`tel:${CONTACT.phoneTel}`} className="hover:text-white">
                {CONTACT.phoneDisplay}
              </a>
              <span className="text-white/35">·</span>
              <a
                href={`https://wa.me/${CONTACT.whatsapp}`}
                target="_blank"
                rel="noreferrer"
                className="hover:text-white"
              >
                {tx(copy.footerWhatsAppLabel)}
              </a>
            </li>
            <li className="flex items-center gap-2.5">
              <MessageCircle
                className="size-4 shrink-0 text-[var(--lantern)]"
                aria-hidden
              />
              <a
                href={`https://t.me/${CONTACT.telegram}`}
                target="_blank"
                rel="noreferrer"
                className="hover:text-white"
              >
                @{CONTACT.telegram}
              </a>
            </li>
            <li className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 size-4 shrink-0 text-[var(--lantern)]" aria-hidden />
              <p>{tx(copy.footerAddressValue)}</p>
            </li>
            <li className="flex items-start gap-2.5">
              <Clock className="mt-0.5 size-4 shrink-0 text-[var(--lantern)]" aria-hidden />
              <p>{tx(copy.footerHoursValue)}</p>
            </li>
          </ul>

          <Link
            href="/booking"
            className="mt-5 inline-flex h-10 items-center rounded-full bg-white/10 px-4 text-sm font-medium text-white ring-1 ring-white/20 transition hover:bg-white/15 md:mt-6"
          >
            {tx(copy.footerInquiryCta)}
          </Link>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-4 text-xs text-white/50 md:flex-row md:items-center md:justify-between md:px-6 xl:max-w-7xl">
          <p>
            © 2026 {copy.brandMark}. {tx(copy.footerRights)}
          </p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <Link href="/terms" className="hover:text-white/80">
              {tx(copy.footerTerms)}
            </Link>
            <Link href="/privacy" className="hover:text-white/80">
              {tx(copy.footerPrivacy)}
            </Link>
            <a href={`mailto:${CONTACT.email}`} className="hover:text-white/80">
              {CONTACT.email}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
