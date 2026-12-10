"use client";

import { useEffect, useState } from "react";
import { ErrorBlock, LoadingBlock } from "@/components/loading-block";
import { PageHero } from "@/components/page-hero";
import { StaySearch } from "@/components/stay-search";
import { useLocale } from "@/components/locale-provider";
import { fetchHomestays } from "@/lib/api";
import type { Homestay } from "@/lib/types";

export function HomestaysPageClient({
  initialStays,
}: {
  initialStays?: Homestay[] | null;
}) {
  const { copy, tx } = useLocale();
  const [stays, setStays] = useState<Homestay[] | null>(initialStays ?? null);
  const [error, setError] = useState(false);

  useEffect(() => {
    if (initialStays?.length) return;
    let active = true;
    fetchHomestays()
      .then((data) => {
        if (!active) return;
        setStays(data);
      })
      .catch(() => {
        if (!active) return;
        setError(true);
      });
    return () => {
      active = false;
    };
  }, [initialStays]);

  return (
    <>
      <PageHero
        title={tx(copy.homestaysTitle)}
        support={tx(copy.homestaysSupport)}
        image="/images/stays/da-nang-hero.jpg"
        imageAlt="Sunlit beach shoreline near Da Nang"
        compact
      />
      <section className="relative z-10 mx-auto -mt-6 max-w-6xl px-4 pb-16 md:-mt-10 md:px-6 md:pb-20 xl:max-w-7xl xl:-mt-12">
        {error ? (
          <ErrorBlock
            onRetry={() => {
              setError(false);
              setStays(null);
              fetchHomestays()
                .then(setStays)
                .catch(() => setError(true));
            }}
          />
        ) : null}
        {!error && stays === null ? <LoadingBlock /> : null}
        {!error && stays ? <StaySearch initialStays={stays} /> : null}
      </section>
    </>
  );
}