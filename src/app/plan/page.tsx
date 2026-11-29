"use client";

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
        image="/images/ha-long.jpg"
        imageAlt="Ha Long Bay limestone islands"
        compact
      />
      <section className="relative z-10 mx-auto -mt-6 max-w-6xl px-4 pb-16 sm:-mt-8 sm:px-6 sm:pb-20">
        <FadeIn>
          <PlanWorkspace />
        </FadeIn>
      </section>
    </>
  );
}
