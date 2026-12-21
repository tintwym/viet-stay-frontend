"use client";

import { useParams } from "next/navigation";
import { ErrorBlock, LoadingBlock } from "@/components/loading-block";
import { PackageDetail } from "@/components/package-detail";
import { useApiData } from "@/hooks/use-api-data";
import { fetchBookingTargets, fetchPackage } from "@/lib/api";
import type { TravelPackage } from "@/lib/types";

type PackageDetailData = {
  pkg: TravelPackage;
  labels: Record<string, { en: string; my: string }>;
};

export function PackageDetailBody({
  initialData,
}: {
  initialData?: PackageDetailData | null;
}) {
  const params = useParams<{ slug: string }>();
  const slug = params.slug;
  const state = useApiData(
    () =>
      Promise.all([fetchPackage(slug), fetchBookingTargets()]).then(([pkg, targets]) => ({
        pkg,
        labels: Object.fromEntries(targets.map((t) => [t.value, t.label])) as Record<
          string,
          { en: string; my: string }
        >,
      })),
    [slug],
    initialData,
  );

  if (state.status === "loading") return <LoadingBlock />;
  if (state.status === "error") return <ErrorBlock onRetry={state.reload} />;
  return <PackageDetail pkg={state.data.pkg} itemLabels={state.data.labels} />;
}
