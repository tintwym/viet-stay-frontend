"use client";

import { PageContainer } from "@/components/page-container";
import { PageHero } from "@/components/page-hero";
import { PlanWorkspace } from "@/components/plan-workspace";
import { FadeIn } from "@/components/fade-in";
import { useLocale } from "@/components/locale-provider";
import { localeAlt } from "@/lib/locale-alt";

export default function PlanPage() {
  const { copy, tx, locale } = useLocale();

  return (
    <>
      <PageHero
        title={tx(copy.planTitle)}
        support={tx(copy.planSupport)}
        image="/images/mekong.jpg"
        imageAlt={localeAlt(locale, "Quiet Mekong Delta waterways at soft light", "အလင်းပျော့မှာ မဲခေါင် ရေလမ်းများ", "Kênh rạch Đồng bằng sông Cửu Long trong ánh sáng dịu")}
        compact
        strongScrim
        homeHref="/"
        homeLabel={tx(copy.backToHome)}
      />
      <PageContainer as="section" pull>
        <FadeIn>
          <PlanWorkspace />
        </FadeIn>
      </PageContainer>
    </>
  );
}
