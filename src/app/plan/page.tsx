"use client";

import { PageContainer } from "@/components/page-container";
import { PageHero } from "@/components/page-hero";
import { PlanWorkspace } from "@/components/plan-workspace";
import { FadeIn } from "@/components/fade-in";
import { useLocale } from "@/components/locale-provider";

export default function PlanPage() {
  const { copy, tx } = useLocale();

  return (
    <>
      <PageHero
        title={tx(copy.planTitle)}
        support={tx(copy.planSupport)}
        image="/images/mekong.jpg"
        imageAlt="Quiet Mekong Delta waterways at soft light"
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
