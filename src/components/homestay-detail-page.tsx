"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { ErrorBlock, LoadingBlock, NotFoundBlock } from "@/components/loading-block";
import { HomestayDetail } from "@/components/homestay-detail";
import { useLocale } from "@/components/locale-provider";
import { avPageClass } from "@/components/page-container";
import { useApiData } from "@/hooks/use-api-data";
import { fetchHomestay } from "@/lib/api";
import type { Homestay } from "@/lib/types";
import { cn } from "@/lib/utils";

export function HomestayDetailBody({
  initialStay,
}: {
  initialStay?: Homestay | null;
}) {
  const { copy, tx } = useLocale();
  const params = useParams<{ slug: string }>();
  const slug = params.slug;
  const state = useApiData(() => fetchHomestay(slug), [slug], initialStay);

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
        <NotFoundBlock
          backHref="/homestays"
          backLabel={tx(copy.backToHomestays)}
        />
      </div>
    );
  }

  if (state.status === "error") {
    return (
      <div className={cn(avPageClass, "pt-28 pb-16 text-center")}>
        <div className="mx-auto max-w-lg">
          <ErrorBlock onRetry={state.reload} />
          <Link
            href="/homestays"
            className="mt-4 inline-block text-sm font-medium text-[var(--jade)]"
          >
            ← {tx(copy.backToHomestays)}
          </Link>
        </div>
      </div>
    );
  }

  return <HomestayDetail stay={state.data} />;
}
