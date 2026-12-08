"use client";

import { Star } from "lucide-react";
import { useLocale } from "@/components/locale-provider";
import type { Review } from "@/lib/types";

function formatMonth(value: string, locale: "en" | "my") {
  const [year, month] = value.split("-").map(Number);
  if (!year || !month) return value;
  return new Intl.DateTimeFormat(locale === "my" ? "my-MM" : "en-GB", {
    month: "long",
    year: "numeric",
  }).format(new Date(year, month - 1, 1));
}

export function StayReviews({ reviews }: { reviews: Review[] | null }) {
  const { locale, copy, tx } = useLocale();

  const showSampleNote =
    reviews != null &&
    reviews.length > 0 &&
    reviews.every((review) => !review.source || review.source === "sample");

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
      {showSampleNote ? (
        <p className="mt-2 text-sm text-[var(--ink-soft)]">{tx(copy.reviewsSampleNote)}</p>
      ) : null}

      {reviews === null ? (
        <div className="mt-6 grid gap-4 md:grid-cols-2" aria-hidden>
          {[0, 1].map((key) => (
            <div key={key} className="h-32 animate-pulse rounded-2xl bg-[var(--jade)]/5" />
          ))}
        </div>
      ) : reviews.length > 0 ? (
        <>
          <ul className="mt-6 grid gap-4 md:grid-cols-2">
            {reviews.map((review) => (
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
                      {review.country} · {formatMonth(review.date, locale)}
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
              </li>
            ))}
          </ul>
        </>
      ) : null}
    </section>
  );
}
