"use client";

import Image from "next/image";
import Link from "next/link";
import { useFormatPrice } from "@/components/currency-provider";
import { useLocale } from "@/components/locale-provider";
import { SaveButton } from "@/components/save-button";
import type { UiKey } from "@/lib/i18n";
import { estimateStayPrice } from "@/lib/stay-pricing";
import type { Homestay } from "@/lib/types";

const TAG_LABELS: Record<string, UiKey> = {
  beach: "filterBeach",
  "city-center": "filterCityCenter",
  "near-airport": "filterAirport",
  family: "filterFamily",
  wifi: "filterWifi",
  ac: "filterAc",
};

export function HomestayCard({
  stay,
  query,
  nights = 0,
}: {
  stay: Homestay;
  /** Search params (dates, guests) carried to the detail page. */
  query?: string;
  nights?: number;
}) {
  const { copy, tx } = useLocale();
  const formatPrice = useFormatPrice();
  const estimate =
    nights > 0 ? estimateStayPrice(stay.priceFromUsd, nights) : null;
  const tags = stay.tags
    .map((tag) => TAG_LABELS[tag])
    .filter((key): key is UiKey => !!key)
    .slice(0, 2);

  return (
    <div className="relative">
      <Link
        href={`/homestays/${stay.slug}${query ? `?${query}` : ""}`}
        className="group block overflow-hidden rounded-2xl outline-none transition-transform duration-200 hover:-translate-y-0.5 focus-visible:ring-2 focus-visible:ring-[var(--jade)] motion-reduce:transition-none motion-reduce:hover:translate-y-0"
      >
        <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
          <Image
            src={stay.image}
            alt={tx(stay.imageAlt)}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
            className="object-cover transition-transform duration-[400ms] group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
          />
          <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
            <span className="rounded-full bg-[var(--jade-deep)]/90 px-2.5 py-1 text-xs font-medium text-white shadow-sm backdrop-blur-sm">
              {tx(
                copy[
                  stay.stayType === "hotel"
                    ? "stayTypeBadgeHotel"
                    : "stayTypeBadgeHomestay"
                ],
              )}
            </span>
            {tags.map((key) => (
              <span
                key={key}
                className="rounded-full bg-white/92 px-2.5 py-1 text-xs font-medium text-[var(--jade-deep)] shadow-sm backdrop-blur-sm"
              >
                {tx(copy[key] as { en: string; my: string })}
              </span>
            ))}
          </div>
        </div>
        <div className="mt-3 px-0.5">
          <div>
            <p className="text-xs tracking-wide text-[var(--lagoon)] uppercase">
              {tx(stay.neighborhood)}
              <span className="text-[var(--ink-soft)]">
                {" "}
                · {tx(stay.city)}
              </span>
            </p>
            <h3 className="mt-1 font-[family-name:var(--font-display),family-name:var(--font-myanmar)] text-xl leading-tight text-[var(--ink)]">
              {tx(stay.title)}
            </h3>
          </div>
          <p className="mt-1 text-sm text-[var(--ink-soft)]">
            {stay.bedrooms} {tx(copy.bedrooms)} · {stay.beds} {tx(copy.beds)} ·{" "}
            {stay.maxGuests} {tx(copy.guests)}
          </p>
          <p className="mt-2 flex flex-wrap items-baseline gap-x-2 text-[var(--ink)]">
            <span>
              <span className="text-lg font-semibold">{formatPrice(stay.priceFromUsd)}</span>
              <span className="text-sm text-[var(--ink-soft)]"> {tx(copy.perNight)}</span>
            </span>
            {estimate ? (
              <span className="text-sm text-[var(--ink-soft)]">
                · {tx(copy.estTotal)}{" "}
                <span className="font-medium text-[var(--ink)]">
                  {formatPrice(estimate.totalUsd)}
                </span>
              </span>
            ) : null}
          </p>
        </div>
      </Link>
      <SaveButton
        itemKey={`homestay:${stay.slug}`}
        label={tx(stay.title)}
        className="absolute top-3 right-3"
      />
    </div>
  );
}
