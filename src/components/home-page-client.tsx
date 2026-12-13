"use client";

import { useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ClipboardList,
  Compass,
  Layers,
  Map as MapIcon,
  Sparkles,
} from "lucide-react";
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
import { RecommendationsRail } from "@/components/recommendations-rail";
import {
  avPageAfterHeroClass,
  avPageClass,
  PageContainer,
} from "@/components/page-container";
import { TravelAlertsBanner } from "@/components/travel-alerts-banner";
import { cn } from "@/lib/utils";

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
        <div className="av-hero-scrim absolute inset-0" />
        <div className="av-hero-scrim-edge absolute inset-0" />
        <div className={cn(avPageClass, "relative flex min-h-[100svh] flex-col justify-end pb-[max(5.5rem,calc(env(safe-area-inset-bottom)+4.25rem))] pt-28 md:pb-24 xl:pb-28")}>
          <p className="av-hero-eyebrow animate-hero-rise text-xs font-semibold tracking-[0.18em] uppercase">
            {copy.brandMark}
          </p>
          <h1 className="av-hero-title animate-hero-rise-delay mt-3 max-w-xl font-[family-name:var(--font-display),family-name:var(--font-myanmar)] text-[1.85rem] leading-[1.28] [overflow-wrap:anywhere] md:mt-4 md:max-w-2xl md:text-5xl md:leading-[1.1] xl:text-[3.25rem]">
            {tx(copy.heroHeadline)}
          </h1>
          <p className="av-hero-support animate-hero-rise-delay-2 mt-3 max-w-sm text-sm leading-relaxed md:mt-4 md:max-w-lg md:text-lg">
            {tx(copy.heroSupport)}
          </p>
          {/* Stay + Tours · Packages + Plan (centered on mobile) */}
          <div className="animate-hero-rise-delay-2 mt-6 flex w-full max-w-xl flex-col items-center gap-3 sm:mt-8 md:max-w-2xl md:flex-row md:items-center md:justify-between md:gap-4">
            <div className="flex w-full flex-col gap-2.5 sm:w-auto sm:flex-row sm:flex-wrap sm:items-center sm:gap-3">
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
            </div>
            <div
              className="inline-flex w-fit max-w-full shrink-0 flex-wrap items-center justify-center gap-1 rounded-full bg-white/12 p-1 ring-1 ring-white/25 backdrop-blur-sm"
              aria-label="Featured tools"
            >
              <Link
                href="/packages"
                className="inline-flex h-10 items-center gap-1.5 rounded-full px-3.5 text-sm font-semibold text-white transition hover:bg-white/15 sm:h-9"
              >
                <Layers className="size-3.5 shrink-0 opacity-90" aria-hidden />
                {tx(copy.heroCtaPackages)}
              </Link>
              <Link
                href="/plan"
                className="inline-flex h-10 items-center gap-1.5 rounded-full bg-white px-3.5 text-sm font-semibold text-[var(--jade-deep)] shadow-sm transition hover:bg-white/90 sm:h-9"
              >
                <Sparkles className="size-3.5 shrink-0 opacity-90" aria-hidden />
                {tx(copy.heroCtaPlan)}
              </Link>
            </div>
          </div>
        </div>
      </section>

      <div className={cn("relative z-10", avPageAfterHeroClass)}>
        <TravelAlertsBanner />
      </div>

      <section className="av-bay-band border-y border-[var(--lagoon)]/12">
        <PageContainer className="py-10 md:py-12">
          <FadeIn>
            <h2 className="font-[family-name:var(--font-display),family-name:var(--font-myanmar)] text-3xl text-[var(--ink)] md:text-4xl">
              {tx(copy.howItWorks)}
            </h2>
          </FadeIn>
          <div className="mt-6 grid gap-8 md:grid-cols-3 md:gap-6">
            {[
              { title: copy.step1Title, body: copy.step1Body, icon: MapIcon },
              { title: copy.step2Title, body: copy.step2Body, icon: ClipboardList },
              { title: copy.step3Title, body: copy.step3Body, icon: Compass },
            ].map((step, i) => {
              const Icon = step.icon;
              return (
              <FadeIn key={step.title.en} delayMs={i * 60}>
                <div className="flex size-11 items-center justify-center rounded-2xl bg-[var(--jade)]/10 text-[var(--jade-deep)]">
                  <Icon className="size-5" aria-hidden />
                </div>
                <p className="mt-3 text-xs font-semibold tracking-[0.16em] text-[var(--lagoon)] uppercase">
                  0{i + 1}
                </p>
                <h3 className="mt-2 font-[family-name:var(--font-display),family-name:var(--font-myanmar)] text-2xl text-[var(--ink)]">
                  {tx(step.title)}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--ink-soft)]">
                  {tx(step.body)}
                </p>
              </FadeIn>
            );
            })}
          </div>
        </PageContainer>
      </section>

      <RecommendationsRail />

      <PageContainer as="section" className="py-10 md:py-12">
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
      </PageContainer>

      <PageContainer as="section" className="py-10 md:py-12">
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
      </PageContainer>

      <PageContainer as="section" className="py-10 md:py-12">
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
      </PageContainer>

      <section className="av-bay-band-soft border-t border-[var(--lagoon)]/12">
        <PageContainer className="py-10 md:py-12">
          <FadeIn>
            <div className="mx-auto max-w-xl">
              <InquiryTrust align="center" />
            </div>
          </FadeIn>
        </PageContainer>
      </section>
    </>
  );
}
