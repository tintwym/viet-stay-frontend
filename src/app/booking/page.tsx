"use client";

import { Suspense } from "react";
import { BookingForm } from "@/components/booking-form";
import { InquiryTrust } from "@/components/inquiry-trust";
import { FadeIn } from "@/components/fade-in";
import { PageContainer } from "@/components/page-container";
import { PageHero } from "@/components/page-hero";
import { useLocale } from "@/components/locale-provider";
import { localeAlt } from "@/lib/locale-alt";

function BookingContent() {
  const { copy, tx, locale } = useLocale();

  return (
    <>
      <PageHero
        title={tx(copy.bookingTitle)}
        support={tx(copy.bookingSupport)}
        image="/images/stays/da-nang-hero.jpg"
        imageAlt={localeAlt(locale, "Da Nang coastline at soft morning light", "မနက်ခင်းအလင်းမှာ ဒါနန်း ကမ်းရိုးတန်း", "Bờ biển Đà Nẵng trong nắng sớm")}
        compact
        homeHref="/"
        homeLabel={tx(copy.backToHome)}
      />
      <PageContainer as="section" pull>
        <div className="mx-auto flex w-full max-w-2xl flex-col items-stretch gap-5">
          <FadeIn>
            <div className="av-marketing-surface p-5 sm:p-8">
              <BookingForm />
            </div>
          </FadeIn>
          <FadeIn delayMs={40}>
            <InquiryTrust />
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
