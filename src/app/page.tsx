"use client";

import Image from "next/image";
import Link from "next/link";
import { ErrorBlock, LoadingBlock } from "@/components/loading-block";
import { FadeIn } from "@/components/fade-in";
import { HomestayCard } from "@/components/homestay-card";
import { TourCard } from "@/components/tour-card";
import { useLocale } from "@/components/locale-provider";
import { useApiData } from "@/hooks/use-api-data";
import { fetchHomestays, fetchTours } from "@/lib/api";

export default function HomePage() {
  const { copy, tx } = useLocale();
  const toursState = useApiData(fetchTours, []);
  const staysState = useApiData(fetchHomestays, []);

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
        <div className="absolute inset-0 bg-[linear-gradient(180deg,color-mix(in_oklab,var(--jade-deep)_48%,transparent)_0%,color-mix(in_oklab,var(--jade-deep)_22%,transparent)_42%,color-mix(in_oklab,var(--mist)_35%,transparent)_78%,var(--mist)_100%)]" />
        <div className="relative mx-auto flex min-h-[100svh] max-w-6xl flex-col justify-end px-4 pb-[max(3.5rem,env(safe-area-inset-bottom))] pt-28 md:px-6 md:pb-24 xl:max-w-7xl xl:pb-28">
          <p className="animate-hero-rise font-[family-name:var(--font-display),family-name:var(--font-myanmar)] text-4xl text-white drop-shadow md:text-6xl xl:text-7xl">
            {copy.brandMark}
          </p>
          <h1 className="animate-hero-rise-delay mt-3 max-w-xl font-[family-name:var(--font-display),family-name:var(--font-myanmar)] text-[1.75rem] leading-[1.25] text-white md:mt-4 md:max-w-2xl md:text-4xl md:leading-[1.12] xl:text-[2.75rem]">
            {tx(copy.heroHeadline)}
          </h1>
          <p className="animate-hero-rise-delay-2 mt-3 max-w-sm text-sm text-white/90 md:mt-4 md:max-w-lg md:text-lg">
            {tx(copy.heroSupport)}
          </p>
          <div className="animate-hero-rise-delay-2 mt-6 flex flex-col gap-2.5 md:mt-8 md:flex-row md:flex-wrap md:items-center md:gap-3">
            <Link
              href="/homestays"
              className="inline-flex h-11 items-center justify-center rounded-full bg-white px-6 text-sm font-medium text-[var(--jade-deep)] transition hover:bg-white/90"
            >
              {tx(copy.heroCtaHomestays)}
            </Link>
            <Link
              href="/tours"
              className="inline-flex h-11 items-center justify-center rounded-full border border-white/65 bg-[var(--jade-deep)]/30 px-6 text-sm font-medium text-white backdrop-blur-sm transition hover:bg-[var(--jade-deep)]/50"
            >
              {tx(copy.heroCtaTours)}
            </Link>
            <Link
              href="/plan"
              className="py-1 text-sm font-medium text-white/85 underline-offset-4 hover:text-white hover:underline md:ml-1 md:py-0"
            >
              {tx(copy.heroCtaPlan)}
            </Link>
          </div>
        </div>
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
          <div className="mt-8 grid gap-5 md:grid-cols-2 md:gap-6 xl:grid-cols-3">
            {toursState.data.map((tour, i) => (
              <FadeIn key={tour.slug} delayMs={Math.min(i, 4) * 40}>
                <TourCard tour={tour} />
              </FadeIn>
            ))}
          </div>
        ) : null}
      </section>

      <section className="border-y border-[var(--jade)]/10 bg-[var(--jade)]/[0.06]">
        <div className="mx-auto max-w-6xl px-4 py-14 md:px-6 md:py-16 xl:max-w-7xl xl:py-20">
          <FadeIn>
            <h2 className="font-[family-name:var(--font-display),family-name:var(--font-myanmar)] text-3xl text-[var(--ink)] md:text-4xl">
              {tx(copy.howItWorks)}
            </h2>
          </FadeIn>
          <div className="mt-10 grid gap-10 md:grid-cols-3 md:gap-8 xl:gap-12">
            {[
              { title: copy.step1Title, body: copy.step1Body },
              { title: copy.step2Title, body: copy.step2Body },
              { title: copy.step3Title, body: copy.step3Body },
            ].map((step, i) => (
              <FadeIn key={step.title.en} delayMs={i * 60}>
                <p className="text-xs font-semibold tracking-[0.16em] text-[var(--jade)] uppercase">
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
          <div className="mt-8 grid gap-5 md:grid-cols-2 md:gap-6 xl:grid-cols-3">
            {staysState.data.slice(0, 3).map((stay, i) => (
              <FadeIn key={stay.slug} delayMs={Math.min(i, 4) * 40}>
                <HomestayCard stay={stay} />
              </FadeIn>
            ))}
          </div>
        ) : null}
      </section>
    </>
  );
}
