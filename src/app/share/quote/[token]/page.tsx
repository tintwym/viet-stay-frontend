"use client";

import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import Link from "next/link";
import { ErrorBlock, LoadingBlock } from "@/components/loading-block";
import { PageHero } from "@/components/page-hero";
import { useLocale } from "@/components/locale-provider";
import { fetchPublicGuestQuote } from "@/lib/api";
import { bookingHrefFromQuote, bookingStatusLabel } from "@/lib/booking-query";
import type { PublicGuestQuote } from "@/lib/types";

export default function SharedQuotePage() {
  const { locale, copy, tx } = useLocale();
  const params = useParams<{ token: string }>();
  const token = params.token;
  const [quote, setQuote] = useState<PublicGuestQuote | null>(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    if (!token) return;
    fetchPublicGuestQuote(token)
      .then(setQuote)
      .catch(() => setError(true));
  }, [token]);

  if (error) return <ErrorBlock onRetry={() => window.location.reload()} />;
  if (!quote) return <LoadingBlock />;

  const label = quote.selectionLabel ?? quote.interest;
  const statusText = bookingStatusLabel(quote.status, {
    new: copy.accountStatusNew,
    replied: copy.accountStatusReplied,
    confirmed: copy.accountStatusConfirmed,
    closed: copy.accountStatusClosed,
  }, locale);
  const bookingHref = bookingHrefFromQuote(quote);

  return (
    <>
      <PageHero
        title={tx(copy.shareQuoteTitle)}
        support={`${tx(copy.shareQuoteFor)} ${quote.guestFirstName}`}
        image="/images/ha-long.jpg"
        imageAlt="Ha Long Bay"
        compact
      />
      <section className="relative z-10 mx-auto -mt-8 max-w-lg px-4 pb-20 sm:px-6">
        <div className="av-marketing-surface p-6 sm:p-8">
          <span className="inline-flex rounded-full border border-[var(--jade)]/20 bg-[var(--mist)] px-2.5 py-0.5 text-xs font-semibold tracking-[0.12em] text-[var(--jade-deep)] uppercase">
            {statusText}
          </span>
          <h2 className="mt-2 font-[family-name:var(--font-display)] text-2xl text-[var(--jade-deep)]">
            {label}
          </h2>
          <p className="mt-3 text-sm text-[var(--ink-soft)]">
            {quote.checkIn} → {quote.checkOut}
            {quote.guests
              ? ` · ${quote.guests} ${tx(quote.guests === 1 ? copy.guestOne : copy.guestMany)}`
              : ""}
          </p>
          {quote.guestMessage ? (
            <div className="mt-5 rounded-xl bg-[var(--mist)]/60 p-4 text-sm text-[var(--ink-soft)]">
              <p className="text-xs font-semibold uppercase tracking-wide text-[var(--jade-deep)]">
                {tx(copy.shareQuoteGuestNote)}
              </p>
              <p className="mt-2 whitespace-pre-wrap">{quote.guestMessage}</p>
            </div>
          ) : null}
          {quote.hostItineraryNotes ? (
            <div className="mt-5 rounded-xl border border-[var(--jade)]/15 bg-white p-4 text-sm">
              <p className="text-xs font-semibold uppercase tracking-wide text-[var(--jade)]">
                {tx(copy.accountHostNotes)}
              </p>
              <p className="mt-2 whitespace-pre-wrap text-[var(--ink)]">{quote.hostItineraryNotes}</p>
            </div>
          ) : null}
          <Link
            href={bookingHref}
            className="mt-6 inline-flex h-11 w-full items-center justify-center rounded-full bg-[var(--jade)] text-sm font-medium text-white hover:bg-[var(--jade-deep)]"
          >
            {tx(copy.navBooking)}
          </Link>
        </div>
      </section>
    </>
  );
}