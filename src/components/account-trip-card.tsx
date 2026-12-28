"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState, useTransition } from "react";
import { useLocale } from "@/components/locale-provider";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  cancelMyBooking,
  createMyBookingDepositLink,
  fetchShareQuoteMmqr,
  shareMyBooking,
  submitBookingReview,
  type MmqrGuestView,
} from "@/lib/api";
import { formatMmk } from "@/lib/payment-image";
import { bookingHrefFromQuote } from "@/lib/booking-query";
import { TripMessages } from "@/components/trip-messages";
import {
  downloadTripReceipt,
  downloadVisaSupportLetter,
} from "@/lib/trip-documents";
import type { GuestBooking } from "@/lib/types";
import { whatsappHref } from "@/lib/whatsapp";

type Props = {
  item: GuestBooking;
  title: string;
  onChanged?: () => void;
};

export function AccountTripCard({ item, title, onChanged }: Props) {
  const { copy, tx, locale } = useLocale();
  const router = useRouter();
  const status = (item.status ?? "new").toLowerCase();
  const [rating, setRating] = useState(5);
  const [reviewText, setReviewText] = useState("");
  const [country, setCountry] = useState("");
  const [reviewError, setReviewError] = useState<string | null>(null);
  const [reviewPending, startReview] = useTransition();
  const [shareNote, setShareNote] = useState<string | null>(null);
  const [depositError, setDepositError] = useState<string | null>(null);
  const [depositPending, startDeposit] = useTransition();
  const [cancelPending, startCancel] = useTransition();
  const [mmqr, setMmqr] = useState<MmqrGuestView | null>(null);
  const depositOpen =
    Boolean(item.depositRequested) &&
    item.depositStatus !== "paid" &&
    status !== "closed" &&
    status !== "canceled";
  const mmqrToken = depositOpen ? item.guestShareToken : null;

  useEffect(() => {
    if (!mmqrToken) return;
    let active = true;
    fetchShareQuoteMmqr(mmqrToken)
      .then((next) => {
        if (active) setMmqr(next.available ? next : null);
      })
      .catch(() => undefined);
    return () => {
      active = false;
    };
  }, [mmqrToken]);
  const activeMmqr = mmqrToken ? mmqr : null;

  const statusLabel = useMemo(() => {
    const map = {
      new: copy.accountStatusNew,
      replied: copy.accountStatusReplied,
      confirmed: copy.accountStatusConfirmed,
      closed: copy.accountStatusClosed,
      canceled: copy.accountStatusCanceled,
    } as const;
    const key = status as keyof typeof map;
    return tx(map[key] ?? map.new);
  }, [copy, status, tx]);

  const nextStep = useMemo(() => {
    if (status === "new") return tx(copy.accountTripStepNew);
    if (status === "replied") return tx(copy.accountTripStepReplied);
    if (status === "confirmed") return tx(copy.accountTripStepConfirmed);
    if (status === "canceled") return tx(copy.accountTripStepCanceled);
    return tx(copy.accountTripStepClosed);
  }, [copy, status, tx]);

  const canCancel = status === "new" || status === "replied";
  const canDownloadDocs =
    status === "confirmed" || status === "replied" || Boolean(item.confirmationNumber);

  const showHostNotes =
    item.hostItineraryNotes &&
    (status === "confirmed" || status === "replied");

  const waHref = whatsappHref({
    interest: item.interest,
    selection: item.selection ?? undefined,
    selectionLabel: title,
    checkIn: item.checkIn,
    checkOut: item.checkOut,
    guests: item.guests,
    locale,
  });

  function onSubmitReview(event: React.FormEvent) {
    event.preventDefault();
    const text = reviewText.trim();
    if (!text) {
      setReviewError(tx(copy.accountReviewTextRequired));
      return;
    }
    setReviewError(null);
    startReview(async () => {
      try {
        await submitBookingReview(item.id, {
          rating,
          text: { en: text, my: text, ...(locale === "vi" ? { vi: text } : {}) },
          country: country.trim() || undefined,
        });
        setReviewText("");
        onChanged?.();
      } catch (err) {
        setReviewError(err instanceof Error ? err.message : tx(copy.accountReviewFailed));
      }
    });
  }

  return (
    <li className="rounded-2xl border border-[var(--ink-soft)]/10 bg-white/60 p-4 sm:p-5">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <p className="text-xs font-semibold tracking-[0.14em] text-[var(--lagoon)] uppercase">
            {tx(copy.accountMyTripLabel)}
          </p>
          <p className="mt-1 font-medium text-[var(--ink)]">{title}</p>
          <p className="text-sm text-[var(--ink-soft)]">
            {item.checkIn} → {item.checkOut}
            {item.guests
              ? ` · ${item.guests} ${tx(item.guests === 1 ? copy.guestOne : copy.guestMany)}`
              : ""}
          </p>
        </div>
        <span className="rounded-full bg-[var(--mist)] px-2.5 py-1 text-xs font-medium text-[var(--jade-deep)]">
          {statusLabel}
          {item.pointsAwarded ? ` · +${item.pointsAwarded}` : ""}
        </span>
      </div>

      <p className="mt-3 text-sm text-[var(--ink-soft)]">{nextStep}</p>

      {item.confirmationNumber ? (
        <p className="mt-2 text-sm text-[var(--ink-soft)]">
          {tx(copy.accountConfirmationLabel)}:{" "}
          <span className="font-mono font-medium text-[var(--jade-deep)]">{item.confirmationNumber}</span>
        </p>
      ) : null}
      {item.refundStatus && item.refundStatus !== "none" ? (
        <p className="mt-1 text-sm text-[var(--ink-soft)]">
          {item.refundStatus === "pending"
            ? tx(copy.accountRefundPending)
            : `${item.refundStatus}${item.refundAmountUsd != null ? ` · $${item.refundAmountUsd}` : ""}`}
        </p>
      ) : null}
      {item.depositRequested && item.depositStatus && (depositOpen || item.depositStatus === "paid") ? (
        <p className="mt-1 text-sm text-[var(--ink-soft)]">
          {item.depositStatus === "paid"
            ? tx(copy.accountDepositPaid)
            : activeMmqr
              ? `${tx(activeMmqr.status === "review" ? copy.mmqrReviewTitle : copy.accountDepositPending)} · ${formatMmk(activeMmqr.amountMmk)}`
              : tx(copy.accountDepositPending)}
        </p>
      ) : null}

      {showHostNotes ? (
        <div className="mt-3 rounded-xl bg-[var(--mist)]/50 p-3 text-sm text-[var(--ink-soft)]">
          <p className="text-xs font-semibold uppercase tracking-wide text-[var(--jade)]">
            {tx(copy.accountHostNotes)}
          </p>
          <p className="mt-1 whitespace-pre-wrap">{item.hostItineraryNotes}</p>
        </div>
      ) : null}

      {item.message ? (
        <p className="mt-3 text-sm whitespace-pre-line text-[var(--ink-soft)]">
          <span className="text-[var(--ink)]">{tx(copy.accountNoteLabel)}: </span>
          {item.message}
        </p>
      ) : null}

      <div className="mt-4 flex flex-wrap gap-2">
        {depositOpen && activeMmqr?.status !== "review" ? (
          <Button
            type="button"
            variant="marketing"
            size="pill"
            disabled={depositPending}
            onClick={() => {
              setDepositError(null);
              if (item.guestShareToken) {
                router.push(`/share/quote/${item.guestShareToken}`);
                return;
              }
              startDeposit(async () => {
                try {
                  const link = await createMyBookingDepositLink(item.id);
                  router.push(link.path);
                } catch (err) {
                  setDepositError(
                    err instanceof Error ? err.message : tx(copy.depositCheckoutFailed),
                  );
                }
              });
            }}
          >
            {tx(copy.accountPayDepositCta)}
          </Button>
        ) : item.guestShareToken ? (
          <Link
            href={`/share/quote/${item.guestShareToken}`}
            className="inline-flex h-10 items-center rounded-full bg-[var(--jade)] px-5 text-sm font-medium text-white hover:bg-[var(--jade-deep)]"
          >
            {tx(copy.accountOpenQuoteCta)}
          </Link>
        ) : (
          <Link
            href={bookingHrefFromQuote(item)}
            className="inline-flex h-10 items-center rounded-full border border-[var(--jade)]/30 px-5 text-sm font-medium text-[var(--jade-deep)] hover:bg-[var(--mist)]"
          >
            {tx(copy.accountContinueBookingCta)}
          </Link>
        )}
        {status === "confirmed" ? (
          <Button
            type="button"
            variant="outline"
            size="pill"
            onClick={() => {
              void shareMyBooking(item.id)
                .then(async (link) => {
                  const url =
                    typeof window !== "undefined"
                      ? `${window.location.origin}${link.path}`
                      : link.path;
                  await navigator.clipboard.writeText(url);
                  setShareNote(tx(copy.accountShareCopied));
                })
                .catch(() => setShareNote(tx(copy.accountShareFailed)));
            }}
          >
            {tx(copy.accountShareItineraryCta)}
          </Button>
        ) : null}
        <a
          href={waHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-10 items-center rounded-full border border-[var(--jade)]/30 px-5 text-sm font-medium text-[var(--jade-deep)] hover:bg-[var(--mist)]"
        >
          {tx(copy.whatsappCta)}
        </a>
        {canDownloadDocs ? (
          <>
            <Button
              type="button"
              variant="outline"
              size="pill"
              onClick={() => downloadTripReceipt(item, title)}
            >
              {tx(copy.accountDownloadReceipt)}
            </Button>
            <Button
              type="button"
              variant="outline"
              size="pill"
              onClick={() => downloadVisaSupportLetter(item, title)}
            >
              {tx(copy.accountDownloadVisaLetter)}
            </Button>
          </>
        ) : null}
        {canCancel ? (
          <Button
            type="button"
            variant="outline"
            size="pill"
            disabled={cancelPending}
            onClick={() => {
              if (!window.confirm(tx(copy.accountCancelTripConfirm))) return;
              startCancel(async () => {
                try {
                  await cancelMyBooking(item.id);
                  onChanged?.();
                } catch (err) {
                  setDepositError(
                    err instanceof Error ? err.message : tx(copy.accountCancelTripFailed),
                  );
                }
              });
            }}
          >
            {tx(copy.accountCancelTrip)}
          </Button>
        ) : null}
      </div>
      {item.guestShareToken || item.depositRequested ? (
        <p className="mt-2 text-xs text-[var(--ink-soft)]">{tx(copy.accountQuoteLinkSafety)}</p>
      ) : null}
      {shareNote ? (
        <p className="mt-2 text-sm text-[var(--jade)]" role="status">
          {shareNote}
        </p>
      ) : null}
      {depositError ? (
        <p className="av-alert mt-2 text-sm" role="alert">
          {depositError}
        </p>
      ) : null}

      {item.reviewSubmitted ? (
        <p className="mt-4 text-sm text-[var(--jade)]">{tx(copy.accountReviewSubmitted)}</p>
      ) : null}

      {status !== "canceled" ? <TripMessages bookingId={item.id} /> : null}

      {item.canSubmitReview ? (
        <form onSubmit={onSubmitReview} className="mt-4 space-y-3 rounded-xl border border-[var(--jade)]/15 bg-[var(--mist)]/30 p-4">
          <p className="text-sm font-medium text-[var(--jade-deep)]">{tx(copy.accountReviewInvite)}</p>
          <p className="text-xs text-[var(--ink-soft)]">{tx(copy.accountReviewModerationHint)}</p>
          <div>
            <Label htmlFor={`rating-${item.id}`}>{tx(copy.accountReviewRating)}</Label>
            <Input
              id={`rating-${item.id}`}
              type="number"
              min={1}
              max={5}
              value={rating}
              onChange={(e) => setRating(Number(e.target.value))}
              className="mt-1.5 max-w-[6rem]"
            />
          </div>
          <div>
            <Label htmlFor={`country-${item.id}`}>{tx(copy.accountReviewCountry)}</Label>
            <Input
              id={`country-${item.id}`}
              value={country}
              onChange={(e) => setCountry(e.target.value)}
              className="mt-1.5"
              placeholder={tx(copy.accountReviewCountryPlaceholder)}
            />
          </div>
          <div>
            <Label htmlFor={`review-${item.id}`}>{tx(copy.accountReviewText)}</Label>
            <textarea
              id={`review-${item.id}`}
              value={reviewText}
              onChange={(e) => setReviewText(e.target.value)}
              rows={3}
              className="mt-1.5 w-full rounded-xl border border-[var(--ink-soft)]/20 bg-white px-3 py-2 text-sm text-[var(--ink)]"
              placeholder={tx(copy.accountReviewPlaceholder)}
            />
          </div>
          {reviewError ? (
            <p className="av-alert text-sm" role="alert">
              {reviewError}
            </p>
          ) : null}
          <Button type="submit" variant="marketing" size="pill" disabled={reviewPending}>
            {tx(copy.accountReviewSubmit)}
          </Button>
        </form>
      ) : null}
    </li>
  );
}