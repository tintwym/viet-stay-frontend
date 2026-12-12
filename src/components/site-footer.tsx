"use client";

import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import {
  BedDouble,
  ClipboardList,
  Clock,
  FileText,
  Languages,
  Layers,
  Lightbulb,
  Mail,
  Map,
  MapPin,
  MessageCircle,
  Phone,
  Shield,
  Sparkles,
} from "lucide-react";
import { useLocale } from "@/components/locale-provider";
import { CONTACT } from "@/lib/contact";

const EXPLORE_LINKS: {
  href: string;
  labelKey:
    | "navTours"
    | "navHomestays"
    | "navPackages"
    | "navPlan"
    | "navBooking"
    | "phrasesTitle"
    | "travelTipsTitle"
    | "footerTerms"
    | "footerPrivacy";
  icon: LucideIcon;
}[] = [
  { href: "/tours", labelKey: "navTours", icon: Map },
  { href: "/homestays", labelKey: "navHomestays", icon: BedDouble },
  { href: "/packages", labelKey: "navPackages", icon: Layers },
  { href: "/plan", labelKey: "navPlan", icon: Sparkles },
  { href: "/booking", labelKey: "navBooking", icon: ClipboardList },
  { href: "/phrases", labelKey: "phrasesTitle", icon: Languages },
  { href: "/travel-tips", labelKey: "travelTipsTitle", icon: Lightbulb },
  { href: "/terms", labelKey: "footerTerms", icon: FileText },
  { href: "/privacy", labelKey: "footerPrivacy", icon: Shield },
];

export function SiteFooter() {
  const { copy, tx } = useLocale();

  return (
    <footer className="mt-auto border-t border-[var(--jade)]/10 bg-[var(--jade-deep)] text-white">
      <div className="h-1 bg-[linear-gradient(90deg,var(--lantern),transparent_55%)]" />
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-10 md:grid-cols-2 md:gap-12 md:px-6 md:py-14 xl:max-w-7xl xl:grid-cols-3 xl:gap-14">
        <div className="max-w-md md:col-span-2 xl:col-span-1">
          <p className="font-[family-name:var(--font-display),family-name:var(--font-myanmar)] text-2xl">
            {copy.brandMark}
          </p>
          <p className="mt-3 text-sm leading-relaxed text-white/75">
            {tx(copy.footerTagline)}
          </p>
        </div>

        <div>
          <p className="text-xs font-semibold tracking-[0.16em] text-[var(--lantern-on-dark)] uppercase">
            {tx(copy.footerExplore)}
          </p>
          <nav className="mt-4 grid grid-cols-1 gap-3 text-sm text-white/85 sm:grid-cols-2 sm:gap-x-6 sm:gap-y-3">
            {EXPLORE_LINKS.map(({ href, labelKey, icon: Icon }) => (
              <Link
                key={href}
                href={href}
                className="inline-flex min-h-9 items-center gap-2.5 rounded-lg px-1 transition-colors hover:bg-white/5 hover:text-white"
              >
                <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-white/8 ring-1 ring-white/12">
                  <Icon
                    className="size-3.5 text-[var(--lantern-on-dark)]"
                    aria-hidden
                  />
                </span>
                <span className="leading-snug">{tx(copy[labelKey])}</span>
              </Link>
            ))}
          </nav>
        </div>

        <div className="md:col-span-2 xl:col-span-1">
          <p className="text-xs font-semibold tracking-[0.16em] text-[var(--lantern-on-dark)] uppercase">
            {tx(copy.footerContact)}
          </p>
          <p className="mt-3 text-sm leading-relaxed text-white/70">
            {tx(copy.footerContactHint)}
          </p>

          <ul className="mt-5 space-y-3 text-sm text-white/85">
            <li className="flex items-center gap-2.5">
              <Mail className="size-4 shrink-0 text-[var(--lantern-on-dark)]" aria-hidden />
              <a href={`mailto:${CONTACT.email}`} className="min-w-0 truncate hover:text-white">
                {CONTACT.email}
              </a>
            </li>
            <li className="flex flex-wrap items-center gap-x-2 gap-y-1">
              <Phone className="size-4 shrink-0 text-[var(--lantern-on-dark)]" aria-hidden />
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
                className="size-4 shrink-0 text-[var(--lantern-on-dark)]"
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
              <MapPin className="mt-0.5 size-4 shrink-0 text-[var(--lantern-on-dark)]" aria-hidden />
              <p>{tx(copy.footerAddressValue)}</p>
            </li>
            <li className="flex items-start gap-2.5">
              <Clock className="mt-0.5 size-4 shrink-0 text-[var(--lantern-on-dark)]" aria-hidden />
              <p>{tx(copy.footerHoursValue)}</p>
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
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-4 text-xs text-white/70 md:flex-row md:items-center md:justify-between md:px-6 xl:max-w-7xl">
          <p>
            © 2026 {copy.brandMark}. {tx(copy.footerRights)}
          </p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <Link href="/terms" className="hover:text-white">
              {tx(copy.footerTerms)}
            </Link>
            <Link href="/privacy" className="hover:text-white">
              {tx(copy.footerPrivacy)}
            </Link>
            <a href={`mailto:${CONTACT.email}`} className="hover:text-white">
              {CONTACT.email}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
