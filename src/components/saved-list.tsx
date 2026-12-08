"use client";

import Link from "next/link";
import { useEffect, useMemo } from "react";
import { Heart } from "lucide-react";
import { FadeIn } from "@/components/fade-in";
import { HomestayCard } from "@/components/homestay-card";
import { ErrorBlock, LoadingBlock } from "@/components/loading-block";
import { useLocale } from "@/components/locale-provider";
import { PackageCard } from "@/components/package-card";
import { TourCard } from "@/components/tour-card";
import { useApiData } from "@/hooks/use-api-data";
import { fetchHomestays, fetchPackages, fetchTours } from "@/lib/api";
import { useSaved, type SavedKey } from "@/lib/saved";

function loadCatalog() {
  return Promise.all([fetchHomestays(), fetchTours(), fetchPackages()]);
}

export function SavedList() {
  const { copy, tx } = useLocale();
  const { saved, prune } = useSaved();
  const catalog = useApiData(loadCatalog, []);

  const knownKeys = useMemo(() => {
    if (catalog.status !== "success") return null;
    const [allStays, allTours, allPackages] = catalog.data;
    return [
      ...allStays.map((stay) => `homestay:${stay.slug}` as SavedKey),
      ...allTours.map((tour) => `tour:${tour.slug}` as SavedKey),
      ...allPackages.map((pkg) => `package:${pkg.slug}` as SavedKey),
    ];
  }, [catalog]);

  useEffect(() => {
    if (knownKeys) prune(knownKeys);
  }, [knownKeys, prune]);

  const header = (
    <div>
      <h1 className="font-[family-name:var(--font-display),family-name:var(--font-myanmar)] text-4xl text-[var(--ink)] sm:text-5xl">
        {tx(copy.savedTitle)}
      </h1>
      <p className="mt-2 text-sm text-[var(--ink-soft)]">{tx(copy.savedSupport)}</p>
    </div>
  );

  if (catalog.status === "loading") {
    return (
      <>
        {header}
        <LoadingBlock />
      </>
    );
  }

  if (catalog.status === "error") {
    return (
      <>
        {header}
        <ErrorBlock onRetry={catalog.reload} />
      </>
    );
  }

  const [allStays, allTours, allPackages] = catalog.data;
  const stays = saved
    .filter((key) => key.startsWith("homestay:"))
    .map((key) => allStays.find((stay) => `homestay:${stay.slug}` === key))
    .filter((stay) => stay != null);
  const tours = saved
    .filter((key) => key.startsWith("tour:"))
    .map((key) => allTours.find((tour) => `tour:${tour.slug}` === key))
    .filter((tour) => tour != null);

  const packages = saved
    .filter((key) => key.startsWith("package:"))
    .map((key) => allPackages.find((pkg) => `package:${pkg.slug}` === key))
    .filter((pkg) => pkg != null);

  if (stays.length === 0 && tours.length === 0 && packages.length === 0) {
    return (
      <>
        {header}
        <div className="av-empty-panel mt-8 px-6 py-14 text-center">
          <Heart className="mx-auto size-10 text-[var(--ink-soft)]/40" strokeWidth={1.5} aria-hidden />
          <p className="mx-auto mt-4 max-w-sm text-sm text-[var(--ink-soft)]">
            {tx(copy.savedEmpty)}
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link
              href="/homestays"
              className="inline-flex h-11 items-center rounded-full bg-[var(--jade)] px-5 text-sm font-medium text-white hover:bg-[var(--jade-deep)]"
            >
              {tx(copy.navHomestays)}
            </Link>
            <Link
              href="/tours"
              className="inline-flex h-11 items-center rounded-full border border-[var(--ink-soft)]/20 bg-white px-5 text-sm font-medium text-[var(--ink)] hover:bg-[var(--mist)]"
            >
              {tx(copy.navTours)}
            </Link>
            <Link
              href="/packages"
              className="inline-flex h-11 items-center rounded-full border border-[var(--ink-soft)]/20 bg-white px-5 text-sm font-medium text-[var(--ink)] hover:bg-[var(--mist)]"
            >
              {tx(copy.navPackages)}
            </Link>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      {header}
      {stays.length > 0 ? (
        <section className="mt-10" aria-labelledby="saved-stays">
          <h2
            id="saved-stays"
            className="text-xs font-semibold tracking-[0.16em] text-[var(--lantern)] uppercase"
          >
            {tx(copy.savedStays)} · {stays.length}
          </h2>
          <div className="mt-4 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {stays.map((stay, i) => (
              <FadeIn key={stay.slug} delayMs={Math.min(i, 5) * 35}>
                <HomestayCard stay={stay} />
              </FadeIn>
            ))}
          </div>
        </section>
      ) : null}
      {tours.length > 0 ? (
        <section className="mt-12" aria-labelledby="saved-tours">
          <h2
            id="saved-tours"
            className="text-xs font-semibold tracking-[0.16em] text-[var(--lantern)] uppercase"
          >
            {tx(copy.savedTours)} · {tours.length}
          </h2>
          <div className="mt-4 grid gap-5 md:grid-cols-2 md:gap-6 xl:grid-cols-3">
            {tours.map((tour, i) => (
              <FadeIn key={tour.slug} delayMs={Math.min(i, 4) * 40}>
                <TourCard tour={tour} />
              </FadeIn>
            ))}
          </div>
        </section>
      ) : null}
      {packages.length > 0 ? (
        <section className="mt-12" aria-labelledby="saved-packages">
          <h2
            id="saved-packages"
            className="text-xs font-semibold tracking-[0.16em] text-[var(--lantern)] uppercase"
          >
            {tx(copy.navPackages)} · {packages.length}
          </h2>
          <div className="mt-4 grid gap-5 md:grid-cols-2 md:gap-6 xl:grid-cols-3">
            {packages.map((pkg, i) => (
              <FadeIn key={pkg.slug} delayMs={Math.min(i, 4) * 40}>
                <PackageCard pkg={pkg} />
              </FadeIn>
            ))}
          </div>
        </section>
      ) : null}
    </>
  );
}
