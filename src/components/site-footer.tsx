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
import { useSiteConfig } from "@/components/site-config";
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
  const config = useSiteConfig();
  const brand = config.siteName || copy.brandMark;
  const email = config.contactEmail || CONTACT.email;
  const phone = config.contactPhone || CONTACT.phoneDisplay;
  const phoneTel = config.contactPhone ? config.contactPhone.replace(/[^\d+]/g, "") : CONTACT.phoneTel;
  const pages = (config.content ?? []).filter((page) => page.kind === "page");

  return (
    <footer className="mt-auto border-t border-[var(--jade)]/10 bg-[var(--jade-deep)] text-white">
      <div className="h-px bg-[linear-gradient(90deg,var(--lantern),color-mix(in_oklab,var(--lagoon)_35%,transparent)_42%,transparent_78%)]" />
      <div
        className={cn(
          avPageClass,
          "grid items-start gap-5 py-5 md:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)_minmax(0,1.15fr)] md:gap-8 md:py-8",
        )}
      >
        <div className="max-w-sm">
          <p className="font-[family-name:var(--font-display),family-name:var(--font-myanmar)] text-lg leading-none md:text-xl">
            {brand}
          </p>
          <p className="mt-1.5 line-clamp-2 text-sm leading-snug text-white/75 md:mt-2 md:line-clamp-none md:leading-relaxed">
            {config.siteDescription || tx(copy.footerTagline)}
          </p>
        </div>

        <div className="text-center md:text-left">
          <p className="text-[11px] font-semibold tracking-[0.14em] text-[var(--lantern-on-dark)] uppercase">
            {tx(copy.footerExplore)}
          </p>
          <nav className="mt-2 grid grid-cols-2 gap-x-3 gap-y-1.5 text-[13px] text-white/85 md:mt-2.5 md:gap-y-1.5 md:text-sm md:text-left">
            {EXPLORE_LINKS.map(({ href, labelKey, icon: Icon }) => (
              <Link
                key={href}
                href={href}
                className="inline-flex min-h-8 items-center justify-center gap-1.5 rounded-md transition-colors hover:text-white md:min-h-8 md:justify-start md:gap-2"
              >
                <Icon
                  className="size-3.5 shrink-0 text-[var(--lantern-on-dark)]"
                  aria-hidden
                />
                <span className="leading-snug">{tx(copy[labelKey])}</span>
              </Link>
            ))}
            {pages.map((page) => (
              <Link
                key={page.id}
                href={`/pages/${page.id}`}
                className="inline-flex min-h-8 items-center justify-center gap-1.5 rounded-md transition-colors hover:text-white md:justify-start md:gap-2"
              >
                <FileText className="size-3.5 shrink-0 text-[var(--lantern-on-dark)]" aria-hidden />
                <span className="leading-snug">{page.title}</span>
              </Link>
            ))}
          </nav>
        </div>

        <div>
          <p className="text-[11px] font-semibold tracking-[0.14em] text-[var(--lantern-on-dark)] uppercase">
            {tx(copy.footerContact)}
          </p>
          <p className="mt-2.5 hidden text-sm leading-relaxed text-white/70 md:mt-3 md:block">
            {tx(copy.footerContactHint)}
          </p>

          <ul className="mt-3 space-y-3 text-[13px] text-white/85 md:mt-4 md:space-y-3.5 md:text-sm">
            <li className="flex items-center gap-2.5 md:gap-3">
              <Mail className="size-3.5 shrink-0 text-[var(--lantern-on-dark)] md:size-4" aria-hidden />
              <a href={`mailto:${email}`} className="min-w-0 truncate hover:text-white">
                {email}
              </a>
            </li>
            <li className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
              <Phone className="size-3.5 shrink-0 text-[var(--lantern-on-dark)] md:size-4" aria-hidden />
              <a href={`tel:${phoneTel}`} className="hover:text-white">
                {phone}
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
            <li className="flex items-center gap-2.5 md:gap-3">
              <MessageCircle
                className="size-3.5 shrink-0 text-[var(--lantern-on-dark)] md:size-4"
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
            <li className="flex items-start gap-2.5 md:gap-3">
              <MapPin className="mt-0.5 size-3.5 shrink-0 text-[var(--lantern-on-dark)] md:size-4" aria-hidden />
              <p className="leading-relaxed">{config.contactAddress || tx(copy.footerAddressValue)}</p>
            </li>
            <li className="flex items-start gap-2.5 md:gap-3">
              <Clock className="mt-0.5 size-3.5 shrink-0 text-[var(--lantern-on-dark)] md:size-4" aria-hidden />
              <p className="leading-relaxed">{tx(copy.footerHoursValue)}</p>
            </li>
          </ul>

          <Link
            href="/booking"
            className="mt-5 inline-flex h-9 items-center rounded-full bg-white/10 px-3.5 text-[13px] font-medium text-white ring-1 ring-white/20 transition hover:bg-white/15 md:mt-6 md:h-10 md:px-4 md:text-sm"
          >
            {tx(copy.footerInquiryCta)}
          </Link>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div
          className={cn(
            avPageClass,
            "flex flex-col gap-1.5 py-2.5 text-[11px] text-white/70 md:flex-row md:items-center md:justify-between md:gap-2 md:py-3 md:text-xs",
          )}
        >
          <p>
            © 2026 {brand}. {tx(copy.footerRights)}
          </p>
          {/* Desktop only — terms/privacy/email already listed above on mobile */}
          <div className="hidden flex-wrap items-center gap-x-5 gap-y-2 md:flex">
            <Link href="/terms" className="hover:text-white">
              {tx(copy.footerTerms)}
            </Link>
            <Link href="/privacy" className="hover:text-white">
              {tx(copy.footerPrivacy)}
            </Link>
            <a href={`mailto:${email}`} className="hover:text-white">
              {email}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
