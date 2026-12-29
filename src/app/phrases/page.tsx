"use client";

import { useEffect, useRef, useState } from "react";
import { Volume2 } from "lucide-react";
import { PageContainer } from "@/components/page-container";
import { PageHero } from "@/components/page-hero";
import { useLocale } from "@/components/locale-provider";
import { localeAlt } from "@/lib/locale-alt";
import { TRAVEL_PHRASES, type TravelPhrase } from "@/lib/travel-phrases";
import { cn } from "@/lib/utils";

function vietnameseVoice(): SpeechSynthesisVoice | undefined {
  return window.speechSynthesis
    .getVoices()
    .find((voice) => voice.lang.toLowerCase().replace("_", "-").startsWith("vi"));
}

export default function PhrasesPage() {
  const { locale, copy, tx } = useLocale();
  const [playing, setPlaying] = useState<string | null>(null);
  const [unavailable, setUnavailable] = useState<string | null>(null);

  const current = useRef<SpeechSynthesisUtterance | null>(null);

  useEffect(() => {
    if (!("speechSynthesis" in window)) return;
    // Some browsers only load voices after the first request.
    window.speechSynthesis.getVoices();
    return () => {
      current.current = null;
      window.speechSynthesis.cancel();
      setPlaying(null);
    };
  }, []);

  function speak(phrase: TravelPhrase) {
    const synth = "speechSynthesis" in window ? window.speechSynthesis : null;
    const voice = synth ? vietnameseVoice() : undefined;
    if (!synth || (!voice && synth.getVoices().length > 0)) {
      setUnavailable(phrase.id);
      return;
    }
    const utterance = new SpeechSynthesisUtterance(phrase.vi.replaceAll(" / ", ". "));
    current.current = utterance;
    synth.cancel();
    utterance.lang = "vi-VN";
    utterance.rate = 0.85;
    if (voice) utterance.voice = voice;
    const done = () => {
      if (current.current !== utterance) return;
      current.current = null;
      setPlaying(null);
    };
    utterance.onend = done;
    utterance.onerror = (event) => {
      if (current.current !== utterance) return;
      done();
      if (event.error !== "interrupted" && event.error !== "canceled") setUnavailable(phrase.id);
    };
    setUnavailable(null);
    setPlaying(phrase.id);
    synth.speak(utterance);
  }

  return (
    <>
      <PageHero
        title={tx(copy.phrasesTitle)}
        support={tx(copy.phrasesSupport)}
        image="/images/hoi-an.jpg"
        imageAlt={localeAlt(locale, "Red lanterns glowing at night in Hoi An", "ဟွိုင်အန်ညတွင် တောက်ပသော အနီရောင် မီးပုံးများ", "Đèn lồng đỏ sáng đêm ở Hội An")}
        compact
      />
      <PageContainer as="section" pull>
        <div className="mx-auto max-w-3xl space-y-3">
          {TRAVEL_PHRASES.map((phrase) => {
            const primary = locale === "my" ? phrase.my : locale === "vi" ? phrase.vi : phrase.en;
            const secondary =
              locale === "my" ? phrase.vi : locale === "vi" ? phrase.my : phrase.vi;
            const tertiary = locale === "en" ? phrase.my : phrase.en;
            const active = playing === phrase.id;
            return (
              <article
                key={phrase.id}
                className="flex items-start justify-between gap-4 rounded-2xl border border-[var(--line)] bg-white/80 px-4 py-3.5 text-left shadow-[0_8px_24px_-18px_rgba(18,63,54,0.35)] sm:px-5"
              >
                <div className="min-w-0">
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
                  {unavailable === phrase.id ? (
                    <p role="status" className="mt-2 text-xs text-[var(--ink-soft)]">
                      {tx(copy.phrasesNoVoice)}
                    </p>
                  ) : null}
                </div>
                <button
                  type="button"
                  onClick={() => speak(phrase)}
                  aria-label={`${tx(copy.phrasesListen)}: ${phrase.vi}`}
                  className={cn(
                    "inline-flex h-9 shrink-0 items-center gap-1.5 rounded-full border px-3 text-xs font-medium transition-colors",
                    active
                      ? "border-[var(--jade)] bg-[var(--jade)] text-white"
                      : "border-[var(--jade)]/30 bg-white text-[var(--jade-deep)] hover:bg-[var(--mist)]",
                  )}
                >
                  <Volume2 className="size-4" aria-hidden />
                  {tx(copy.phrasesListen)}
                </button>
              </article>
            );
          })}
        </div>
      </PageContainer>
    </>
  );
}
