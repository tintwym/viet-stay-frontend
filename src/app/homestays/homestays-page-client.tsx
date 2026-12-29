"use client";

import { ErrorBlock, LoadingBlock } from "@/components/loading-block";
import { PageContainer } from "@/components/page-container";
import { PageHero } from "@/components/page-hero";
import { StaySearch } from "@/components/stay-search";
import { useLocale } from "@/components/locale-provider";
import { localeAlt } from "@/lib/locale-alt";
import { useApiData } from "@/hooks/use-api-data";
import { fetchHomestays } from "@/lib/api";
import type { Homestay } from "@/lib/types";

export function HomestaysPageClient({
  initialStays,
}: {
  initialStays?: Homestay[] | null;
}) {
  const { copy, tx, locale } = useLocale();
  const state = useApiData(fetchHomestays, [], initialStays);

  return (
    <>
      <PageHero
        title={tx(copy.homestaysTitle)}
        support={tx(copy.homestaysSupport)}
        image="/images/stays/da-nang-hero.jpg"
        imageAlt={localeAlt(locale, "Sunlit beach shoreline near Da Nang", "ဒါနန်းအနီး နေရောင် ကမ်းခြေ", "Bờ biển nắng gần Đà Nẵng")}
        compact
      />
      <PageContainer as="section" pull>
        {state.status === "error" ? <ErrorBlock onRetry={state.reload} /> : null}
        {state.status === "loading" ? <LoadingBlock /> : null}
        {state.status === "success" ? <StaySearch initialStays={state.data} /> : null}
      </PageContainer>
    </>
  );
}
