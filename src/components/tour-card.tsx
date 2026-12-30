"use client";

import Image from "@/components/catalog-image";
import Link from "next/link";
import { useFormatPrice } from "@/components/currency-provider";
import { useLocale } from "@/components/locale-provider";
import { SaveButton } from "@/components/save-button";
import { bookingHrefFromQuote } from "@/lib/booking-query";
import { formatShortDate } from "@/lib/dates";
import type { Tour, TourUpcomingDeparture } from "@/lib/types";

export function TourCard({
  tour,
  upcoming,
}: {
  tour: Tour;
  upcoming?: TourUpcomingDeparture | null;
}) {
  const { copy, tx, txTitle, locale } = useLocale();
  const formatPrice = useFormatPrice();
  const bookHref =
    upcoming && upcoming.seatsLeft > 0
      ? bookingHrefFromQuote({
          selection: `tour:${tour.slug}`,
          checkIn: upcoming.departureDate,
          guests: 2,
        })
      : `/tours/${tour.slug}`;

  return (
    <div className="relative">
      <Link
        href={`/tours/${tour.slug}`}
        className="group block scroll-mt-28 overflow-hidden rounded-2xl outline-none transition-transform duration-200 hover:-translate-y-0.5 focus-visible:ring-2 focus-visible:ring-[var(--jade)] motion-reduce:transition-none motion-reduce:hover:translate-y-0"
      >
        <div className="relative aspect-[5/4] overflow-hidden md:aspect-[4/3]">
          <Image
            src={tour.image}
            alt={tx(tour.imageAlt)}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover transition-transform duration-[400ms] group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
          />
          <div className="av-photo-card-scrim absolute inset-0" />
          <div className="av-photo-card-copy absolute inset-x-0 bottom-0 px-3.5 pt-10 pb-3.5 md:px-4 md:pt-12 md:pb-4">
            <p className="av-photo-card-meta text-[11px] font-semibold tracking-wide uppercase md:text-xs">
              {tx(tour.region)}
              <span className="font-medium opacity-90">
                {" "}
                · {tour.days}{" "}
                {tx(tour.days === 1 ? copy.dayOne : copy.days)}
              </span>
            </p>
            <h3 className="mt-1 font-[family-name:var(--font-display),family-name:var(--font-myanmar)] text-[1.25rem] leading-[1.28] [overflow-wrap:anywhere] md:text-[1.65rem] md:leading-tight">
              {txTitle(tour.title)}
            </h3>
            <p className="av-photo-card-muted mt-1.5 line-clamp-2 text-xs leading-relaxed md:mt-2 md:text-sm">
              {tx(tour.summary)}
            </p>
            <p className="mt-2 text-sm font-semibold text-[var(--lantern-on-dark)] md:mt-3">
              {tx(copy.from)} {formatPrice(tour.priceFromUsd)}
              <span className="av-photo-card-muted font-medium">
                {tx(copy.perPerson)}
              </span>
            </p>
            {upcoming ? (
              <p className="av-photo-card-muted mt-1.5 text-[11px] leading-relaxed md:mt-2 md:text-xs">
                {tx(copy.tourCardNextDeparture)}:{" "}
                <span className="font-semibold text-white">
                  {formatShortDate(upcoming.departureDate, locale)}
                </span>
                {" · "}
                {upcoming.seatsLeft > 0
                  ? `${upcoming.seatsLeft} ${tx(copy.tourSeatsLeftLabel)}`
                  : tx(copy.tourCardDepartureFull)}
              </p>
            ) : null}
          </div>
        </div>
      </Link>
      {upcoming ? (
        <Link
          href={bookHref}
          className="absolute bottom-4 right-4 z-[1] rounded-full bg-white/95 px-3 py-1.5 text-xs font-semibold text-[var(--jade-deep)] shadow-sm hover:bg-white"
        >
          {upcoming.seatsLeft > 0 ? tx(copy.tourDepartureBookCta) : tx(copy.bookThisTour)}
        </Link>
      ) : null}
      <SaveButton
        itemKey={`tour:${tour.slug}`}
        label={txTitle(tour.title)}
        className="absolute top-3 right-3"
      />
    </div>
  );
}
