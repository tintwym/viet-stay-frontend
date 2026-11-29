"use client";

import Link from "next/link";
import { Suspense } from "react";
import { useParams } from "next/navigation";
import { ErrorBlock, LoadingBlock } from "@/components/loading-block";
import { HomestayDetail } from "@/components/homestay-detail";
import { useLocale } from "@/components/locale-provider";
import { useApiData } from "@/hooks/use-api-data";
import { fetchHomestay } from "@/lib/api";

function HomestayDetailBody() {
  const { copy, tx } = useLocale();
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
      <div className="mx-auto max-w-lg px-4 pt-28 text-center">
        <ErrorBlock message={state.error} onRetry={state.reload} />
        <p className="mt-2 text-sm text-[var(--ink-soft)]">
          {tx(copy.notFoundBody)}
        </p>
        <Link
          href="/homestays"
          className="mt-4 inline-block text-sm font-medium text-[var(--jade)]"
        >
          ← {tx(copy.backToHomestays)}
        </Link>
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
