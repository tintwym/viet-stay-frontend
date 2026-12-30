"use client";

import Image from "@/components/catalog-image";
import Link from "next/link";
import { DetailBreadcrumb } from "@/components/detail-breadcrumb";
import { ListingExtrasSection } from "@/components/site-config";
import { FadeIn } from "@/components/fade-in";
import { useDarkHeroHeader } from "@/components/header-surface";
import { useFormatPrice } from "@/components/currency-provider";
import { useLocale } from "@/components/locale-provider";
import { MobileStickyCta } from "@/components/mobile-sticky-cta";
import { avPageClass } from "@/components/page-container";
import { SaveButton } from "@/components/save-button";
import { WhatsAppCta } from "@/components/whatsapp-cta";
import { titleCaseEn } from "@/lib/title-case";
import type { TravelPackage } from "@/lib/types";
import { cn } from "@/lib/utils";

export function PackageDetail({
  pkg,
  itemLabels = {},
}: {
  pkg: TravelPackage;
  itemLabels?: Record<string, { en: string; my: string }>;
}) {
  const { locale, copy, tx, txTitle } = useLocale();
  const formatPrice = useFormatPrice();
  useDarkHeroHeader();

  const bookingHref = `/booking?for=package:${pkg.slug}`;
  const inquiryOpen = pkg.inquiryOpen !== false;
  const daysLabel = tx(pkg.daysHint === 1 ? copy.dayOne : copy.days);
  const nightsLabel = tx(pkg.nightsHint === 1 ? copy.nightOne : copy.nights);
  const fromInline = locale === "en" ? tx(copy.from).toLowerCase() : tx(copy.from);
  const priceMeta = `${pkg.daysHint} ${daysLabel} · ${fromInline} ${formatPrice(pkg.priceFromUsd)}`;

  return (
    <>
      <section className="relative min-h-[50vh] overflow-hidden sm:min-h-[56vh]">
        <Image
          src={pkg.image}
          alt={tx(pkg.imageAlt)}
          fill
          priority
          sizes="100vw"
          className="animate-hero-kenburns object-cover"
        />
        <div className="av-hero-scrim absolute inset-0" />
        <div className="av-hero-scrim-edge absolute inset-0" />
        <div className={cn(avPageClass, "animate-mist-reveal relative flex min-h-[50vh] flex-col justify-end pb-12 pt-28 sm:min-h-[56vh] sm:pb-14")}>
          <DetailBreadcrumb
            className="mb-4"
            sectionHref="/packages"
            sectionLabel={tx(copy.navPackages)}
            current={txTitle(pkg.title)}
          />
          <p className="av-hero-eyebrow text-xs font-semibold tracking-[0.14em] uppercase">
            {tx(pkg.region)}
          </p>
          <h1 className="av-hero-title mt-2 max-w-3xl font-[family-name:var(--font-display),family-name:var(--font-myanmar)] text-[2rem] leading-[1.28] [overflow-wrap:anywhere] sm:text-5xl sm:leading-[1.1]">
            {txTitle(pkg.title)}
          </h1>
          <SaveButton
            itemKey={`package:${pkg.slug}`}
            label={txTitle(pkg.title)}
            variant="inline"
            className="mt-4 self-start border-white/30 bg-white/15 text-white backdrop-blur hover:bg-white/25"
          />
        </div>
      </section>

      <div className="border-y border-[var(--jade)]/12 bg-[linear-gradient(90deg,color-mix(in_oklab,var(--mist)_88%,white),color-mix(in_oklab,var(--lagoon)_12%,var(--mist)))]">
        <div className={cn(avPageClass, "py-8")}>
          <div className="max-w-3xl">
          <FadeIn>
            <p className="text-xs font-semibold tracking-[0.14em] text-[var(--lantern)] uppercase">
              {tx(copy.editorialAtmosphere)}
            </p>
            <blockquote className="mt-3 font-[family-name:var(--font-display),family-name:var(--font-myanmar)] text-2xl leading-snug text-[var(--jade-deep)] sm:text-3xl">
              {tx(pkg.pullQuote)}
            </blockquote>
          </FadeIn>
          </div>
        </div>
      </div>

      <section className={cn(avPageClass, "py-12 sm:py-16")}>
        <div className="grid gap-12 lg:grid-cols-[1.4fr_0.8fr]">
          <div>
            <FadeIn>
              <p className="leading-relaxed text-[var(--ink-soft)]">{tx(pkg.summary)}</p>
              <p className="mt-4 text-sm font-medium text-[var(--jade-deep)]">
                {pkg.daysHint} {daysLabel} · {pkg.nightsHint} {nightsLabel} · {fromInline}{" "}
                {formatPrice(pkg.priceFromUsd)}
              </p>
            </FadeIn>

            <FadeIn className="mt-10" delayMs={60}>
              <h2 className="font-[family-name:var(--font-display),family-name:var(--font-myanmar)] text-3xl text-[var(--ink)]">
                {tx(copy.packageIncludes)}
              </h2>
              <ul className="mt-4 space-y-3">
                {pkg.items.map((item) => {
                  const key = `${item.kind}:${item.slug}`;
                  const label = itemLabels[key];
                  return (
                    <li key={`${item.kind}-${item.slug}`} className="flex flex-wrap items-center gap-2">
                      <span className="rounded-full bg-[var(--mist)] px-2.5 py-0.5 text-xs font-medium uppercase tracking-wide text-[var(--jade-deep)]">
                        {tx(item.kind === "homestay" ? copy.packageKindStay : copy.packageKindTour)}
                      </span>
                      <Link
                        href={`/${item.kind === "homestay" ? "homestays" : "tours"}/${item.slug}`}
                        className="text-sm font-medium text-[var(--ink)] underline-offset-4 hover:text-[var(--jade-deep)] hover:underline"
                      >
                        {label
                          ? txTitle(label)
                          : titleCaseEn(item.slug.replace(/-/g, " "))}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </FadeIn>
            <ListingExtrasSection kind="package" slug={pkg.slug} className="mt-12" />
          </div>

          <aside className="h-fit space-y-6 lg:sticky lg:top-28">
            <FadeIn delayMs={100}>
              <div className="rounded-3xl border border-[var(--ink-soft)]/10 bg-white/80 p-6 backdrop-blur">
                <h2 className="font-[family-name:var(--font-display),family-name:var(--font-myanmar)] text-2xl text-[var(--ink)]">
                  {tx(copy.inclusions)}
                </h2>
                <ul className="mt-4 space-y-3">
                  {pkg.highlights.map((item) => (
                    <li key={item.en} className="flex gap-2 text-sm text-[var(--ink-soft)]">
                      <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-[var(--lantern)]" />
                      {tx(item)}
                    </li>
                  ))}
                </ul>
                {inquiryOpen ? (
                  <>
                    <Link
                      href={bookingHref}
                      className="mt-6 inline-flex h-11 w-full items-center justify-center rounded-full bg-[var(--jade)] text-sm font-medium text-white transition hover:bg-[var(--jade-deep)]"
                    >
                      {tx(copy.bookThisPackage)}
                    </Link>
                    <div className="mt-3">
                      <WhatsAppCta
                        variant="button"
                        className="w-full"
                        interest="package"
                        selection={`package:${pkg.slug}`}
                        selectionLabel={txTitle(pkg.title)}
                      />
                    </div>
                  </>
                ) : (
                  <div className="mt-6 rounded-2xl border border-[var(--ink-soft)]/15 bg-[var(--mist)]/80 px-4 py-4 text-sm">
                    <p className="font-semibold text-[var(--jade-deep)]">
                      {tx(copy.packageInquiryClosed)}
                    </p>
                    <p className="mt-2 text-[var(--ink-soft)]">{tx(copy.packageInquiryClosedHint)}</p>
                    <Link
                      href="/packages"
                      className="mt-4 inline-block text-sm font-medium text-[var(--jade)] underline-offset-4 hover:underline"
                    >
                      {tx(copy.backToPackages)} →
                    </Link>
                  </div>
                )}
              </div>
            </FadeIn>
          </aside>
        </div>
      </section>

      <MobileStickyCta
        title={txTitle(pkg.title)}
        meta={
          inquiryOpen ? priceMeta : tx(copy.packageInquiryClosed)
        }
        href={inquiryOpen ? bookingHref : "/packages"}
        ctaLabel={
          inquiryOpen ? tx(copy.bookThisPackage) : tx(copy.backToPackages)
        }
      />
    </>
  );
}