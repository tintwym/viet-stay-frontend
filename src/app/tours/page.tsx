"use client";

import { ErrorBlock, LoadingBlock } from "@/components/loading-block";
import { FadeIn } from "@/components/fade-in";
import { PageHero } from "@/components/page-hero";
import { TourCard } from "@/components/tour-card";
import { useLocale } from "@/components/locale-provider";
import { useApiData } from "@/hooks/use-api-data";
import { fetchTours } from "@/lib/api";

export default function ToursPage() {
  const { copy, tx } = useLocale();
  const state = useApiData(fetchTours, []);

  return (
    <>
      <PageHero
        title={tx(copy.toursTitle)}
        support={tx(copy.toursSupport)}
        image="/images/sapa.jpg"
        imageAlt="Rice terraces in Sa Pa, Vietnam"
      />
      <section className="mx-auto max-w-6xl px-4 py-12 md:px-6 md:py-14 xl:max-w-7xl">
        {state.status === "loading" ? <LoadingBlock /> : null}
        {state.status === "error" ? (
          <ErrorBlock onRetry={state.reload} />
        ) : null}
        {state.status === "success" && state.data.length === 0 ? (
          <p className="text-[var(--ink-soft)]">{tx(copy.emptyTours)}</p>
        ) : null}
        {state.status === "success" && state.data.length > 0 ? (
          <div className="grid gap-5 md:grid-cols-2 md:gap-6 xl:grid-cols-3">
            {state.data.map((tour, i) => (
              <FadeIn key={tour.slug} delayMs={Math.min(i, 4) * 40}>
                <TourCard tour={tour} />
              </FadeIn>
            ))}
          </div>
        ) : null}
      </section>
    </>
  );
}
