"use client";

import Image from "next/image";
import Link from "next/link";
import { Star } from "lucide-react";
import { FadeIn } from "@/components/fade-in";
import { useLocale } from "@/components/locale-provider";
import { propertyTypeLabel } from "@/lib/i18n";
import type { Homestay } from "@/lib/types";

export function HomestayDetail({ stay }: { stay: Homestay }) {
  const { locale, copy, tx } = useLocale();
  const gallery = stay.photos?.length ? stay.photos : [stay.image];

  return (
    <>
      <section className="mx-auto max-w-6xl px-4 pt-24 sm:px-6 sm:pt-28">
        <Link
          href="/homestays"
          className="text-sm text-[var(--ink-soft)] hover:text-[var(--jade-deep)]"
        >
          ← {tx(copy.backToHomestays)}
        </Link>
        <div className="mt-4 flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-xs tracking-[0.14em] text-[var(--lantern)] uppercase">
              {tx(stay.neighborhood)} · {tx(stay.city)}
            </p>
            <h1 className="mt-2 font-[family-name:var(--font-display),family-name:var(--font-myanmar)] text-4xl text-[var(--ink)] sm:text-5xl">
              {tx(stay.title)}
            </h1>
            <p className="mt-2 inline-flex items-center gap-1 text-sm text-[var(--ink-soft)]">
              <Star className="size-3.5 fill-[var(--lantern)] text-[var(--lantern)]" />
              {stay.rating.toFixed(2)} · {stay.reviewCount} {tx(copy.reviews)} ·{" "}
              {propertyTypeLabel(stay.propertyType, locale)}
            </p>
          </div>
        </div>

        {/* Mobile: hero + strip · Tablet+: masonry gallery */}
        <div className="mt-6 grid gap-2 md:grid-cols-4 md:grid-rows-2 md:gap-3">
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl md:col-span-2 md:row-span-2 md:aspect-auto md:min-h-[22rem] lg:min-h-[26rem]">
            <Image
              src={gallery[0]}
              alt={tx(stay.imageAlt)}
              fill
              priority
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
          {gallery.slice(1, 5).map((photo, index) => (
            <div
              key={`${photo}-${index}`}
              className="relative hidden aspect-[4/3] overflow-hidden rounded-2xl md:block"
            >
              <Image
                src={photo}
                alt={tx(stay.imageAlt)}
                fill
                sizes="25vw"
                className="object-cover"
              />
            </div>
          ))}
        </div>
        {gallery.length > 1 ? (
          <div className="-mx-4 mt-3 flex gap-2 overflow-x-auto px-4 pb-1 md:hidden [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {gallery.slice(1).map((photo, index) => (
              <div
                key={`mobile-${photo}-${index}`}
                className="relative h-28 w-40 shrink-0 overflow-hidden rounded-xl"
              >
                <Image
                  src={photo}
                  alt={tx(stay.imageAlt)}
                  fill
                  sizes="160px"
                  className="object-cover"
                />
              </div>
            ))}
          </div>
        ) : null}
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12 pb-28 md:px-6 md:py-16 md:pb-16">
        {/* Tablet: stacked inquire card · Desktop: side sticky */}
        <div className="grid gap-10 md:gap-12 lg:grid-cols-[1.35fr_0.85fr]">
          <div>
            <FadeIn>
              <p className="text-sm font-medium text-[var(--ink)]">
                {stay.bedrooms} {tx(copy.bedrooms)} · {stay.beds} {tx(copy.beds)}{" "}
                · {stay.bathrooms} {tx(copy.bathrooms)} · {stay.maxGuests}{" "}
                {tx(copy.guests)}
              </p>
              <p className="mt-4 leading-relaxed text-[var(--ink-soft)]">
                {tx(stay.summary)}
              </p>
            </FadeIn>

            <FadeIn className="mt-10" delayMs={60}>
              <h2 className="font-[family-name:var(--font-display),family-name:var(--font-myanmar)] text-3xl text-[var(--ink)]">
                {tx(copy.amenities)}
              </h2>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                {stay.amenities.map((item) => (
                  <li
                    key={item.en}
                    className="flex gap-2 text-sm text-[var(--ink-soft)]"
                  >
                    <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-[var(--lantern)]" />
                    {tx(item)}
                  </li>
                ))}
              </ul>
            </FadeIn>

            <FadeIn className="mt-10" delayMs={90}>
              <h2 className="font-[family-name:var(--font-display),family-name:var(--font-myanmar)] text-3xl text-[var(--ink)]">
                {tx(copy.hostNotes)}
              </h2>
              <p className="mt-3 max-w-2xl leading-relaxed text-[var(--ink-soft)]">
                {tx(stay.hostNotes)}
              </p>
            </FadeIn>
          </div>

          <aside className="hidden h-fit md:block lg:sticky lg:top-24">
            <FadeIn delayMs={80}>
              <div className="rounded-[1.75rem] border border-[var(--ink-soft)]/10 bg-white p-6 shadow-[0_18px_50px_-28px_rgba(18,63,54,0.35)] md:mx-auto md:max-w-md lg:mx-0 lg:max-w-none">
                <p className="font-[family-name:var(--font-display),family-name:var(--font-myanmar)] text-3xl text-[var(--ink)]">
                  <span className="text-[var(--lantern)]">
                    ${stay.priceFromUsd}
                  </span>
                  <span className="text-base font-normal text-[var(--ink-soft)]">
                    {tx(copy.perNight)}
                  </span>
                </p>
                <p className="mt-2 text-sm text-[var(--ink-soft)]">
                  {tx(copy.inquiryOnlyHint)}
                </p>
                <div className="mt-5 space-y-2 rounded-2xl border border-[var(--ink-soft)]/12 bg-[var(--mist)]/70 p-4 text-sm text-[var(--ink-soft)]">
                  <p>
                    {stay.maxGuests} {tx(copy.guests)} · {stay.bedrooms}{" "}
                    {tx(copy.bedrooms)}
                  </p>
                  <p>
                    {tx(stay.neighborhood)}, {tx(stay.city)}
                  </p>
                </div>
                <Link
                  href={`/booking?for=homestay:${stay.slug}`}
                  className="mt-6 inline-flex h-11 w-full items-center justify-center rounded-full bg-[var(--jade)] text-sm font-medium text-white transition hover:bg-[var(--jade-deep)]"
                >
                  {tx(copy.bookThisStay)}
                </Link>
              </div>
            </FadeIn>
          </aside>
        </div>
      </section>

      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-[var(--ink-soft)]/15 bg-white px-4 py-3 shadow-[0_-12px_40px_-20px_rgba(18,63,54,0.28)] md:hidden pb-[max(0.75rem,env(safe-area-inset-bottom))]">
        <div className="mx-auto flex max-w-6xl items-center gap-3">
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-semibold text-[var(--ink)]">
              <span className="text-[var(--lantern)]">${stay.priceFromUsd}</span>
              <span className="font-normal text-[var(--ink-soft)]">
                {tx(copy.perNight)}
              </span>
            </p>
            <p className="truncate text-xs text-[var(--ink-soft)]">
              {tx(stay.neighborhood)} · {stay.maxGuests} {tx(copy.guests)}
            </p>
          </div>
          <Link
            href={`/booking?for=homestay:${stay.slug}`}
            className="inline-flex h-11 shrink-0 items-center justify-center rounded-full bg-[var(--jade)] px-4 text-sm font-medium text-white transition hover:bg-[var(--jade-deep)] sm:px-5"
          >
            {tx(copy.bookThisStay)}
          </Link>
        </div>
      </div>
    </>
  );
}
