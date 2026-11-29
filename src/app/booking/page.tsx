"use client";

import { Suspense } from "react";
import { BookingForm } from "@/components/booking-form";
import { FadeIn } from "@/components/fade-in";
import { PageHero } from "@/components/page-hero";
import { useLocale } from "@/components/locale-provider";

function BookingContent() {
  const { copy, tx } = useLocale();

  return (
    <>
      <PageHero
        title={tx(copy.bookingTitle)}
        support={tx(copy.bookingSupport)}
        image="/images/mekong.jpg"
        imageAlt="Green Mekong Delta waterways"
        compact
      />
      <section className="relative z-10 mx-auto -mt-8 max-w-2xl px-4 pb-16 sm:-mt-10 sm:px-6 sm:pb-20">
        <FadeIn>
          <div className="rounded-[1.75rem] border border-[var(--ink-soft)]/10 bg-white p-6 shadow-[0_18px_50px_-28px_rgba(18,63,54,0.45)] sm:p-8">
            <BookingForm />
          </div>
        </FadeIn>
      </section>
    </>
  );
}

export default function BookingPage() {
  return (
    <Suspense fallback={<div className="min-h-[50vh]" />}>
      <BookingContent />
    </Suspense>
  );
}
