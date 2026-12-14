"use client";

import Link from "next/link";
import { useLocale } from "@/components/locale-provider";

export function HomeTrustBand() {
  const { copy, tx } = useLocale();

  return (
    <div className="mx-auto grid max-w-3xl gap-6 text-sm leading-relaxed text-[var(--ink-soft)] sm:grid-cols-2">
      <div>
        <p className="text-xs font-semibold tracking-[0.14em] text-[var(--lantern)] uppercase">
          {tx(copy.reviewsTitle)}
        </p>
        <p className="mt-2">{tx(copy.homeTrustReviewsTeaser)}</p>
        <Link
          href="/homestays"
          className="mt-2 inline-flex font-medium text-[var(--jade-deep)] underline underline-offset-4 hover:text-[var(--jade)]"
        >
          {tx(copy.homeTrustReviewsCta)} →
        </Link>
      </div>
      <div>
        <p className="text-xs font-semibold tracking-[0.14em] text-[var(--lantern)] uppercase">
          {tx(copy.inquiryBadge)}
        </p>
        <ul className="mt-2 space-y-2">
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