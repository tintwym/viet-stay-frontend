"use client";

import { useEffect, useState } from "react";
import { Star } from "lucide-react";
import { useLocale } from "@/components/locale-provider";
import { fetchListingExtras } from "@/lib/api";
import { localeAlt } from "@/lib/locale-alt";
import type { Review } from "@/lib/types";
import type { Locale } from "@/lib/i18n";

const COUNTRY_VI: Record<string, string> = {
  Australia: "Úc",
  Canada: "Canada",
  France: "Pháp",
  Germany: "Đức",
  Italy: "Ý",
  Japan: "Nhật Bản",
  Korea: "Hàn Quốc",
  Myanmar: "Myanmar",
  Poland: "Ba Lan",
  Singapore: "Singapore",
  UK: "Anh",
  Vietnam: "Việt Nam",
};

function countryLabel(country: string, locale: Locale) {
  if (locale === "vi") return COUNTRY_VI[country] ?? country;
  return country;
}

function formatMonth(value: string, locale: Locale) {
  const [year, month] = value.split("-").map(Number);
  if (!year || !month) return value;
  const intl = locale === "vi" ? "vi-VN" : "en-GB";
  return new Intl.DateTimeFormat(intl, {
    month: "long",
    year: "numeric",
    numberingSystem: "latn",
  }).format(new Date(year, month - 1, 1));
}

export function StayReviews({ reviews, slug }: { reviews: Review[] | null; slug?: string }) {
  const { locale, copy, tx } = useLocale();
  const [replies, setReplies] = useState<Record<string, string>>({});
  useEffect(() => {
    if (!slug) return;
    let active = true;
    fetchListingExtras("homestay", slug)
      .then((x) => {
        if (active) setReplies(Object.fromEntries((x.reviews ?? []).filter((r) => r.response).map((r) => [r.customerName, r.response!])));
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [slug]);

  const moderated = reviews?.filter((review) => review.source !== "sample") ?? [];
  const samples = reviews?.filter((review) => review.source === "sample") ?? [];
  const shown = moderated.length > 0 ? moderated : samples;
  const showingExamples = moderated.length === 0 && samples.length > 0;

  return (
    <section
      className="mt-12 border-t border-[var(--ink-soft)]/10 pt-10"
      aria-labelledby="reviews-title"
    >
      <h2
        id="reviews-title"
        className="font-[family-name:var(--font-display),family-name:var(--font-myanmar)] text-3xl text-[var(--ink)]"
      >
        {tx(copy.reviewsTitle)}
      </h2>

      {reviews === null ? (
        <div className="mt-6 grid gap-4 md:grid-cols-2" aria-hidden>
          {[0, 1].map((key) => (
            <div key={key} className="h-32 animate-pulse rounded-2xl bg-[var(--jade)]/5" />
          ))}
        </div>
      ) : shown.length > 0 ? (
        <>
          <p className="mt-2 text-sm text-[var(--ink-soft)]">
            {showingExamples
              ? tx(copy.reviewsExamplesNote)
              : tx(copy.reviewsVerifiedNote)}
          </p>
          <ul className="mt-6 grid gap-4 md:grid-cols-2">
            {shown.map((review) => (
              <li
                key={`${review.name}-${review.date}`}
                className="rounded-2xl border border-[var(--ink-soft)]/10 bg-white/80 p-5"
              >
                <div className="flex items-center gap-3">
                  <span
                    className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[var(--jade)]/12 text-sm font-semibold text-[var(--jade-deep)]"
                    aria-hidden
                  >
                    {review.name.slice(0, 1)}
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-[var(--ink)]">
                      {review.name}
                    </p>
                    <p className="truncate text-xs text-[var(--ink-soft)]">
                      {review.country && review.country !== "Unknown" ? `${countryLabel(review.country, locale)} · ` : ""}{formatMonth(review.date, locale)}
                    </p>
                  </div>
                </div>
                <p className="mt-3 flex gap-0.5" aria-label={`${review.rating} / 5`}>
                  {Array.from({ length: 5 }, (_, i) => (
                    <Star
                      key={i}
                      className={
                        i < review.rating
                          ? "size-3.5 fill-[var(--lantern)] text-[var(--lantern)]"
                          : "size-3.5 text-[var(--ink-soft)]/30"
                      }
                      aria-hidden
                    />
                  ))}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[var(--ink-soft)]">
                  {tx(review.text)}
                </p>
                {review.source !== "sample" && replies[review.name] ? (
                  <p className="mt-3 rounded-xl bg-[var(--mist)] p-3 text-sm text-[var(--ink-soft)]">
                    <b className="text-[var(--ink)]">{localeAlt(locale, "Reply from host", "အိမ်ရှင်၏ အကြောင်းပြန်ချက်", "Phản hồi từ chủ nhà")}:</b>{" "}
                    {replies[review.name]}
                  </p>
                ) : null}
              </li>
            ))}
          </ul>
        </>
      ) : (
        <p className="mt-4 rounded-2xl border border-dashed border-[var(--ink-soft)]/18 bg-[var(--mist)]/50 px-4 py-6 text-sm leading-relaxed text-[var(--ink-soft)]">
          {tx(copy.reviewsComingSoon)}
        </p>
      )}
    </section>
  );
}