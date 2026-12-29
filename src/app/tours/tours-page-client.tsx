"use client";

import { ErrorBlock, LoadingBlock } from "@/components/loading-block";
import { PageContainer } from "@/components/page-container";
import { PageHero } from "@/components/page-hero";
import { TourBrowser } from "@/components/tour-browser";
import { useLocale } from "@/components/locale-provider";
import { localeAlt } from "@/lib/locale-alt";
import { useApiData } from "@/hooks/use-api-data";
import { fetchTours } from "@/lib/api";
import type { Tour } from "@/lib/types";

export function ToursPageClient({
  initialTours,
}: {
  initialTours?: Tour[] | null;
}) {
  const { copy, tx, locale } = useLocale();
  const state = useApiData(fetchTours, [], initialTours);

  return (
    <>
      <PageHero
        title={tx(copy.toursTitle)}
        support={tx(copy.toursSupport)}
        image="/images/sapa.jpg"
        imageAlt={localeAlt(locale, "Rice terraces in Sa Pa, Vietnam", "ဗီယက်နမ် ဆာပါရှိ လယ်ကွက်လှေကားများ", "Ruộng bậc thang ở Sa Pa, Việt Nam")}
      />
      <PageContainer as="section" pull>
        {state.status === "loading" ? <LoadingBlock /> : null}
        {state.status === "error" ? (
          <ErrorBlock onRetry={state.reload} />
        ) : null}
        {state.status === "success" && state.data.length === 0 ? (
          <p className="text-[var(--ink-soft)]">{tx(copy.emptyTours)}</p>
        ) : null}
        {state.status === "success" && state.data.length > 0 ? (
          <TourBrowser tours={state.data} />
        ) : null}
      </PageContainer>
    </>
  );
}
