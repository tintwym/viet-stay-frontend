"use client";

import { useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { ErrorBlock, LoadingBlock } from "@/components/loading-block";
import { FadeIn } from "@/components/fade-in";
import { HomestayCard } from "@/components/homestay-card";
import { TourCard } from "@/components/tour-card";
import { useLocale } from "@/components/locale-provider";
import { useApiData } from "@/hooks/use-api-data";
import { fetchHomestays, fetchPackages, fetchTours, fetchUpcomingTourDepartures } from "@/lib/api";
import type { TourUpcomingDeparture } from "@/lib/types";
import type { FeaturedCatalog } from "@/lib/catalog-server";
import { PackageCard } from "@/components/package-card";
import { InquiryTrust } from "@/components/inquiry-trust";
import { TravelAlertsBanner } from "@/components/travel-alerts-banner";

export function HomePageClient({
  initialCatalog,
}: {
  initialCatalog?: FeaturedCatalog | null;
}) {
  const { copy, tx } = useLocale();
  const toursState = useApiData(fetchTours, [], initialCatalog?.tours ?? null);
  const upcomingState = useApiData(fetchUpcomingTourDepartures, []);
  const staysState = useApiData(fetchHomestays, [], initialCatalog?.homestays ?? null);
  const packagesState = useApiData(fetchPackages, [], initialCatalog?.packages ?? null);
  const upcomingBySlug = useMemo(() => {
    const map = new Map<string, TourUpcomingDeparture>();
    (upcomingState.data ?? []).forEach((row) => map.set(row.tourSlug, row));
    return map;
  }, [upcomingState.data]);

  return (
    <>
      <section className="relative min-h-[100svh] overflow-hidden">
        <Image
          src="/images/ha-long.jpg"
          alt="Ha Long Bay limestone islands in soft mist"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,color-mix(in_oklab,var(--jade-deep)_72%,transparent)_0%,color-mix(in_oklab,var(--jade-deep)_42%,transparent)_42%,color-mix(in_oklab,var(--mist)_62%,transparent)_78%,var(--mist)_100%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_55%_at_50%_0%,transparent_35%,color-mix(in_oklab,var(--jade-deep)_28%,transparent)_100%)]" />
        <div className="relative mx-auto flex min-h-[100svh] max-w-6xl flex-col justify-end px-4 pb-[max(5.5rem,calc(env(safe-area-inset-bottom)+4.25rem))] pt-28 md:px-6 md:pb-24 xl:max-w-7xl xl:pb-28">
          <p className="animate-hero-rise text-xs font-semibold tracking-[0.18em] text-[var(--lantern)] uppercase">
            {copy.brandMark}
          </p>
          <h1 className="animate-hero-rise-delay mt-3 max-w-xl font-[family-name:var(--font-display),family-name:var(--font-myanmar)] text-[1.85rem] leading-[1.28] text-white [overflow-wrap:anywhere] [text-shadow:0_1px_14px_rgba(12,40,34,0.4)] md:mt-4 md:max-w-2xl md:text-5xl md:leading-[1.1] xl:text-[3.25rem]">
            {tx(copy.heroHeadline)}
          </h1>
          <p className="animate-hero-rise-delay-2 mt-3 max-w-sm text-sm leading-relaxed text-white/95 [text-shadow:0_1px_8px_rgba(12,40,34,0.28)] md:mt-4 md:max-w-lg md:text-lg">
            {tx(copy.heroSupport)}
          </p>
          {/* Mobile: two primary CTAs only — Packages / Plan live in sections + tab bar */}
          <div className="animate-hero-rise-delay-2 mt-6 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:items-center md:mt-8 md:gap-3">
            <Link
              href="/homestays"
              className="inline-flex h-12 items-center justify-center rounded-full bg-white px-6 text-sm font-medium text-[var(--jade-deep)] shadow-[0_10px_30px_-18px_rgba(12,40,34,0.55)] transition hover:bg-white/90 sm:h-11"
            >
              {tx(copy.heroCtaHomestays)}
            </Link>
            <Link
              href="/tours"
              className="inline-flex h-12 items-center justify-center rounded-full border border-white/55 bg-[var(--jade-deep)]/35 px-6 text-sm font-medium text-white backdrop-blur-sm transition hover:bg-[var(--jade-deep)]/55 sm:h-11"
            >
              {tx(copy.heroCtaTours)}
            </Link>
            <div className="hidden items-center gap-x-4 sm:ml-0.5 sm:flex">
              <Link
                href="/packages"
                className="text-sm font-medium text-white/85 underline-offset-4 hover:text-white hover:underline"
              >
                {tx(copy.navPackages)}
              </Link>
              <span className="text-white/35" aria-hidden>
                ·
              </span>
              <Link
                href="/plan"
                className="text-sm font-medium text-white/85 underline-offset-4 hover:text-white hover:underline"
              >
                {tx(copy.heroCtaPlan)}
              </Link>
            </div>
          </div>
        </div>
      </section>

      <div className="relative z-10 -mt-2 pb-6 md:-mt-4 md:pb-8">
        <TravelAlertsBanner />
      </div>

      <section className="border-y border-[var(--jade)]/10 bg-[var(--jade)]/[0.06]">
        <div className="mx-auto max-w-6xl px-4 py-12 md:px-6 md:py-14 xl:max-w-7xl xl:py-16">
          <FadeIn>
            <h2 className="font-[family-name:var(--font-display),family-name:var(--font-myanmar)] text-3xl text-[var(--ink)] md:text-4xl">
              {tx(copy.howItWorks)}
            </h2>
          </FadeIn>
          <div className="mt-8 grid gap-10 md:grid-cols-3 md:gap-8 xl:gap-12">
            {[
              { title: copy.step1Title, body: copy.step1Body },
              { title: copy.step2Title, body: copy.step2Body },
              { title: copy.step3Title, body: copy.step3Body },
            ].map((step, i) => (
              <FadeIn key={step.title.en} delayMs={i * 60}>
                <p className="text-xs font-semibold tracking-[0.16em] text-[var(--lagoon)] uppercase">
                  0{i + 1}
                </p>
                <h3 className="mt-2 font-[family-name:var(--font-display),family-name:var(--font-myanmar)] text-2xl text-[var(--ink)]">
                  {tx(step.title)}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--ink-soft)]">
                  {tx(step.body)}
                </p>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14 md:px-6 md:py-16 xl:max-w-7xl xl:py-20">
        <FadeIn>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold tracking-[0.16em] text-[var(--lagoon)] uppercase">
                {tx(copy.packageCombo)}
              </p>
              <h2 className="mt-2 font-[family-name:var(--font-display),family-name:var(--font-myanmar)] text-3xl text-[var(--ink)] md:text-4xl">
                {tx(copy.featuredPackages)}
              </h2>
              <p className="mt-2 max-w-xl text-[var(--ink-soft)]">
                {tx(copy.featuredPackagesSupport)}
              </p>
            </div>
            <Link
              href="/packages"
              className="text-sm font-medium text-[var(--jade)] hover:text-[var(--jade-deep)]"
            >
              {tx(copy.viewAll)} →
            </Link>
          </div>
        </FadeIn>
        {packagesState.status === "loading" ? <LoadingBlock /> : null}
        {packagesState.status === "error" ? (
          <ErrorBlock onRetry={packagesState.reload} />
        ) : null}
        {packagesState.status === "success" ? (
          <div className="mt-8 grid gap-4 sm:gap-5 md:grid-cols-2 md:gap-6 lg:grid-cols-3">
            {packagesState.data.slice(0, 3).map((pkg, i) => (
              <FadeIn key={pkg.slug} delayMs={Math.min(i, 4) * 50}>
                <PackageCard pkg={pkg} />
              </FadeIn>
            ))}
          </div>
        ) : null}
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14 md:px-6 md:py-20 xl:max-w-7xl">
        <FadeIn>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold tracking-[0.16em] text-[var(--lantern)] uppercase">
                {tx(copy.stayLabel)}
              </p>
              <h2 className="mt-2 font-[family-name:var(--font-display),family-name:var(--font-myanmar)] text-3xl text-[var(--ink)] md:text-4xl">
                {tx(copy.featuredHomestays)}
              </h2>
              <p className="mt-2 max-w-xl text-[var(--ink-soft)]">
                {tx(copy.featuredHomestaysSupport)}
              </p>
            </div>
            <Link
              href="/homestays"
              className="text-sm font-medium text-[var(--jade)] hover:text-[var(--jade-deep)]"
            >
              {tx(copy.viewAll)} →
            </Link>
          </div>
        </FadeIn>
        {staysState.status === "loading" ? <LoadingBlock /> : null}
        {staysState.status === "error" ? (
          <ErrorBlock onRetry={staysState.reload} />
        ) : null}
        {staysState.status === "success" ? (
          <div className="mt-8 grid gap-4 sm:gap-5 md:grid-cols-2 md:gap-6 xl:grid-cols-3">
            {staysState.data.slice(0, 3).map((stay, i) => (
              <FadeIn key={stay.slug} delayMs={Math.min(i, 4) * 40}>
                <HomestayCard stay={stay} />
              </FadeIn>
            ))}
          </div>
        ) : null}
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14 md:px-6 md:py-16 xl:max-w-7xl xl:py-20">
        <FadeIn>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold tracking-[0.16em] text-[var(--lantern)] uppercase">
                {tx(copy.featuredLabel)}
              </p>
              <h2 className="mt-2 font-[family-name:var(--font-display),family-name:var(--font-myanmar)] text-3xl text-[var(--ink)] md:text-4xl">
                {tx(copy.featuredTours)}
              </h2>
              <p className="mt-2 max-w-xl text-[var(--ink-soft)]">
                {tx(copy.featuredToursSupport)}
              </p>
            </div>
            <Link
              href="/tours"
              className="text-sm font-medium text-[var(--jade)] hover:text-[var(--jade-deep)]"
            >
              {tx(copy.viewAll)} →
            </Link>
          </div>
        </FadeIn>
        {toursState.status === "loading" ? <LoadingBlock /> : null}
        {toursState.status === "error" ? (
          <ErrorBlock onRetry={toursState.reload} />
        ) : null}
        {toursState.status === "success" ? (
          <div className="mt-8 grid gap-4 sm:gap-5 md:grid-cols-2 md:gap-6 xl:grid-cols-3">
            {toursState.data.map((tour, i) => (
              <FadeIn key={tour.slug} delayMs={Math.min(i, 4) * 40}>
                <TourCard tour={tour} upcoming={upcomingBySlug.get(tour.slug)} />
              </FadeIn>
            ))}
          </div>
        ) : null}
      </section>

      <section className="border-t border-[var(--jade)]/10 bg-[color-mix(in_oklab,var(--mist)_94%,var(--jade)_6%)]">
        <div className="mx-auto max-w-6xl px-4 py-12 md:px-6 md:py-14 xl:max-w-7xl">
          <FadeIn>
            <div className="mx-auto max-w-xl">
              <InquiryTrust />
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
