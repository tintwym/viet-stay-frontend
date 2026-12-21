"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { ErrorBlock, LoadingBlock, NotFoundBlock } from "@/components/loading-block";
import { TourDetail } from "@/components/tour-detail";
import { useLocale } from "@/components/locale-provider";
import { avPageClass } from "@/components/page-container";
import { useApiData } from "@/hooks/use-api-data";
import { fetchTour } from "@/lib/api";
import type { Tour } from "@/lib/types";
import { cn } from "@/lib/utils";

export function TourDetailBody({
  initialTour,
}: {
  initialTour?: Tour | null;
}) {
  const { copy, tx } = useLocale();
  const params = useParams<{ slug: string }>();
  const slug = params.slug;
  const state = useApiData(() => fetchTour(slug), [slug], initialTour);

  if (state.status === "loading") {
    return (
      <div className="pt-28">
        <LoadingBlock />
      </div>
    );
  }

  if (state.status === "error" && state.notFound) {
    return (
      <div className={cn(avPageClass, "pt-28 pb-16")}>
        <NotFoundBlock backHref="/tours" backLabel={tx(copy.backToTours)} />
      </div>
    );
  }

  if (state.status === "error") {
    return (
      <div className={cn(avPageClass, "pt-28 pb-16 text-center")}>
        <div className="mx-auto max-w-lg">
          <ErrorBlock onRetry={state.reload} />
          <Link
            href="/tours"
            className="mt-4 inline-block text-sm font-medium text-[var(--jade)]"
          >
            ← {tx(copy.backToTours)}
          </Link>
        </div>
      </div>
    );
  }

  return <TourDetail tour={state.data} />;
}
