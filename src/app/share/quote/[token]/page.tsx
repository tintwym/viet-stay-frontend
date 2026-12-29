"use client";

import { useParams, useSearchParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ErrorBlock, LoadingBlock } from "@/components/loading-block";
import { PageContainer } from "@/components/page-container";
import { PageHero } from "@/components/page-hero";
import { useLocale } from "@/components/locale-provider";
import { localeAlt } from "@/lib/locale-alt";
import { MmqrPayment } from "@/components/mmqr-payment";
import { StripeDeposit } from "@/components/stripe-deposit";
import {
  fetchPublicGuestQuote,
  fetchShareQuoteDepositStatus,
  fetchShareQuoteMmqr,
  syncShareQuoteDeposit,
  type MmqrGuestView,
} from "@/lib/api";
import { formatMmk } from "@/lib/payment-image";
import { bookingHrefFromQuote, bookingStatusLabel } from "@/lib/booking-query";
import { t as localized } from "@/lib/i18n";
import type { LocalizedString, PublicGuestQuote } from "@/lib/types";

export default function SharedQuotePage() {
  const { locale, copy, tx } = useLocale();
  const params = useParams<{ token: string }>();
  const searchParams = useSearchParams();
  const token = params.token;
  const [quote, setQuote] = useState<PublicGuestQuote | null>(null);
  const [error, setError] = useState(false);
  const [companionName, setCompanionName] = useState("");
  const [method, setMethod] = useState<"mmqr" | "card" | null>(null);

  const [mmqr, setMmqr] = useState<MmqrGuestView | null>(null);
  const [cardProcessing, setCardProcessing] = useState(false);
  const [checkoutReturned, setCheckoutReturned] = useState<"complete" | "failed" | null>(null);

  useEffect(() => {
    if (!token) return;
    Promise.all([
      fetchPublicGuestQuote(token).then((next) =>
        next.depositStatus === "pending" ? syncShareQuoteDeposit(token).catch(() => next) : next,
      ),
      fetchShareQuoteMmqr(token).catch(() => null),
    ])
      .then(([nextQuote, nextMmqr]) => {
        setMmqr(nextMmqr);
        setQuote(nextQuote);
      })
      .catch(() => setError(true));
  }, [token]);

  const depositPaid = quote?.depositStatus === "paid";
  const depositBanner = useMemo(() => {
    if (depositPaid) {
      const paid = tx(copy.accountDepositPaid);
      return mmqr?.available && mmqr.status === "paid" ? `${paid} · ${formatMmk(mmqr.amountMmk)}` : paid;
    }
    const flag = searchParams.get("deposit");
    const redirect = searchParams.get("redirect_status");
    if (flag === "paid" && checkoutReturned === "failed") return cardProcessing ? null : tx(copy.stripePaymentFailed);
    if (flag === "paid" || (flag === "return" && (redirect === "succeeded" || redirect === "processing"))) {
      return tx(copy.stripeProcessing);
    }
    if (flag === "cancelled") return tx(copy.stripeCancelled);
    if (flag === "return" && redirect === "failed") return tx(copy.stripePaymentFailed);
    return null;
  }, [cardProcessing, checkoutReturned, copy, depositPaid, mmqr, searchParams, tx]);

  const depositFlag = searchParams.get("deposit");
  const redirectStatus = searchParams.get("redirect_status");
  const pendingCheckoutReturn = depositFlag === "paid" && Boolean(quote) && !depositPaid;

  useEffect(() => {
    if (!token || !pendingCheckoutReturn || checkoutReturned) return;
    let active = true;
    fetchShareQuoteDepositStatus(token)
      .then(({ status }) => {
        if (active) setCheckoutReturned(status === "complete" ? "complete" : "failed");
      })
      .catch(() => {
        if (active) setCheckoutReturned("complete");
      });
    return () => {
      active = false;
    };
  }, [checkoutReturned, pendingCheckoutReturn, token]);

  const awaitingReturn =
    !depositPaid &&
    ((depositFlag === "paid" && checkoutReturned !== "failed") ||
      (depositFlag === "return" && (redirectStatus === "succeeded" || redirectStatus === "processing")));

  useEffect(() => {
    if (!token || !awaitingReturn) return;
    let attempts = 0;
    const timer = window.setInterval(() => {
      attempts += 1;
      if (attempts > 10) {
        window.clearInterval(timer);
        return;
      }
      syncShareQuoteDeposit(token)
        .then((next) => {
          if (next.depositStatus === "paid") setQuote(next);
        })
        .catch(() => undefined);
    }, 3000);
    return () => window.clearInterval(timer);
  }, [awaitingReturn, token]);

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

  const interestLabels: Record<string, LocalizedString> = {
    tour: copy.formTypeTour,
    homestay: copy.formTypeHomestay,
    package: copy.formTypePackage,
    both: copy.formTypeBoth,
  };
  const interestLabel = interestLabels[quote.interest];
  const label = quote.selectionLabel ?? (interestLabel ? tx(interestLabel) : quote.interest);
  const isConfirmed = quote.status === "confirmed";
  const statusText = bookingStatusLabel(quote.status, {
    new: copy.accountStatusNew,
    replied: copy.accountStatusReplied,
    confirmed: copy.accountStatusConfirmed,
    closed: copy.accountStatusClosed,
  }, locale);
  const bookingHref = bookingHrefFromQuote(quote);
  const manualInstructions = localized(quote.depositInstructions, locale);
  const mmqrActive = Boolean(!awaitingReturn && mmqr?.available && mmqr.status !== "paid" && quote.canPayDeposit);
  const cardAvailable = Boolean(
    !awaitingReturn && quote.canPayDeposit && quote.stripeCheckoutAvailable && mmqr?.status !== "review",
  );
  const chooseMethod = mmqrActive && cardAvailable && !cardProcessing;
  const activeMethod = method ?? (locale === "my" || mmqr?.status === "rejected" ? "mmqr" : "card");
  const showMmqr = mmqrActive && !cardProcessing && (!chooseMethod || activeMethod === "mmqr");
  const showCard = cardAvailable && (!chooseMethod || activeMethod === "card");
  const showManual = quote.canPayDeposit && !mmqrActive && !quote.stripeCheckoutAvailable;

  return (
    <>
      <PageHero
        title={tx(isConfirmed ? copy.shareQuoteItineraryTitle : copy.shareQuoteTitle)}
        support={heroSupport}
        image="/images/ha-long.jpg"
        imageAlt={localeAlt(locale, "Ha Long Bay", "ဟာလောင်းပင်လယ်ကွေ့", "Vịnh Hạ Long")}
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

          {chooseMethod ? (
            <div className="mt-5">
              <p className="text-sm font-medium text-[var(--jade-deep)]">{tx(copy.stripeChooseMethod)}</p>
              <div className="mt-2 grid grid-cols-2 gap-1 rounded-full bg-[var(--mist)] p-1" role="group" aria-label={tx(copy.stripeChooseMethod)}>
                {(["card", "mmqr"] as const).map((option) => (
                  <button
                    key={option}
                    type="button"
                    aria-pressed={activeMethod === option}
                    onClick={() => setMethod(option)}
                    className={`h-10 rounded-full text-sm font-medium ${
                      activeMethod === option
                        ? "bg-white text-[var(--jade-deep)] shadow-sm"
                        : "text-[var(--ink-soft)] hover:text-[var(--jade-deep)]"
                    }`}
                  >
                    {option === "card" ? tx(copy.stripeMethodCard) : "MMQR"}
                  </button>
                ))}
              </div>
            </div>
          ) : null}

          {showMmqr && mmqr ? <MmqrPayment token={token} payment={mmqr} onChange={setMmqr} /> : null}

          {showCard ? (
            <StripeDeposit
              token={token}
              amountUsd={quote.depositAmountUsd}
              onQuote={setQuote}
              onProcessing={() => setCardProcessing(true)}
            />
          ) : null}

          {showManual ? (
            <div className="mt-5 rounded-xl border border-[var(--jade)]/20 bg-[var(--mist)]/40 p-4">
              <p className="text-sm font-medium text-[var(--jade-deep)]">
                {`${tx(copy.accountDepositPending)} · $${quote.depositAmountUsd}`}
              </p>
              {manualInstructions ? (
                <div className="mt-3 text-sm text-[var(--ink-soft)]">
                  <p className="font-medium text-[var(--jade-deep)]">{tx(copy.depositManualTitle)}</p>
                  <p className="mt-1 whitespace-pre-wrap">{manualInstructions}</p>
                  <p className="mt-2 text-xs">{tx(copy.depositManualHint)}</p>
                </div>
              ) : null}
            </div>
          ) : null}

          {!mmqrActive && !depositPaid && !awaitingReturn && !cardProcessing && quote.status !== "closed" && quote.status !== "canceled" ? (
            <div className="mt-5 rounded-xl border border-[var(--line)] bg-white/70 p-4">
              <p className="text-sm font-medium text-[var(--jade-deep)]">{tx(copy.myanmarPayTitle)}</p>
              <p className="mt-1 text-sm text-[var(--ink-soft)]">{tx(copy.myanmarPayHint)}</p>
            </div>
          ) : null}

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