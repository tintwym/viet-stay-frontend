"use client";

import Link from "next/link";
import { ErrorBlock, LoadingBlock } from "@/components/loading-block";
import { FadeIn } from "@/components/fade-in";
import { PackageCard } from "@/components/package-card";
import { PageContainer } from "@/components/page-container";
import { PageHero } from "@/components/page-hero";
import { useLocale } from "@/components/locale-provider";
import { localeAlt } from "@/lib/locale-alt";
import { useApiData } from "@/hooks/use-api-data";
import { fetchPackages } from "@/lib/api";
import type { TravelPackage } from "@/lib/types";

export function PackagesPageClient({
  initialPackages,
}: {
  initialPackages?: TravelPackage[] | null;
}) {
  const { copy, tx, locale } = useLocale();
  const state = useApiData(fetchPackages, [], initialPackages);

  return (
    <>
      <PageHero
        title={tx(copy.packagesTitle)}
        support={tx(copy.packagesSupport)}
        image="/images/sapa.jpg"
        imageAlt={localeAlt(locale, "Sapa terraces for coastal package journeys", "ကမ်းခြေ ပေါင်းစပ်ခရီးအတွက် ဆာပါ လယ်ကွက်လှေကား", "Ruộng bậc thang Sa Pa cho các gói ven biển")}
        compact
        homeHref="/"
        homeLabel={tx(copy.backToHome)}
      />
      <PageContainer as="section" pull>
        {state.status === "loading" ? <LoadingBlock /> : null}
        {state.status === "error" ? <ErrorBlock onRetry={state.reload} /> : null}
        {state.status === "success" && state.data.length === 0 ? (
          <div className="av-empty-panel mx-auto max-w-md px-6 py-12 text-center">
            <p className="text-sm text-[var(--ink-soft)]">{tx(copy.emptyPackages)}</p>
            <Link
              href="/booking"
              className="mt-5 inline-flex h-11 items-center rounded-full bg-[var(--jade)] px-6 text-sm font-medium text-white hover:bg-[var(--jade-deep)]"
            >
              {tx(copy.navBooking)}
            </Link>
          </div>
        ) : null}
        {state.status === "success" && state.data.length > 0 ? (
          <div className="grid gap-5 md:grid-cols-2 md:gap-6 lg:grid-cols-3">
            {state.data.map((pkg, i) => (
              <FadeIn key={pkg.slug} delayMs={Math.min(i, 4) * 50}>
                <PackageCard pkg={pkg} />
              </FadeIn>
            ))}
          </div>
        ) : null}
        <FadeIn className="mt-10 text-center">
          <Link
            href="/booking"
            className="text-sm font-medium text-[var(--jade-deep)] underline-offset-4 hover:underline"
          >
            {tx(copy.navBooking)} →
          </Link>
        </FadeIn>
      </PageContainer>
    </>
  );
}
