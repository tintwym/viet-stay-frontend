"use client";

import Link from "next/link";
import { useLocale } from "@/components/locale-provider";

const boxClass =
  "flex flex-col rounded-2xl border border-[var(--jade)]/18 bg-white/85 p-5 shadow-[0_12px_36px_-28px_rgba(18,63,54,0.35)] sm:p-6";

export function HomeTrustBand() {
  const { copy, tx } = useLocale();

  return (
    <div className="mx-auto grid max-w-3xl gap-4 text-sm leading-relaxed text-[var(--ink-soft)] sm:grid-cols-2 sm:gap-5">
      <div className={boxClass}>
        <p className="text-xs font-semibold tracking-[0.14em] text-[var(--lantern)] uppercase">
          {tx(copy.reviewsTitle)}
        </p>
        <p className="mt-3">{tx(copy.homeTrustReviewsTeaser)}</p>
        <Link
          href="/homestays"
          className="mt-auto inline-flex w-fit pt-3 font-medium text-[var(--jade-deep)] underline underline-offset-4 hover:text-[var(--jade)]"
        >
          {tx(copy.homeTrustReviewsCta)} →
        </Link>
      </div>
      <div className={boxClass}>
        <p className="text-xs font-semibold tracking-[0.14em] text-[var(--lantern)] uppercase">
          {tx(copy.inquiryBadge)}
        </p>
        <ul className="mt-3 space-y-2">
          <li>{tx(copy.trustHumanHost)}</li>
          <li>{tx(copy.homeTrustPaymentNote)}</li>
          <li>
            <Link
              href="/terms"
              className="font-medium text-[var(--jade-deep)] underline underline-offset-4 hover:text-[var(--jade)]"
            >
              {tx(copy.homeTrustCancellationLink)}
            </Link>
          </li>
        </ul>
      </div>
    </div>
  );
}
