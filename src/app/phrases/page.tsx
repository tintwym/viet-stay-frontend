"use client";

import { PageContainer } from "@/components/page-container";
import { PageHero } from "@/components/page-hero";
import { useLocale } from "@/components/locale-provider";
import { TRAVEL_PHRASES } from "@/lib/travel-phrases";

export default function PhrasesPage() {
  const { locale, copy, tx } = useLocale();

  return (
    <>
      <PageHero
        title={tx(copy.phrasesTitle)}
        support={tx(copy.phrasesSupport)}
        image="/images/hoi-an.jpg"
        imageAlt="Red lanterns glowing at night in Hoi An"
        compact
      />
      <PageContainer as="section" pull>
        <div className="mx-auto max-w-3xl space-y-3">
          {TRAVEL_PHRASES.map((phrase) => {
            const primary = locale === "my" ? phrase.my : locale === "vi" ? phrase.vi : phrase.en;
            const secondary =
              locale === "my" ? phrase.vi : locale === "vi" ? phrase.my : phrase.vi;
            const tertiary = locale === "en" ? phrase.my : phrase.en;
            return (
              <article
                key={phrase.id}
                className="rounded-2xl border border-[var(--line)] bg-white/80 px-4 py-3.5 text-center shadow-[0_8px_24px_-18px_rgba(18,63,54,0.35)]"
              >
                <p className="text-base font-semibold text-[var(--ink)]">{primary}</p>
                <p className="mt-1 font-[family-name:var(--font-myanmar)] text-lg text-[var(--jade)]">
                  {secondary}
                </p>
                <p className="mt-0.5 text-sm text-[var(--ink-soft)]">{tertiary}</p>
                <p className="mt-2 text-xs tracking-wide text-[var(--lantern)]">
                  <span className="font-semibold uppercase">{tx(copy.phrasesPronounce)}</span>
                  <span className="mx-1.5 text-[var(--ink-soft)]/40">·</span>
                  <span className="italic text-[var(--ink-soft)]">{phrase.pronounce}</span>
                </p>
              </article>
            );
          })}
        </div>
      </PageContainer>
    </>
  );
}
