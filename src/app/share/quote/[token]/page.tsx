"use client";

import { useParams, useSearchParams } from "next/navigation";
import { useEffect, useMemo, useState, useTransition } from "react";
import Link from "next/link";
import { ErrorBlock, LoadingBlock } from "@/components/loading-block";
import { PageContainer } from "@/components/page-container";
import { PageHero } from "@/components/page-hero";
import { useLocale } from "@/components/locale-provider";
import { fetchPublicGuestQuote, startShareQuoteDepositCheckout } from "@/lib/api";
import { bookingHrefFromQuote, bookingStatusLabel } from "@/lib/booking-query";
import { t as localized } from "@/lib/i18n";
import type { PublicGuestQuote } from "@/lib/types";

export default function SharedQuotePage() {
  const { locale, copy, tx } = useLocale();
  const params = useParams<{ token: string }>();
  const searchParams = useSearchParams();
  const token = params.token;
  const [quote, setQuote] = useState<PublicGuestQuote | null>(null);
  const [error, setError] = useState(false);
  const [companionName, setCompanionName] = useState("");
  const [depositError, setDepositError] = useState<string | null>(null);
  const [depositPending, startDeposit] = useTransition();

  useEffect(() => {
    if (!token) return;
    fetchPublicGuestQuote(token)
      .then(setQuote)
      .catch(() => setError(true));
  }, [token]);

  const depositBanner = useMemo(() => {
    const flag = searchParams.get("deposit");
    if (flag === "paid") return tx(copy.accountDepositPaid);
    if (flag === "cancelled") return null;
    return null;
  }, [copy, searchParams, tx]);

  const heroSupport = useMemo(() => {
    if (!quote) return "";
    const companion = companionName.trim();
    if (companion) {
      const template = tx(copy.shareQuoteGreetingWithCompanion);
      return template
        .replace("{guest}", quote.guestFirstName)
        .replace("{companion}", companion);
    }
    return `${tx(copy.shareQuoteFor)} ${quote.guestFirstName}`;
  }, [companionName, copy, quote, tx]);

  if (error) return <ErrorBlock onRetry={() => window.location.reload()} />;
  if (!quote) return <LoadingBlock />;

  const label = quote.selectionLabel ?? quote.interest;
  const isConfirmed = quote.status === "confirmed";
  const statusText = bookingStatusLabel(quote.status, {
    new: copy.accountStatusNew,
    replied: copy.accountStatusReplied,
    confirmed: copy.accountStatusConfirmed,
    closed: copy.accountStatusClosed,
  }, locale);
  const bookingHref = bookingHrefFromQuote(quote);
  const manualInstructions = localized(quote.depositInstructions, locale);

  function onPayDeposit() {
    if (!token) return;
    setDepositError(null);
    startDeposit(async () => {
      try {
        const result = await startShareQuoteDepositCheckout(token);
        if (result.stripe && result.url) {
          window.location.href = result.url;
          return;
        }
        setDepositError(tx(copy.depositCheckoutFailed));
      } catch (err) {
        setDepositError(err instanceof Error ? err.message : tx(copy.depositCheckoutFailed));
      }
    });
  }

  return (
    <>
      <PageHero
        title={tx(isConfirmed ? copy.shareQuoteItineraryTitle : copy.shareQuoteTitle)}
        support={heroSupport}
        image="/images/ha-long.jpg"
        imageAlt="Ha Long Bay"
        compact
      />
      <PageContainer as="section" pull>
        <div className="max-w-lg">
        <div className="av-marketing-surface p-6 sm:p-8">
          <span className="inline-flex rounded-full border border-[var(--jade)]/20 bg-[var(--mist)] px-2.5 py-0.5 text-xs font-semibold tracking-[0.12em] text-[var(--jade-deep)] uppercase">
            {statusText}
          </span>
          {quote.confirmationNumber ? (
            <p className="mt-2 text-sm text-[var(--ink-soft)]">
              {tx(copy.accountConfirmationLabel)}:{" "}
              <span className="font-mono font-medium text-[var(--jade-deep)]">{quote.confirmationNumber}</span>
            </p>
          ) : null}
          <h2 className="mt-2 font-[family-name:var(--font-display)] text-2xl text-[var(--jade-deep)]">
            {label}
          </h2>
          <p className="mt-3 text-sm text-[var(--ink-soft)]">
            {quote.checkIn} → {quote.checkOut}
            {quote.guests
              ? ` · ${quote.guests} ${tx(quote.guests === 1 ? copy.guestOne : copy.guestMany)}`
              : ""}
          </p>

          <label className="mt-5 block text-sm text-[var(--ink-soft)]">
            {tx(copy.shareQuoteCompanionLabel)}
            <input
              type="text"
              value={companionName}
              onChange={(e) => setCompanionName(e.target.value)}
              placeholder={tx(copy.shareQuoteCompanionPlaceholder)}
              className="mt-1.5 w-full rounded-xl border border-[var(--ink-soft)]/20 bg-white px-3 py-2 text-sm text-[var(--ink)]"
              autoComplete="off"
            />
          </label>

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

          {depositBanner ? (
            <p className="mt-5 rounded-xl bg-[var(--mist)] px-4 py-3 text-sm font-medium text-[var(--jade-deep)]" role="status">
              {depositBanner}
            </p>
          ) : null}

          {quote.canPayDeposit ? (
            <div className="mt-5 rounded-xl border border-[var(--jade)]/20 bg-[var(--mist)]/40 p-4">
              <p className="text-sm font-medium text-[var(--jade-deep)]">
                {quote.depositStatus === "paid"
                  ? tx(copy.accountDepositPaid)
                  : `${tx(copy.accountDepositPending)} · $${quote.depositAmountUsd}`}
              </p>
              {quote.depositStatus !== "paid" ? (
                <>
                  {quote.stripeCheckoutAvailable ? (
                    <button
                      type="button"
                      disabled={depositPending}
                      onClick={onPayDeposit}
                      className="mt-3 inline-flex h-11 w-full items-center justify-center rounded-full bg-[var(--jade)] text-sm font-medium text-white hover:bg-[var(--jade-deep)] disabled:opacity-60"
                    >
                      {tx(copy.accountPayDepositCta)}
                    </button>
                  ) : manualInstructions ? (
                    <div className="mt-3 text-sm text-[var(--ink-soft)]">
                      <p className="font-medium text-[var(--jade-deep)]">{tx(copy.depositManualTitle)}</p>
                      <p className="mt-1 whitespace-pre-wrap">{manualInstructions}</p>
                      <p className="mt-2 text-xs">{tx(copy.depositManualHint)}</p>
                    </div>
                  ) : null}
                  {depositError ? (
                    <p className="av-alert mt-2 text-sm" role="alert">
                      {depositError}
                    </p>
                  ) : null}
                </>
              ) : null}
            </div>
          ) : null}

          <div className="mt-5 rounded-xl border border-[var(--line)] bg-white/70 p-4">
            <p className="text-sm font-medium text-[var(--jade-deep)]">{tx(copy.myanmarPayTitle)}</p>
            <p className="mt-1 text-sm text-[var(--ink-soft)]">{tx(copy.myanmarPayHint)}</p>
          </div>

          <Link
            href={bookingHref}
            className="mt-6 inline-flex h-11 w-full items-center justify-center rounded-full border border-[var(--jade)]/30 text-sm font-medium text-[var(--jade-deep)] hover:bg-[var(--mist)]"
          >
            {tx(copy.navBooking)}
          </Link>
        </div>
        </div>
      </PageContainer>
    </>
  );
}