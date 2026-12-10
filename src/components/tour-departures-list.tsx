"use client";

import Link from "next/link";
import { useLocale } from "@/components/locale-provider";
import { useApiData } from "@/hooks/use-api-data";
import { fetchTourDepartures } from "@/lib/api";
import { addDaysISO, formatShortDate } from "@/lib/dates";
import type { TourDeparturePublic } from "@/lib/types";
import { cn } from "@/lib/utils";

function departureBookingHref(tourSlug: string, departureDate: string, tourDays: number) {
  const params = new URLSearchParams({
    for: `tour:${tourSlug}`,
    checkIn: departureDate,
    checkOut: addDaysISO(departureDate, Math.max(tourDays, 1)),
  });
  return `/booking?${params.toString()}`;
}

export function TourDeparturesList({
  tourSlug,
  tourDays,
  className,
}: {
  tourSlug: string;
  tourDays: number;
  className?: string;
}) {
  const { locale, copy, tx } = useLocale();
  const state = useApiData(() => fetchTourDepartures(tourSlug), [tourSlug]);

  if (state.status === "loading") {
    return (
      <div
        className={cn(
          "animate-pulse rounded-3xl border border-[var(--ink-soft)]/10 bg-white/60 p-6",
          className,
        )}
        aria-hidden
      >
        <div className="h-5 w-40 rounded bg-[var(--mist)]" />
        <div className="mt-4 space-y-3">
          <div className="h-12 rounded-2xl bg-[var(--mist)]" />
          <div className="h-12 rounded-2xl bg-[var(--mist)]" />
        </div>
      </div>
    );
  }

  if (state.status !== "success" || state.data.length === 0) {
    return null;
  }

  const departures = state.data as TourDeparturePublic[];

  return (
    <div
      className={cn(
        "rounded-3xl border border-[var(--jade)]/12 bg-[linear-gradient(165deg,color-mix(in_oklab,white_92%,var(--mist)),color-mix(in_oklab,var(--lagoon)_8%,white))] p-6 shadow-[0_1px_0_color-mix(in_oklab,var(--jade)_12%,transparent)]",
        className,
      )}
    >
      <h2 className="font-[family-name:var(--font-display),family-name:var(--font-myanmar)] text-xl text-[var(--ink)]">
        {tx(copy.tourDeparturesTitle)}
      </h2>
      <p className="mt-1 text-xs text-[var(--ink-soft)]">{tx(copy.tourDeparturesSupport)}</p>
      <ul className="mt-4 space-y-2">
        {departures.map((row) => {
          const soldOut = row.seatsLeft <= 0;
          const dateLabel = formatShortDate(row.departureDate, locale);
          return (
            <li
              key={row.id}
              className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[var(--ink-soft)]/8 bg-white/70 px-4 py-3"
            >
              <div className="min-w-0">
                <p className="text-sm font-semibold text-[var(--jade-deep)]">{dateLabel}</p>
                <p
                  className={cn(
                    "mt-0.5 text-xs",
                    soldOut ? "text-[var(--ink-soft)]" : "text-[var(--jade)]",
                  )}
                >
                  {soldOut
                    ? tx(copy.tourDepartureFull)
                    : `${row.seatsLeft} ${tx(copy.tourSeatsLeftLabel)}`}
                </p>
              </div>
              {soldOut ? (
                <span className="rounded-full bg-[var(--mist)] px-3 py-1.5 text-xs font-medium text-[var(--ink-soft)]">
                  {tx(copy.tourDepartureFull)}
                </span>
              ) : (
                <Link
                  href={departureBookingHref(tourSlug, row.departureDate, tourDays)}
                  className="inline-flex h-9 shrink-0 items-center justify-center rounded-full border border-[var(--jade)]/25 bg-white px-4 text-xs font-semibold text-[var(--jade-deep)] transition hover:border-[var(--jade)] hover:bg-[var(--mist)]"
                >
                  {tx(copy.tourDepartureBookCta)}
                </Link>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}