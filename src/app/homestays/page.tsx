"use client";

import {
  ErrorBlock,
  LoadingBlock,
  SampleDataNote,
} from "@/components/loading-block";
import { FadeIn } from "@/components/fade-in";
import { HomestayCard } from "@/components/homestay-card";
import { PageHero } from "@/components/page-hero";
import { useLocale } from "@/components/locale-provider";
import { useApiData } from "@/hooks/use-api-data";
import { fetchHomestays } from "@/lib/api";

export default function HomestaysPage() {
  const { copy, tx } = useLocale();
  const state = useApiData(fetchHomestays, []);

  return (
    <>
      <PageHero
        title={tx(copy.homestaysTitle)}
        support={tx(copy.homestaysSupport)}
        image="/images/hoi-an-house.jpg"
        imageAlt="Traditional wooden house in Hoi An"
      />
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16">
        {state.status === "success" ? (
          <div className="mb-8">
            <SampleDataNote />
          </div>
        ) : null}
        {state.status === "loading" ? <LoadingBlock /> : null}
        {state.status === "error" ? (
          <ErrorBlock message={state.error} onRetry={state.reload} />
        ) : null}
        {state.status === "success" && state.data.length === 0 ? (
          <p className="text-[var(--ink-soft)]">{tx(copy.emptyHomestays)}</p>
        ) : null}
        {state.status === "success" && state.data.length > 0 ? (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {state.data.map((stay, i) => (
              <FadeIn key={stay.slug} delayMs={i * 80}>
                <HomestayCard stay={stay} />
              </FadeIn>
            ))}
          </div>
        ) : null}
      </section>
    </>
  );
}
