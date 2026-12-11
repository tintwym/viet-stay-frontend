"use client";

import Image from "next/image";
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
  const { copy, tx, locale } = useLocale();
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
        className="group block overflow-hidden rounded-2xl outline-none transition-transform duration-200 hover:-translate-y-0.5 focus-visible:ring-2 focus-visible:ring-[var(--jade)] motion-reduce:transition-none motion-reduce:hover:translate-y-0"
      >
        <div className="relative aspect-[5/4] overflow-hidden md:aspect-[4/3]">
          <Image
            src={tour.image}
            alt={tx(tour.imageAlt)}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover transition-transform duration-[400ms] group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[var(--jade-deep)]/90 via-[var(--jade-deep)]/35 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 p-3.5 text-white md:p-4">
            <p className="text-[11px] tracking-wide text-[color-mix(in_oklab,var(--lagoon)_55%,white)] uppercase drop-shadow md:text-xs">
              {tx(tour.region)}
              <span className="text-white/75">
                {" "}
                · {tour.days} {tx(copy.days)}
              </span>
            </p>
            <h3 className="mt-1 font-[family-name:var(--font-display),family-name:var(--font-myanmar)] text-[1.35rem] leading-[1.28] [overflow-wrap:anywhere] md:text-2xl md:leading-tight">
              {tx(tour.title)}
            </h3>
            <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-white/85 md:mt-2 md:text-sm">
              {tx(tour.summary)}
            </p>
            <p className="mt-2 text-sm font-medium text-[var(--lantern)] md:mt-3">
              {tx(copy.from)} {formatPrice(tour.priceFromUsd)}
              <span className="text-white/85">{tx(copy.perPerson)}</span>
            </p>
            {upcoming ? (
              <p className="mt-1.5 text-[11px] leading-relaxed text-white/90 md:mt-2 md:text-xs">
                {tx(copy.tourCardNextDeparture)}:{" "}
                <span className="font-medium text-white">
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
        label={tx(tour.title)}
        className="absolute top-3 right-3"
      />
    </div>
  );
}
