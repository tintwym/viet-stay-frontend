"use client";

import { Suspense } from "react";
import { BookingForm } from "@/components/booking-form";
import { InquiryTrust } from "@/components/inquiry-trust";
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
      <section className="relative z-10 mx-auto -mt-8 max-w-2xl px-4 pb-8 sm:-mt-10 sm:px-6 sm:pb-20">
        <FadeIn>
          <div className="space-y-5">
            <div className="hidden sm:block">
              <InquiryTrust />
            </div>
            <div className="av-marketing-surface p-5 sm:p-8">
              <BookingForm />
            </div>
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
