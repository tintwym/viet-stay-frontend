"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { ErrorBlock, LoadingBlock, NotFoundBlock } from "@/components/loading-block";
import { HomestayDetail } from "@/components/homestay-detail";
import { useLocale } from "@/components/locale-provider";
import { useApiData } from "@/hooks/use-api-data";
import { fetchHomestay } from "@/lib/api";

export function HomestayDetailBody() {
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

  if (state.status === "error" && state.notFound) {
    return (
      <div className="px-4 pt-28 pb-16">
        <NotFoundBlock
          backHref="/homestays"
          backLabel={tx(copy.backToHomestays)}
        />
      </div>
    );
  }

  if (state.status === "error") {
    return (
      <div className="mx-auto max-w-lg px-4 pt-28 pb-16 text-center">
        <ErrorBlock onRetry={state.reload} />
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
