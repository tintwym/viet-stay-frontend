"use client";

import { Suspense } from "react";
import { BookingForm } from "@/components/booking-form";
import { InquiryTrust } from "@/components/inquiry-trust";
import { FadeIn } from "@/components/fade-in";
import { PageContainer } from "@/components/page-container";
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
      <PageContainer as="section" pull>
        <div className="max-w-2xl space-y-5">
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
        </div>
      </PageContainer>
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
