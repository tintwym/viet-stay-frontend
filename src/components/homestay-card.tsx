"use client";

import Image from "@/components/catalog-image";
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
  const { copy, tx, txTitle } = useLocale();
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
        className="group block scroll-mt-28 overflow-hidden rounded-2xl outline-none transition-transform duration-200 hover:-translate-y-0.5 focus-visible:ring-2 focus-visible:ring-[var(--jade)] motion-reduce:transition-none motion-reduce:hover:translate-y-0"
      >
        <div className="relative aspect-[5/4] overflow-hidden rounded-2xl md:aspect-[4/3]">
          <Image
            src={stay.image}
            alt={tx(stay.imageAlt)}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
            className="object-cover transition-transform duration-[400ms] group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
          />
          <div className="absolute top-2.5 left-2.5 flex flex-wrap gap-1.5 md:top-3 md:left-3">
            <span className="rounded-full bg-[var(--jade-deep)]/90 px-2.5 py-1 text-[11px] font-medium text-white shadow-sm backdrop-blur-sm md:text-xs">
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
                className="hidden rounded-full bg-white/92 px-2.5 py-1 text-xs font-medium text-[var(--jade-deep)] shadow-sm backdrop-blur-sm sm:inline-flex"
              >
                {tx(copy[key] as { en: string; my: string })}
              </span>
            ))}
          </div>
        </div>
        <div className="mt-2.5 px-0.5 md:mt-3">
          <div>
            <p className="text-[11px] tracking-wide text-[var(--lagoon)] uppercase md:text-xs">
              {tx(stay.neighborhood)}
              <span className="text-[var(--ink-soft)]">
                {" "}
                · {tx(stay.city)}
              </span>
            </p>
            <h3 className="mt-1 font-[family-name:var(--font-display),family-name:var(--font-myanmar)] text-[1.15rem] leading-[1.3] text-[var(--ink)] [overflow-wrap:anywhere] md:text-xl md:leading-tight">
              {txTitle(stay.title)}
            </h3>
          </div>
          <p className="mt-1 text-xs leading-relaxed text-[var(--ink-soft)] md:text-sm">
            {stay.bedrooms} {tx(stay.bedrooms === 1 ? copy.bedroomOne : copy.bedrooms)} ·{" "}
            {stay.beds} {tx(stay.beds === 1 ? copy.bedOne : copy.beds)} ·{" "}
            {stay.maxGuests}{" "}
            {tx(stay.maxGuests === 1 ? copy.guestOne : copy.guestMany)}
          </p>
          <p className="mt-1.5 flex flex-wrap items-baseline gap-x-2 text-[var(--ink)] md:mt-2">
            <span>
              <span className="text-base font-semibold md:text-lg">{formatPrice(stay.priceFromUsd)}</span>
              <span className="text-xs text-[var(--ink-soft)] md:text-sm"> {tx(copy.perNight)}</span>
            </span>
            {estimate ? (
              <span className="text-xs text-[var(--ink-soft)] md:text-sm">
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
        label={txTitle(stay.title)}
        className="absolute top-3 right-3"
      />
    </div>
  );
}
