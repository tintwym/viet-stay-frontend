"use client";

import Link from "next/link";
import { Mail, MapPin, MessageCircle, Phone, Clock } from "lucide-react";
import { useLocale } from "@/components/locale-provider";

const CONTACT = {
  email: "hello@anviet.travel",
  phoneDisplay: "+84 905 112 334",
  phoneTel: "+84905112334",
  whatsapp: "84905112334",
  telegram: "anviettravel",
} as const;

export function SiteFooter() {
  const { copy, tx } = useLocale();
  const year = new Date().getFullYear();

  return (
    <footer className="mt-auto border-t border-[var(--jade)]/10 bg-[var(--jade-deep)] text-white">
      <div className="h-1 bg-[linear-gradient(90deg,var(--lantern),transparent_55%)]" />
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-[1.2fr_0.8fr_1.2fr]">
        <div className="max-w-md">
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
          <nav className="mt-4 flex flex-col gap-2.5 text-sm text-white/80">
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
          </nav>
        </div>

        <div>
          <p className="text-xs font-semibold tracking-[0.16em] text-[var(--lantern)] uppercase">
            {tx(copy.footerContact)}
          </p>
          <p className="mt-3 text-sm leading-relaxed text-white/70">
            {tx(copy.footerContactHint)}
          </p>

          <ul className="mt-5 space-y-3 text-sm text-white/85">
            <li className="flex gap-3">
              <Mail className="mt-0.5 size-4 shrink-0 text-[var(--lantern)]" aria-hidden />
              <div>
                <p className="text-xs text-white/55">{tx(copy.footerEmail)}</p>
                <a
                  href={`mailto:${CONTACT.email}`}
                  className="hover:text-white"
                >
                  {CONTACT.email}
                </a>
              </div>
            </li>
            <li className="flex gap-3">
              <Phone className="mt-0.5 size-4 shrink-0 text-[var(--lantern)]" aria-hidden />
              <div>
                <p className="text-xs text-white/55">{tx(copy.footerPhone)}</p>
                <a href={`tel:${CONTACT.phoneTel}`} className="hover:text-white">
                  {CONTACT.phoneDisplay}
                </a>
                <span className="mx-1.5 text-white/35">·</span>
                <a
                  href={`https://wa.me/${CONTACT.whatsapp}`}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-white"
                >
                  WhatsApp
                </a>
              </div>
            </li>
            <li className="flex gap-3">
              <MessageCircle
                className="mt-0.5 size-4 shrink-0 text-[var(--lantern)]"
                aria-hidden
              />
              <div>
                <p className="text-xs text-white/55">{tx(copy.footerTelegram)}</p>
                <a
                  href={`https://t.me/${CONTACT.telegram}`}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-white"
                >
                  @{CONTACT.telegram}
                </a>
              </div>
            </li>
            <li className="flex gap-3">
              <MapPin className="mt-0.5 size-4 shrink-0 text-[var(--lantern)]" aria-hidden />
              <div>
                <p className="text-xs text-white/55">{tx(copy.footerAddress)}</p>
                <p>{tx(copy.footerAddressValue)}</p>
              </div>
            </li>
            <li className="flex gap-3">
              <Clock className="mt-0.5 size-4 shrink-0 text-[var(--lantern)]" aria-hidden />
              <div>
                <p className="text-xs text-white/55">{tx(copy.footerHours)}</p>
                <p>{tx(copy.footerHoursValue)}</p>
              </div>
            </li>
          </ul>

          <Link
            href="/booking"
            className="mt-6 inline-flex h-10 items-center rounded-full bg-white/10 px-4 text-sm font-medium text-white ring-1 ring-white/20 transition hover:bg-white/15"
          >
            {tx(copy.footerInquiryCta)}
          </Link>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-4 text-xs text-white/50 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p>
            © {year} {copy.brandMark}. {tx(copy.footerRights)}
          </p>
          <a href={`mailto:${CONTACT.email}`} className="hover:text-white/80">
            {CONTACT.email}
          </a>
        </div>
      </div>
    </footer>
  );
}
