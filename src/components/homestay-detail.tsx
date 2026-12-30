"use client";

import { useEffect, useState } from "react";
import Image from "@/components/catalog-image";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { AlertCircle, Images, MapPin } from "lucide-react";
import { AvailabilityCalendar } from "@/components/availability-calendar";
import { DetailBreadcrumb } from "@/components/detail-breadcrumb";
import { ListingExtrasSection } from "@/components/site-config";
import { FadeIn } from "@/components/fade-in";
import { useLocale } from "@/components/locale-provider";
import { PhotoGalleryDialog } from "@/components/photo-gallery-dialog";
import { PriceAlertButton } from "@/components/price-alert-button";
import { SaveButton } from "@/components/save-button";
import { InquiryTrust } from "@/components/inquiry-trust";
import { WhatsAppCta } from "@/components/whatsapp-cta";
import { useFormatPrice } from "@/components/currency-provider";
import { StayPriceBreakdown } from "@/components/stay-price-breakdown";
import { StayReviews } from "@/components/stay-reviews";
import { avPageClass } from "@/components/page-container";
import { useApiData } from "@/hooks/use-api-data";
import { useGuestSession } from "@/lib/auth";
import { fetchHomestayAvailability, fetchHomestayReviews, trackBrowse } from "@/lib/api";
import { formatDateRange, isISODate, nightsBetween, rangesOverlap } from "@/lib/dates";
import { propertyTypeLabel } from "@/lib/i18n";
import { estimateStayPrice } from "@/lib/stay-pricing";
import type { Homestay } from "@/lib/types";
import { cn } from "@/lib/utils";

