"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { FadeIn } from "@/components/fade-in";
import { HomestayCard } from "@/components/homestay-card";
import { ErrorBlock, LoadingBlock } from "@/components/loading-block";
import { PageContainer } from "@/components/page-container";
import { PackageCard } from "@/components/package-card";
import { TourCard } from "@/components/tour-card";
import { useLocale } from "@/components/locale-provider";
import {
  fetchHomestays,
  fetchPackages,
  fetchPublicSavedShare,
  fetchTours,
} from "@/lib/api";
import type { Homestay, PublicSavedShare, Tour, TravelPackage } from "@/lib/types";

export default function SharedSavedPage() {
  const { copy, tx } = useLocale();
  const params = useParams<{ token: string }>();
  const token = params.token;
  const [share, setShare] = useState<PublicSavedShare | null>(null);
  const [stays, setStays] = useState<Homestay[]>([]);
  const [tours, setTours] = useState<Tour[]>([]);
  const [packages, setPackages] = useState<TravelPackage[]>([]);
  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!token) return;
    setLoading(true);
    setError(false);
    fetchPublicSavedShare(token)
      .then(async (nextShare) => {
        setShare(nextShare);
        const keys = new Set(nextShare.items.map((item) => `${item.kind}:${item.slug}`));
        const [allStays, allTours, allPackages] = await Promise.all([
          fetchHomestays().catch(() => [] as Homestay[]),
          fetchTours().catch(() => [] as Tour[]),
          fetchPackages().catch(() => [] as TravelPackage[]),
        ]);
        setStays(allStays.filter((stay) => keys.has(`homestay:${stay.slug}`)));
        setTours(allTours.filter((tour) => keys.has(`tour:${tour.slug}`)));
        setPackages(allPackages.filter((pkg) => keys.has(`package:${pkg.slug}`)));
      })
      .catch(() => setError(true))
      .finally(() => setLoading(false));
  }, [token]);

  return (
    <PageContainer as="section" padTop>
      <h1 className="font-[family-name:var(--font-display),family-name:var(--font-myanmar)] text-4xl text-[var(--ink)] sm:text-5xl">
        {tx(copy.savedShareTitle)}
      </h1>
      {share ? (
        <p className="mt-2 text-sm text-[var(--ink-soft)]">
          {share.ownerFirstName}
        </p>
      ) : null}

      {loading ? <LoadingBlock /> : null}
      {error ? <ErrorBlock onRetry={() => window.location.reload()} /> : null}

      {!loading && !error && share ? (
        stays.length + tours.length + packages.length === 0 ? (
          <p className="mt-8 text-sm text-[var(--ink-soft)]">{tx(copy.savedShareEmpty)}</p>
        ) : (
          <div className="mt-10 space-y-12">
            {stays.length > 0 ? (
              <section>
                <h2 className="text-xs font-semibold tracking-[0.16em] text-[var(--lantern)] uppercase">
                  {tx(copy.savedStays)}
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
              <section>
                <h2 className="text-xs font-semibold tracking-[0.16em] text-[var(--lantern)] uppercase">
                  {tx(copy.savedTours)}
                </h2>
                <div className="mt-4 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                  {tours.map((tour, i) => (
                    <FadeIn key={tour.slug} delayMs={Math.min(i, 4) * 40}>
                      <TourCard tour={tour} />
                    </FadeIn>
                  ))}
                </div>
              </section>
            ) : null}
            {packages.length > 0 ? (
              <section>
                <h2 className="text-xs font-semibold tracking-[0.16em] text-[var(--lantern)] uppercase">
                  {tx(copy.navPackages)}
                </h2>
                <div className="mt-4 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                  {packages.map((pkg, i) => (
                    <FadeIn key={pkg.slug} delayMs={Math.min(i, 4) * 40}>
                      <PackageCard pkg={pkg} />
                    </FadeIn>
                  ))}
                </div>
              </section>
            ) : null}
            <Link
              href="/saved"
              className="inline-flex text-sm font-medium text-[var(--jade-deep)] underline-offset-2 hover:underline"
            >
              {tx(copy.navSaved)}
            </Link>
          </div>
        )
      ) : null}
    </PageContainer>
  );
}
