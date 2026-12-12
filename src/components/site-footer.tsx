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
import { avPageClass } from "@/components/page-container";
import { CONTACT } from "@/lib/contact";
import { cn } from "@/lib/utils";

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
      <div className="h-px bg-[linear-gradient(90deg,var(--lantern),color-mix(in_oklab,var(--lagoon)_35%,transparent)_42%,transparent_78%)]" />
      <div className={cn(avPageClass, "grid items-start gap-8 py-7 md:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)_minmax(0,1.15fr)] md:gap-8 md:py-8")}>
        <div className="max-w-sm">
          <p className="font-[family-name:var(--font-display),family-name:var(--font-myanmar)] text-xl leading-none">
            {copy.brandMark}
          </p>
          <p className="mt-2 text-sm leading-relaxed text-white/75">
            {tx(copy.footerTagline)}
          </p>
        </div>

        <div>
          <p className="text-[11px] font-semibold tracking-[0.14em] text-[var(--lantern-on-dark)] uppercase">
            {tx(copy.footerExplore)}
          </p>
          <nav className="mt-2.5 grid grid-cols-2 gap-x-3 gap-y-1.5 text-sm text-white/85">
            {EXPLORE_LINKS.map(({ href, labelKey, icon: Icon }) => (
              <Link
                key={href}
                href={href}
                className="inline-flex min-h-8 items-center gap-2 rounded-md transition-colors hover:text-white"
              >
                <Icon
                  className="size-3.5 shrink-0 text-[var(--lantern-on-dark)]"
                  aria-hidden
                />
                <span className="leading-snug">{tx(copy[labelKey])}</span>
              </Link>
            ))}
          </nav>
        </div>

        <div>
          <p className="text-[11px] font-semibold tracking-[0.14em] text-[var(--lantern-on-dark)] uppercase">
            {tx(copy.footerContact)}
          </p>
          <p className="mt-2 text-sm leading-snug text-white/70">
            {tx(copy.footerContactHint)}
          </p>

          <ul className="mt-3 space-y-2 text-sm text-white/85">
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
            className="mt-4 inline-flex h-9 items-center rounded-full bg-white/10 px-3.5 text-sm font-medium text-white ring-1 ring-white/20 transition hover:bg-white/15"
          >
            {tx(copy.footerInquiryCta)}
          </Link>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className={cn(avPageClass, "flex flex-col gap-2 py-3 text-xs text-white/70 md:flex-row md:items-center md:justify-between")}>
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
