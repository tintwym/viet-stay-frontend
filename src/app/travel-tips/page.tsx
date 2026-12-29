"use client";

import Link from "next/link";
import { PageContainer } from "@/components/page-container";
import { PageHero } from "@/components/page-hero";
import { useLocale } from "@/components/locale-provider";
import { localeAlt } from "@/lib/locale-alt";

export default function TravelTipsPage() {
  const { copy, tx, locale } = useLocale();

  return (
    <>
      <PageHero
        title={tx(copy.travelTipsTitle)}
        support={tx(copy.travelTipsSupport)}
        image="/images/stays/da-nang-hero.jpg"
        imageAlt={localeAlt(locale, "My Khe beach at golden hour in Da Nang", "ဒါနန်း မီခေကမ်း နေဝင်ချိန်", "Biển Mỹ Khê lúc nắng vàng ở Đà Nẵng")}
        compact
        wideSupport
      />
      <PageContainer as="section" pull>
        <div className="mx-auto max-w-3xl space-y-6">
          <article className="rounded-2xl border border-[var(--line)] bg-white/80 p-5 text-left">
            <h2 className="font-[family-name:var(--font-display),serif] text-xl text-[var(--jade-deep)]">
              {tx(copy.travelTipsVisaTitle)}
            </h2>
            <p className="mt-2 whitespace-pre-wrap text-sm leading-relaxed text-[var(--ink-soft)]">
              {tx(copy.travelTipsVisaBody)}
            </p>
          </article>
          <article className="rounded-2xl border border-[var(--line)] bg-white/80 p-5 text-left">
            <h2 className="font-[family-name:var(--font-display),serif] text-xl text-[var(--jade-deep)]">
              {tx(copy.travelTipsFlightTitle)}
            </h2>
            <p className="mt-2 whitespace-pre-wrap text-sm leading-relaxed text-[var(--ink-soft)]">
              {tx(copy.travelTipsFlightBody)}
            </p>
          </article>
          <article className="rounded-2xl border border-[var(--line)] bg-white/80 p-5 text-left">
            <h2 className="font-[family-name:var(--font-display),serif] text-xl text-[var(--jade-deep)]">
              {tx(copy.travelTipsMoneyTitle)}
            </h2>
            <p className="mt-2 whitespace-pre-wrap text-sm leading-relaxed text-[var(--ink-soft)]">
              {tx(copy.travelTipsMoneyBody)}
            </p>
          </article>
          <div className="rounded-2xl border border-[var(--line)] bg-white p-5 text-center shadow-[0_12px_36px_-28px_rgba(18,63,54,0.3)]">
            <div className="flex flex-wrap justify-center gap-3">
              <Link
                href="/phrases"
                className="inline-flex h-11 items-center justify-center rounded-full border border-[var(--jade)]/30 bg-white px-5 text-sm font-medium text-[var(--jade-deep)] hover:bg-[var(--mist)]"
              >
                {tx(copy.phrasesTitle)}
              </Link>
              <Link
                href="/booking"
                className="inline-flex h-11 items-center justify-center rounded-full bg-[var(--jade)] px-5 text-sm font-medium text-white hover:bg-[var(--jade-deep)]"
              >
                {tx(copy.navBooking)}
              </Link>
            </div>
          </div>
        </div>
      </PageContainer>
    </>
  );
}
