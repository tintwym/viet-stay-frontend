"use client";

import { useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { FadeIn } from "@/components/fade-in";
import { useDarkHeroHeader } from "@/components/header-surface";
import { ItineraryTimeline } from "@/components/itinerary-timeline";
import { useFormatPrice } from "@/components/currency-provider";
import { useLocale } from "@/components/locale-provider";
import { MobileStickyCta } from "@/components/mobile-sticky-cta";
import { avPageClass } from "@/components/page-container";
import { PriceAlertButton } from "@/components/price-alert-button";
import { SaveButton } from "@/components/save-button";
import { TourDeparturesList } from "@/components/tour-departures-list";
import { WhatsAppCta } from "@/components/whatsapp-cta";
import { useGuestSession } from "@/lib/auth";
import { trackBrowse } from "@/lib/api";
import type { Tour } from "@/lib/types";
import { cn } from "@/lib/utils";

export function TourDetail({ tour }: { tour: Tour }) {
  const { copy, tx } = useLocale();
  const { user } = useGuestSession();
  const formatPrice = useFormatPrice();
  useDarkHeroHeader();
  const bookingHref = `/booking?for=tour:${tour.slug}`;
  const daysLabel = tx(tour.days === 1 ? copy.dayOne : copy.days);
  const priceMeta = `${tour.days} ${daysLabel} · ${tx(copy.from)} ${formatPrice(tour.priceFromUsd)}${tx(copy.perPerson)}`;

  useEffect(() => {
    if (!user) return;
    void trackBrowse("tour", tour.slug);
  }, [user, tour.slug]);

  return (
    <>
      <section className="relative min-h-[52vh] overflow-hidden sm:min-h-[58vh]">
        <Image
          src={tour.image}
          alt={tx(tour.imageAlt)}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="av-hero-scrim absolute inset-0" />
        <div className="av-hero-scrim-edge absolute inset-0" />
        <div className={cn(avPageClass, "animate-mist-reveal relative flex min-h-[52vh] flex-col justify-end pb-12 pt-28 sm:min-h-[58vh] sm:pb-16")}>
          <Link
            href="/tours"
            className="av-photo-card-muted mb-4 w-fit text-sm hover:text-white"
          >
            ← {tx(copy.backToTours)}
          </Link>
          <p className="av-hero-eyebrow text-xs font-semibold tracking-[0.14em] uppercase">
            {tx(tour.region)}
          </p>
          <h1 className="av-hero-title mt-2 max-w-3xl font-[family-name:var(--font-display),family-name:var(--font-myanmar)] text-[2rem] leading-[1.28] [overflow-wrap:anywhere] sm:text-5xl sm:leading-[1.1]">
            {tx(tour.title)}
          </h1>
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <SaveButton
              itemKey={`tour:${tour.slug}`}
              label={tx(tour.title)}
              variant="inline"
              className="border-white/30 bg-white/15 text-white backdrop-blur hover:bg-white/25"
            />
            <PriceAlertButton kind="tour" slug={tour.slug} />
          </div>
        </div>
      </section>

      <div className="border-y border-[var(--jade)]/10 bg-[linear-gradient(90deg,color-mix(in_oklab,var(--mist)_90%,white),color-mix(in_oklab,var(--lagoon)_10%,var(--mist)))]">
        <div className={cn(avPageClass, "py-8")}>
          <FadeIn>
            <p className="text-xs font-semibold tracking-[0.14em] text-[var(--lantern)] uppercase">
              {tx(copy.editorialAtmosphere)}
            </p>
            <blockquote className="mt-3 max-w-3xl font-[family-name:var(--font-display),family-name:var(--font-myanmar)] text-2xl leading-snug text-[var(--jade-deep)] sm:text-3xl">
              {tx(tour.summary)}
            </blockquote>
            {tour.seasonNote ? (
              <div className="mt-6 max-w-2xl rounded-2xl border border-[var(--jade)]/15 bg-white/60 px-4 py-3 text-sm leading-relaxed text-[var(--ink-soft)] backdrop-blur-sm">
                <p className="text-xs font-semibold tracking-wide text-[var(--lantern)] uppercase">
                  {tx(copy.seasonNoteTitle)}
                </p>
                <p className="mt-1">{tx(tour.seasonNote)}</p>
              </div>
            ) : null}
          </FadeIn>
        </div>
      </div>

      <section className={cn(avPageClass, "py-12 sm:py-16")}>
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_15rem_minmax(0,22rem)]">
          <div>
            <FadeIn>
              <p className="text-sm font-medium tracking-wide text-[var(--jade-deep)]">
                {tour.days} {daysLabel} · {tx(copy.from)} {formatPrice(tour.priceFromUsd)}
                {tx(copy.perPerson)}
              </p>
              <p className="mt-3 text-xs text-[var(--ink-soft)]">{tx(copy.itinerarySupport)}</p>
            </FadeIn>

            <FadeIn className="mt-12" delayMs={80}>
              <h2 className="font-[family-name:var(--font-display),family-name:var(--font-myanmar)] text-3xl text-[var(--ink)]">
                {tx(copy.itinerary)}
              </h2>
              <p className="mt-2 text-sm text-[var(--ink-soft)]">
                {tx(copy.itinerarySupport)}
              </p>
              <div className="mt-8 border-l border-[var(--jade)]/20 pl-6 md:pl-8">
                <ItineraryTimeline days={tour.itinerary} />
              </div>
            </FadeIn>
          </div>

          <div className="hidden lg:block">
            <aside className="sticky top-28 space-y-3 border-l border-[var(--ink-soft)]/12 pl-4">
              {tour.itinerary.map((day) => (
                <p key={day.day} className="text-xs text-[var(--ink-soft)]">
                  <span className="font-semibold text-[var(--jade-deep)]">
                    {tx(copy.days)} {day.day}
                  </span>
                  <br />
                  {tx(day.title)}
                </p>
              ))}
            </aside>
          </div>

          <aside className="h-fit space-y-8 lg:sticky lg:top-28">
            <TourDeparturesList tourSlug={tour.slug} tourDays={tour.days} />
            <FadeIn delayMs={120}>
              <div className="rounded-3xl border border-[var(--ink-soft)]/10 bg-white/80 p-6 backdrop-blur">
                <h2 className="font-[family-name:var(--font-display),family-name:var(--font-myanmar)] text-2xl text-[var(--ink)]">
                  {tx(copy.inclusions)}
                </h2>
                <ul className="mt-4 space-y-3">
                  {tour.inclusions.map((item) => (
                    <li
                      key={item.en}
                      className="flex gap-2 text-sm text-[var(--ink-soft)]"
                    >
                      <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-[var(--jade)]" />
                      {tx(item)}
                    </li>
                  ))}
                </ul>
                <Link
                  href={bookingHref}
                  className="mt-6 inline-flex h-11 w-full items-center justify-center rounded-full bg-[var(--jade)] text-sm font-medium text-white transition hover:bg-[var(--jade-deep)]"
                >
                  {tx(copy.bookThisTour)}
                </Link>
                <div className="mt-3">
                  <WhatsAppCta
                    variant="button"
                    className="w-full"
                    interest="tour"
                    selection={`tour:${tour.slug}`}
                    selectionLabel={tx(tour.title)}
                  />
                </div>
              </div>
            </FadeIn>
          </aside>
        </div>
      </section>

      <MobileStickyCta
        title={tx(tour.title)}
        meta={priceMeta}
        href={bookingHref}
        ctaLabel={tx(copy.bookThisTour)}
      />
    </>
  );
}
