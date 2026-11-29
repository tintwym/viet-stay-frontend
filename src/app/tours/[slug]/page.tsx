"use client";

import { Suspense } from "react";
import { useParams } from "next/navigation";
import { ErrorBlock, LoadingBlock } from "@/components/loading-block";
import { TourDetail } from "@/components/tour-detail";
import { useApiData } from "@/hooks/use-api-data";
import { fetchTour } from "@/lib/api";

function TourDetailBody() {
  const params = useParams<{ slug: string }>();
  const slug = params.slug;
  const state = useApiData(() => fetchTour(slug), [slug]);

  if (state.status === "loading") {
    return (
      <div className="pt-28">
        <LoadingBlock />
      </div>
    );
  }

  if (state.status === "error") {
    return (
      <div className="pt-28">
        <ErrorBlock message={state.error} />
      </div>
    );
  }

  return <TourDetail tour={state.data} />;
}

export default function TourDetailPage() {
  return (
    <Suspense
      fallback={
        <div className="pt-28">
          <LoadingBlock />
        </div>
      }
    >
      <TourDetailBody />
    </Suspense>
  );
}
