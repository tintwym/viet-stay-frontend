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
      />
      <section className="mx-auto max-w-2xl px-4 py-14 sm:px-6 sm:py-16">
        <FadeIn>
          <div className="rounded-3xl border border-[var(--ink-soft)]/10 bg-white/80 p-6 shadow-sm backdrop-blur sm:p-8">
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
