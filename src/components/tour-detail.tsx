"use client";

import Image from "next/image";
import Link from "next/link";
import { FadeIn } from "@/components/fade-in";
import { useDarkHeroHeader } from "@/components/header-surface";
import { ItineraryTimeline } from "@/components/itinerary-timeline";
import { useLocale } from "@/components/locale-provider";
import { SaveButton } from "@/components/save-button";
import type { Tour } from "@/lib/types";

export function TourDetail({ tour }: { tour: Tour }) {
  const { copy, tx } = useLocale();
  useDarkHeroHeader();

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
        <div className="absolute inset-0 bg-gradient-to-b from-[var(--jade-deep)]/55 via-[var(--jade-deep)]/35 to-[var(--mist)]" />
        <div className="relative mx-auto flex min-h-[52vh] max-w-6xl flex-col justify-end px-4 pb-12 pt-28 sm:min-h-[58vh] sm:px-6 sm:pb-16">
          <Link
            href="/tours"
            className="mb-4 w-fit text-sm text-white/80 hover:text-white"
          >
            ← {tx(copy.backToTours)}
          </Link>
          <p className="text-xs tracking-[0.14em] text-white/75 uppercase">
            {tx(tour.region)}
          </p>
          <h1 className="mt-2 max-w-3xl font-[family-name:var(--font-display),family-name:var(--font-myanmar)] text-4xl text-white sm:text-5xl">
            {tx(tour.title)}
          </h1>
          <SaveButton
            itemKey={`tour:${tour.slug}`}
            label={tx(tour.title)}
            variant="inline"
            className="mt-4 border-white/30 bg-white/15 text-white backdrop-blur hover:bg-white/25"
          />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_0.8fr]">
          <div>
            <FadeIn>
              <p className="leading-relaxed text-[var(--ink-soft)]">
                {tx(tour.summary)}
              </p>
              <p className="mt-4 text-sm font-medium text-[var(--jade-deep)]">
                {tour.days} {tx(copy.days)} · {tx(copy.from)} $
                {tour.priceFromUsd}
                {tx(copy.perPerson)}
              </p>
            </FadeIn>

            <FadeIn className="mt-12" delayMs={80}>
              <h2 className="font-[family-name:var(--font-display),family-name:var(--font-myanmar)] text-3xl text-[var(--ink)]">
                {tx(copy.itinerary)}
              </h2>
              <p className="mt-2 text-sm text-[var(--ink-soft)]">
                {tx(copy.itinerarySupport)}
              </p>
              <div className="mt-8">
                <ItineraryTimeline days={tour.itinerary} />
              </div>
            </FadeIn>
          </div>

          <aside className="h-fit space-y-8 lg:sticky lg:top-8">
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
                  href={`/booking?for=tour:${tour.slug}`}
                  className="mt-6 inline-flex h-11 w-full items-center justify-center rounded-full bg-[var(--jade)] text-sm font-medium text-white transition hover:bg-[var(--jade-deep)]"
                >
                  {tx(copy.bookThisTour)}
                </Link>
              </div>
            </FadeIn>
          </aside>
        </div>
      </section>
    </>
  );
}
