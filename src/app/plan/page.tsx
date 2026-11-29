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
      />
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
        <FadeIn>
          <PlanWorkspace />
        </FadeIn>
      </section>
    </>
  );
}