export function HomestayDetail({ stay }: { stay: Homestay }) {
  const { locale, copy, tx, txTitle } = useLocale();
  const { user } = useGuestSession();
  const formatPrice = useFormatPrice();
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const gallery = stay.photos?.length ? stay.photos : [stay.image];
  const [galleryOpen, setGalleryOpen] = useState(false);
  const [galleryIndex, setGalleryIndex] = useState(0);
  const availability = useApiData(() => fetchHomestayAvailability(stay.slug), [stay.slug]);
  const reviews = useApiData(() => fetchHomestayReviews(stay.slug), [stay.slug]);
  const booked = availability.status === "success" ? availability.data.booked : [];

  useEffect(() => {
    if (!user) return;
    void trackBrowse("homestay", stay.slug);
  }, [user, stay.slug]);

  const paramIn = searchParams.get("checkIn");
  const paramOut = searchParams.get("checkOut");
  const checkIn = isISODate(paramIn) ? paramIn : "";
  const checkOut = isISODate(paramOut) ? paramOut : "";
  const nights = nightsBetween(checkIn, checkOut);
  const hasDates = nights > 0;
  const guestsParam = searchParams.get("guests");
  const guests = guestsParam ? Math.max(1, Number(guestsParam) || 1) : 0;
  const datesTaken =
    hasDates && booked.some((range) => rangesOverlap(range, { start: checkIn, end: checkOut }));

  function selectDates(next: { checkIn: string; checkOut: string }) {
    const params = new URLSearchParams(searchParams.toString());
    if (next.checkIn && next.checkOut) {
      params.set("checkIn", next.checkIn);
      params.set("checkOut", next.checkOut);
    } else {
      params.delete("checkIn");
      params.delete("checkOut");
    }
    const query = params.toString();
    router.replace(query ? `${pathname}?${query}` : pathname, { scroll: false });
  }

  const bookingParams = new URLSearchParams({ for: `homestay:${stay.slug}` });
  if (hasDates) {
    bookingParams.set("checkIn", checkIn);
    bookingParams.set("checkOut", checkOut);
  }
  if (searchParams.get("guests")) bookingParams.set("guests", String(guests));
  const bookingHref = `/booking?${bookingParams.toString()}`;

  function openGallery(index: number) {
    setGalleryIndex(index);
    setGalleryOpen(true);
  }

  const nightsLabel = `${nights} ${nights === 1 ? tx(copy.night) : tx(copy.nights)}`;
  const priceEstimate = hasDates ? estimateStayPrice(stay.priceFromUsd, nights) : null;

  const hasCoords = Number.isFinite(stay.lat) && Number.isFinite(stay.lng);
  const mapHref = hasCoords
    ? `https://www.openstreetmap.org/?mlat=${stay.lat}&mlon=${stay.lng}#map=16/${stay.lat}/${stay.lng}`
    : null;

  const shown = gallery.slice(0, 5);
  const gridLayout =
    shown.length >= 4
      ? "md:grid-cols-4 md:grid-rows-2"
      : shown.length === 3
        ? "md:grid-cols-3 md:grid-rows-2"
        : shown.length === 2
          ? "md:grid-cols-2"
          : "";

  return (
    <>
      <section className={cn(avPageClass, "pt-24 sm:pt-28")}>
        <DetailBreadcrumb
          tone="light"
          sectionHref="/homestays"
          sectionLabel={tx(copy.navHomestays)}
          current={txTitle(stay.title)}
        />
        <div className="mt-4 flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-xs tracking-[0.14em] text-[var(--lantern)] uppercase">
              {tx(stay.neighborhood) !== tx(stay.city) ? `${tx(stay.neighborhood)} · ` : ""}{tx(stay.city)}
            </p>
            <h1 className="mt-2 font-[family-name:var(--font-display),family-name:var(--font-myanmar)] text-4xl text-[var(--ink)] sm:text-5xl">
              {txTitle(stay.title)}
            </h1>
            <p className="mt-2 text-sm text-[var(--ink-soft)]">
              {tx(
                copy[
                  stay.stayType === "hotel"
                    ? "stayTypeBadgeHotel"
                    : "stayTypeBadgeHomestay"
                ],
              )}
              {" · "}
              {propertyTypeLabel(stay.propertyType, locale)}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <SaveButton
              itemKey={`homestay:${stay.slug}`}
              label={txTitle(stay.title)}
              variant="inline"
            />
            <PriceAlertButton kind="homestay" slug={stay.slug} />
          </div>
        </div>

        {/* Mobile: hero + strip · Tablet+: masonry gallery */}
        <div
          className={cn(
            "animate-mist-reveal relative mt-6 grid gap-2 md:h-[24rem] md:gap-3 lg:h-[28rem]",
            gridLayout,
          )}
        >
          <button
            type="button"
            onClick={() => openGallery(0)}
            className={cn(
              "relative aspect-[4/3] overflow-hidden rounded-2xl outline-none focus-visible:ring-4 focus-visible:ring-[var(--jade)]/30 md:aspect-auto",
              shown.length >= 3 && "md:col-span-2 md:row-span-2",
            )}
          >
            <Image
              src={gallery[0]}
              alt={tx(stay.imageAlt)}
              fill
              priority
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover transition duration-300 hover:brightness-95"
            />
            {gallery.length > 1 ? (
              <span className="absolute right-3 bottom-3 rounded-full bg-black/60 px-2.5 py-1 text-xs font-medium text-white tabular-nums md:hidden">
                1 / {gallery.length}
              </span>
            ) : null}
          </button>
          {shown.slice(1).map((photo, index) => (
            <button
              type="button"
              key={`${photo}-${index}`}
              onClick={() => openGallery(index + 1)}
              className={cn(
                "relative hidden overflow-hidden rounded-2xl outline-none focus-visible:ring-4 focus-visible:ring-[var(--jade)]/30 md:block",
                shown.length === 4 && index === 2 && "md:col-span-2",
              )}
            >
              <Image
                src={photo}
                alt={tx(stay.imageAlt)}
                fill
                sizes="25vw"
                className="object-cover transition duration-300 hover:brightness-95"
              />
            </button>
          ))}
          {gallery.length > 1 ? (
            <button
              type="button"
              onClick={() => openGallery(0)}
              className="absolute right-4 bottom-4 hidden items-center gap-2 rounded-full border border-[var(--ink)]/10 bg-white px-4 py-2 text-sm font-medium text-[var(--ink)] shadow-md transition hover:bg-[var(--mist)] md:inline-flex"
            >
              <Images className="size-4" aria-hidden />
              {tx(copy.showAllPhotos)} ({gallery.length})
            </button>
          ) : null}
        </div>
        {gallery.length > 1 ? (
          <div className="-mx-4 mt-3 flex gap-2 overflow-x-auto px-4 pb-1 md:hidden [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {gallery.slice(1).map((photo, index) => (
              <button
                type="button"
                key={`mobile-${photo}-${index}`}
                onClick={() => openGallery(index + 1)}
                className="relative h-28 w-40 shrink-0 overflow-hidden rounded-xl"
              >
                <Image
                  src={photo}
                  alt={tx(stay.imageAlt)}
                  fill
                  sizes="160px"
                  className="object-cover"
                />
              </button>
            ))}
          </div>
        ) : null}
        <PhotoGalleryDialog
          photos={gallery}
          alt={tx(stay.imageAlt)}
          open={galleryOpen}
          startIndex={galleryIndex}
          onOpenChange={setGalleryOpen}
        />
      </section>

      <div className="border-y border-[var(--jade)]/10 bg-[linear-gradient(90deg,color-mix(in_oklab,var(--mist)_92%,white),color-mix(in_oklab,var(--lagoon)_8%,var(--mist)))]">
        <div className={cn(avPageClass, "py-8")}>
          <div className="max-w-3xl">
          <FadeIn>
            <p className="text-xs font-semibold tracking-[0.14em] text-[var(--lantern)] uppercase">
              {tx(copy.hostVoice)}
            </p>
            <blockquote className="mt-3 font-[family-name:var(--font-display),family-name:var(--font-myanmar)] text-2xl leading-snug text-[var(--jade-deep)] sm:text-3xl">
              {tx(stay.hostNotes)}
            </blockquote>
          </FadeIn>
          </div>
        </div>
      </div>

      <section className={cn(avPageClass, "py-12 md:py-16")}>
        {/* Tablet: stacked inquire card · Desktop: side sticky */}
        <div className="grid gap-10 md:gap-12 lg:grid-cols-[1.35fr_0.85fr]">
          <div>
            <FadeIn>
              <p className="text-sm font-medium text-[var(--ink)]">
                {stay.bedrooms} {tx(stay.bedrooms === 1 ? copy.bedroomOne : copy.bedrooms)} ·{" "}
                {stay.beds} {tx(stay.beds === 1 ? copy.bedOne : copy.beds)}{" "}
                · {stay.bathrooms}{" "}
                {tx(stay.bathrooms === 1 ? copy.bathroomOne : copy.bathrooms)} · {stay.maxGuests}{" "}
                {tx(stay.maxGuests === 1 ? copy.guestOne : copy.guestMany)}
              </p>
              <p className="mt-4 leading-relaxed text-[var(--ink-soft)]">
                {tx(stay.summary)}
              </p>
            </FadeIn>

            {stay.amenities.length > 0 ? (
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
            ) : null}

            <FadeIn className="mt-10" delayMs={90}>
              <div className="rounded-2xl border border-[var(--ink-soft)]/10 bg-white px-5 py-5 shadow-[0_12px_36px_-28px_rgba(18,63,54,0.35)]">
                <h2 className="font-[family-name:var(--font-display),family-name:var(--font-myanmar)] text-3xl text-[var(--ink)]">
                  {tx(copy.gettingHereTitle)}
                </h2>
                {!stay.gettingHere ? (
                  <p className="mt-2 text-sm text-[var(--ink-soft)]">{tx(copy.gettingHereSupport)}</p>
                ) : null}
                <p className="mt-3 max-w-none break-words text-base leading-relaxed text-[var(--ink-soft)]">
                  {stay.gettingHere ? tx(stay.gettingHere) : tx(copy.gettingHereSupport)}
                </p>
                {mapHref ? (
                  <a
                    href={mapHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center gap-2 rounded-full border border-[var(--jade)]/25 bg-[var(--mist)] px-4 py-2 text-sm font-medium text-[var(--jade-deep)] transition-colors hover:border-[var(--jade)]/45 hover:bg-[var(--mist-deep)]"
                  >
                    <MapPin className="size-4 shrink-0 text-[var(--lantern)]" aria-hidden />
                    {tx(copy.openInMaps)}
                  </a>
                ) : null}
                {stay.grabTip ? (
                  <div className="mt-5 rounded-2xl border border-[var(--ink-soft)]/10 bg-[var(--mist)]/80 px-4 py-3 text-sm leading-relaxed text-[var(--ink-soft)]">
                    <p className="text-xs font-semibold tracking-wide text-[var(--lantern)] uppercase">
                      {tx(copy.grabTipTitle)}
                    </p>
                    <p className="mt-1">{tx(stay.grabTip)}</p>
                  </div>
                ) : null}
              </div>
            </FadeIn>

            <section
              id="availability"
              className="mt-12 scroll-mt-24 border-t border-[var(--ink-soft)]/10 pt-10"
              aria-labelledby="availability-title"
            >
              <h2
                id="availability-title"
                className="font-[family-name:var(--font-display),family-name:var(--font-myanmar)] text-3xl text-[var(--ink)]"
              >
                {tx(copy.availabilityTitle)}
              </h2>
              {hasDates ? (
                <p className="mt-1 text-sm font-medium text-[var(--ink)]">
                  {formatDateRange(checkIn, checkOut, locale)} · {nights}{" "}
                  {nights === 1 ? tx(copy.night) : tx(copy.nights)}
                </p>
              ) : null}
              <div className="mt-5">
                <AvailabilityCalendar
                  booked={booked}
                  checkIn={checkIn}
                  checkOut={checkOut}
                  onChange={selectDates}
                />
              </div>
            </section>

            <ListingExtrasSection kind="homestay" slug={stay.slug} className="mt-12" />

            <StayReviews
              slug={stay.slug}
              reviews={reviews.status === "success" ? reviews.data : null}
            />
          </div>

          <aside className="hidden h-fit md:block lg:sticky lg:top-24">
            <FadeIn delayMs={80}>
              <div className="av-marketing-surface p-6 md:mx-auto md:max-w-md lg:mx-0 lg:max-w-none">
                <p className="font-[family-name:var(--font-display),family-name:var(--font-myanmar)] text-3xl text-[var(--ink)]">
                  <span className="text-[var(--lantern)]">
                    {formatPrice(stay.priceFromUsd)}
                  </span>
                  <span className="text-base font-normal text-[var(--ink-soft)]">
                    {tx(copy.perNight)}
                  </span>
                </p>
                <div className="mt-5 space-y-3 rounded-2xl border border-[var(--ink-soft)]/12 bg-[var(--mist)]/70 p-4 text-sm text-[var(--ink-soft)]">
                  {hasDates && priceEstimate ? (
                    <>
                      <p className="font-medium text-[var(--ink)]">
                        {formatDateRange(checkIn, checkOut, locale)} · {nightsLabel}
                      </p>
                      <p className="text-xs font-semibold tracking-[0.12em] text-[var(--lantern)] uppercase">
                        {tx(copy.priceBreakdownTitle)}
                      </p>
                      <StayPriceBreakdown estimate={priceEstimate} compact />
                    </>
                  ) : (
                    <a href="#availability" className="block underline-offset-4 hover:underline">
                      {tx(copy.addDatesHint)}
                    </a>
                  )}
                  {datesTaken ? (
                    <p role="alert" className="av-status-error flex gap-2">
                      <AlertCircle className="mt-0.5 size-4 shrink-0" aria-hidden />
                      {tx(copy.datesUnavailable)}
                    </p>
                  ) : null}
                  <p>
                    {tx(stay.neighborhood) !== tx(stay.city) ? `${tx(stay.neighborhood)}, ` : ""}{tx(stay.city)} · {stay.maxGuests}{" "}
                    {tx(stay.maxGuests === 1 ? copy.guestOne : copy.guestMany)}
                    {guests > 0
                      ? ` · ${guests} ${tx(guests === 1 ? copy.guestOne : copy.guestMany)}`
                      : ""}
                  </p>
                </div>
                <div className="mt-4 rounded-2xl border border-[var(--ink-soft)]/10 bg-white/60 p-4 text-sm text-[var(--ink-soft)]">
                  <p className="text-xs font-semibold tracking-[0.12em] text-[var(--lantern)] uppercase">
                    {tx(copy.cancellationTitle)}
                  </p>
                  <p className="mt-2 leading-relaxed">{tx(copy.cancellationFlexible)}</p>
                </div>
                {datesTaken ? (
                  <a
                    href="#availability"
                    className="mt-6 inline-flex h-11 w-full items-center justify-center rounded-full border border-[var(--ink-soft)]/25 bg-white text-sm font-medium text-[var(--ink)] transition hover:bg-[var(--mist)]"
                  >
                    {tx(copy.availabilityTitle)}
                  </a>
                ) : (
                  <Link
                    href={bookingHref}
                    className="mt-6 inline-flex h-11 w-full items-center justify-center rounded-full bg-[var(--jade)] text-sm font-medium text-white transition hover:bg-[var(--jade-deep)]"
                  >
                    {tx(copy.bookThisStay)}
                  </Link>
                )}
                <div className="mt-5 space-y-3">
                  <InquiryTrust
                    variant="inline"
                    interest="homestay"
                    selection={`homestay:${stay.slug}`}
                    selectionLabel={txTitle(stay.title)}
                    checkIn={checkIn || undefined}
                    checkOut={checkOut || undefined}
                    guests={guests || undefined}
                  />
                  <WhatsAppCta
                    variant="button"
                    className="w-full"
                    interest="homestay"
                    selection={`homestay:${stay.slug}`}
                    selectionLabel={txTitle(stay.title)}
                    checkIn={checkIn || undefined}
                    checkOut={checkOut || undefined}
                    guests={guests || undefined}
                  />
                </div>
              </div>
            </FadeIn>
          </aside>
        </div>
      </section>

      <div
        className="h-[calc(4.25rem+env(safe-area-inset-bottom))] shrink-0 md:hidden"
        aria-hidden
      />
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-[var(--ink-soft)]/15 bg-white py-3 shadow-[0_-12px_40px_-20px_rgba(18,63,54,0.28)] md:hidden pb-[max(0.75rem,env(safe-area-inset-bottom))]">
        <div className={cn(avPageClass, "flex items-center gap-3")}>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-semibold leading-snug text-[var(--ink)] [overflow-wrap:anywhere]">
              {hasDates && priceEstimate ? (
                <>
                  {formatPrice(priceEstimate.totalUsd)}
                  <span className="font-normal text-[var(--ink-soft)]">
                    {" "}
                    · {nightsLabel}
                  </span>
                </>
              ) : (
                <>
                  {formatPrice(stay.priceFromUsd)}
                  <span className="font-normal text-[var(--ink-soft)]">
                    {" "}
                    {tx(copy.perNight)}
                  </span>
                </>
              )}
            </p>
            {datesTaken ? (
              <p className="av-status-error truncate text-xs font-medium">
                {tx(copy.availabilityBooked)} · {formatDateRange(checkIn, checkOut, locale)}
              </p>
            ) : hasDates ? (
              <p className="truncate text-xs text-[var(--ink-soft)]">
                {formatDateRange(checkIn, checkOut, locale)}
              </p>
            ) : (
              <a
                href="#availability"
                className="block truncate text-xs font-medium text-[var(--jade-deep)] underline underline-offset-2"
              >
                {tx(copy.availabilityTitle)} · {tx(copy.inquiryBadge)}
              </a>
            )}
          </div>
          {datesTaken ? (
            <a
              href="#availability"
              className="inline-flex h-11 shrink-0 items-center justify-center rounded-full border border-[var(--ink-soft)]/25 bg-white px-4 text-sm font-medium text-[var(--ink)] sm:px-5"
            >
              {tx(copy.availabilityTitle)}
            </a>
          ) : (
            <Link
              href={bookingHref}
              className="inline-flex h-11 shrink-0 items-center justify-center rounded-full bg-[var(--jade)] px-4 text-sm font-medium text-white transition hover:bg-[var(--jade-deep)] sm:px-5"
            >
              {tx(copy.bookThisStay)}
            </Link>
          )}
        </div>
      </div>
    </>
  );
}
