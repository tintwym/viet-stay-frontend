"use client";

import { Suspense } from "react";
import { useParams } from "next/navigation";
import { ErrorBlock, LoadingBlock } from "@/components/loading-block";
import { HomestayDetail } from "@/components/homestay-detail";
import { useApiData } from "@/hooks/use-api-data";
import { fetchHomestay } from "@/lib/api";

function HomestayDetailBody() {
  const params = useParams<{ slug: string }>();
  const slug = params.slug;
  const state = useApiData(() => fetchHomestay(slug), [slug]);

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

  return <HomestayDetail stay={state.data} />;
}

export default function HomestayDetailPage() {
  return (
    <Suspense
      fallback={
        <div className="pt-28">
          <LoadingBlock />
        </div>
      }
    >
      <HomestayDetailBody />
    </Suspense>
  );
}
