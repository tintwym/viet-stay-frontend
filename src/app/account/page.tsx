"use client";

import { FormEvent, useEffect, useMemo, useState, useTransition } from "react";
import Link from "next/link";
import { useAuthModal } from "@/components/auth-modal";
import { FadeIn } from "@/components/fade-in";
import { LoadingBlock } from "@/components/loading-block";
import { PageHero } from "@/components/page-hero";
import { useLocale } from "@/components/locale-provider";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useGuestSession } from "@/lib/auth";
import {
  confirmEmailVerification,
  fetchBookingTargets,
  fetchMyBookings,
  fetchMyLedger,
  fetchMyRedemptions,
  fetchMyTripPlans,
  putSavedRemote,
  requestEmailVerification,
  requestRedeem,
  shareMyTripPlan,
} from "@/lib/api";
import { SITE_URL } from "@/lib/site";
import { useSaved } from "@/lib/saved";
import type { GuestBooking, PointLedgerEntry, Redemption, TripPlan } from "@/lib/types";

export default function AccountPage() {
  const { copy, tx } = useLocale();
  const { user, loading, logout, refresh } = useGuestSession();
  const { openAuth } = useAuthModal();
  const { saved } = useSaved();
  const [bookings, setBookings] = useState<GuestBooking[]>([]);
  const [plans, setPlans] = useState<TripPlan[]>([]);
  const [labels, setLabels] = useState<Record<string, string>>({});
  const [shareNote, setShareNote] = useState<string | null>(null);
  const [verifyNote, setVerifyNote] = useState<string | null>(null);
  const [ledger, setLedger] = useState<PointLedgerEntry[]>([]);
  const [redemptions, setRedemptions] = useState<Redemption[]>([]);
  const [points, setPoints] = useState(100);
  const [note, setNote] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();

  useEffect(() => {
    if (!user) return;
    Promise.all([
      fetchMyBookings(),
      fetchMyLedger(),
      fetchMyRedemptions(),
      fetchMyTripPlans(),
      fetchBookingTargets(),
    ])
      .then(([nextBookings, nextLedger, nextRedemptions, nextPlans, targets]) => {
        setBookings(nextBookings);
        setLedger(nextLedger);
        setRedemptions(nextRedemptions);
        setPlans(nextPlans);
        const nextLabels: Record<string, string> = {};
        targets.forEach((t) => {
          nextLabels[t.value] = t.label.en;
        });
        setLabels(nextLabels);
      })
      .catch(() => {
        setBookings([]);
        setLedger([]);
        setRedemptions([]);
        setPlans([]);
      });
  }, [user]);

  useEffect(() => {
    if (!user || typeof window === "undefined") return;
    const token = new URLSearchParams(window.location.search).get("verify");
    if (!token) return;
    confirmEmailVerification(token)
      .then(() => {
        setVerifyNote(tx(copy.accountVerified));
        return refresh();
      })
      .catch(() => setVerifyNote(tx(copy.accountVerifyFailed)));
  }, [user, refresh, copy, tx]);

  useEffect(() => {
    if (!user) return;
    const items = saved.map((key) => {
      const colon = key.indexOf(":");
      return { kind: key.slice(0, colon), slug: key.slice(colon + 1) };
    });
    void putSavedRemote(items).catch(() => undefined);
  }, [user, saved]);

  if (loading) {
    return (
      <section className="mx-auto max-w-3xl px-4 pt-28 pb-20 sm:px-6">
        <LoadingBlock />
      </section>
    );
  }

  if (!user) {
    return (
      <>
        <PageHero
          title={tx(copy.accountTitle)}
          support={tx(copy.accountSupport)}
          image="/images/hoi-an.jpg"
          imageAlt="Hoi An lantern street"
          compact
        />
        <section className="relative z-10 mx-auto -mt-8 max-w-lg px-4 pb-20 sm:px-6">
          <FadeIn>
            <div className="av-marketing-surface p-6 text-center sm:p-8">
              <p className="text-sm text-[var(--ink-soft)]">{tx(copy.authSupport)}</p>
              <Button
                type="button"
                variant="marketing"
                size="pill"
                className="mt-5"
                onClick={() => openAuth("login")}
              >
                {tx(copy.navSignIn)}
              </Button>
            </div>
          </FadeIn>
        </section>
      </>
    );
  }

  const statusLabel = useMemo(
    () =>
      ({
        new: copy.accountStatusNew,
        replied: copy.accountStatusReplied,
        confirmed: copy.accountStatusConfirmed,
        closed: copy.accountStatusClosed,
      }) as const,
    [copy],
  );

  function resolveStatus(item: GuestBooking) {
    const key = (item.status ?? "new").toLowerCase() as keyof typeof statusLabel;
    return tx(statusLabel[key] ?? statusLabel.new);
  }

  async function onSharePlan(planId: string) {
    try {
      const link = await shareMyTripPlan(planId);
      const url = `${SITE_URL}${link.path}`;
      await navigator.clipboard.writeText(url);
      setShareNote(tx(copy.accountShareCopied));
    } catch {
      setShareNote(tx(copy.accountShareFailed));
    }
  }

  function onRedeem(event: FormEvent) {
    event.preventDefault();
    setError(null);
    startTransition(async () => {
      try {
        await requestRedeem(points, note.trim() || undefined);
        setNote("");
        await refresh();
        const [nextLedger, nextRedemptions] = await Promise.all([
          fetchMyLedger(),
          fetchMyRedemptions(),
        ]);
        setLedger(nextLedger);
        setRedemptions(nextRedemptions);
      } catch (err) {
        setError(err instanceof Error ? err.message : tx(copy.accountRedeemFailed));
      }
    });
  }

  return (
    <>
      <PageHero
        title={user.name}
        support={user.email}
        image="/images/hoi-an.jpg"
        imageAlt="Hoi An lantern street"
        compact
      />
      <section className="relative z-10 mx-auto -mt-8 max-w-3xl space-y-6 px-4 pb-20 sm:px-6">
        <FadeIn>
          <div className="av-marketing-surface p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-xs font-semibold tracking-[0.14em] text-[var(--lantern)] uppercase">
                {tx(copy.accountPoints)}
              </p>
              {user.emailVerified ? (
                <span className="text-xs text-[var(--jade)]">{tx(copy.accountVerified)}</span>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    setVerifyNote(null);
                    void requestEmailVerification()
                      .then(() => setVerifyNote(tx(copy.accountVerifySent)))
                      .catch((err) =>
                        setVerifyNote(
                          err instanceof Error ? err.message : tx(copy.accountEmailFailed),
                        ),
                      );
                  }}
                  className="text-xs font-medium text-[var(--jade-deep)] underline-offset-2 hover:underline"
                >
                  {tx(copy.accountVerifyEmail)}
                </button>
              )}
            </div>
            {!user.emailVerified ? (
              <p className="mt-1 text-xs text-[var(--ink-soft)]">{tx(copy.accountVerifyPending)}</p>
            ) : null}
            {verifyNote ? <p className="mt-1 text-xs text-[var(--ink-soft)]">{verifyNote}</p> : null}
            <p className="mt-2 font-[family-name:var(--font-display)] text-4xl text-[var(--jade-deep)] tabular-nums">
              {user.pointsBalance}
            </p>
            <form onSubmit={onRedeem} className="mt-5 grid gap-3 sm:grid-cols-[1fr_1fr_auto]">
              <div>
                <Label htmlFor="points">{tx(copy.accountRedeem)}</Label>
                <Input
                  id="points"
                  type="number"
                  min={50}
                  step={10}
                  value={points}
                  onChange={(event) => setPoints(Number(event.target.value))}
                  className="mt-1.5"
                />
              </div>
              <div>
                <Label htmlFor="note">{tx(copy.accountNoteLabel)}</Label>
                <Input
                  id="note"
                  value={note}
                  onChange={(event) => setNote(event.target.value)}
                  className="mt-1.5"
                  placeholder={tx(copy.accountRedeemHint)}
                />
              </div>
              <div className="flex items-end">
                <Button
                  type="submit"
                  variant="marketing"
                  size="pill"
                  disabled={pending || user.pointsBalance < 50}
                >
                  {tx(copy.accountRedeemCta)}
                </Button>
              </div>
            </form>
            <p className="mt-2 text-xs text-[var(--ink-soft)]">{tx(copy.accountRedeemHint)}</p>
            {error ? (
              <p className="av-alert mt-2" role="alert">
                {error}
              </p>
            ) : null}
          </div>
        </FadeIn>

        <FadeIn>
          <div
            id="trips"
            className="av-marketing-surface p-6 sm:p-8"
          >
            <h2 className="font-[family-name:var(--font-display)] text-xl text-[var(--jade-deep)]">
              {tx(copy.accountTripHub)}
            </h2>
            <p className="mt-1 text-sm text-[var(--ink-soft)]">{tx(copy.accountTrips)}</p>
            {bookings.length === 0 ? (
              <div className="av-empty-panel mt-4 px-5 py-8">
                <p className="text-sm text-[var(--ink-soft)]">{tx(copy.accountEmptyTrips)}</p>
                <Link
                  href="/booking"
                  className="mt-4 inline-flex h-10 items-center rounded-full bg-[var(--jade)] px-5 text-sm font-medium text-white hover:bg-[var(--jade-deep)]"
                >
                  {tx(copy.navBooking)}
                </Link>
              </div>
            ) : (
              <ul className="mt-4 divide-y divide-[var(--ink-soft)]/10">
                {bookings.map((item) => {
                  const title =
                    (item.selection && labels[item.selection]) ||
                    item.selection ||
                    item.interest;
                  const confirmed = (item.status ?? "new") === "confirmed";
                  return (
                    <li key={item.id} className="py-4 text-sm">
                      <div className="flex flex-wrap items-start justify-between gap-2">
                        <div>
                          <p className="font-medium text-[var(--ink)]">{title}</p>
                          <p className="text-[var(--ink-soft)]">
                            {item.checkIn} → {item.checkOut}
                            {item.guests
                              ? ` · ${item.guests} ${tx(item.guests === 1 ? copy.guestOne : copy.guestMany)}`
                              : ""}
                          </p>
                          {item.message ? (
                            <p className="mt-2 text-[var(--ink-soft)]">
                              <span className="text-[var(--ink)]">{tx(copy.accountNoteLabel)}: </span>
                              {item.message}
                            </p>
                          ) : null}
                        </div>
                        <span className="rounded-full bg-[var(--mist)] px-2.5 py-1 text-xs font-medium capitalize text-[var(--jade-deep)]">
                          {resolveStatus(item)}
                          {item.pointsAwarded ? ` · +${item.pointsAwarded}` : ""}
                        </span>
                      </div>
                      {confirmed && item.hostItineraryNotes ? (
                        <div className="mt-3 rounded-xl bg-[var(--mist)]/50 p-3 text-[var(--ink-soft)]">
                          <p className="text-xs font-semibold uppercase tracking-wide text-[var(--jade)]">
                            {tx(copy.accountHostNotes)}
                          </p>
                          <p className="mt-1 whitespace-pre-wrap">{item.hostItineraryNotes}</p>
                        </div>
                      ) : null}
                      {item.guestShareToken ? (
                        <Link
                          href={`/share/quote/${item.guestShareToken}`}
                          className="mt-3 inline-flex text-sm font-medium text-[var(--jade)] hover:underline"
                        >
                          {tx(copy.shareQuoteTitle)}
                        </Link>
                      ) : null}
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        </FadeIn>

        <FadeIn>
          <div className="av-marketing-surface p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-[family-name:var(--font-display)] text-xl text-[var(--jade-deep)]">
                {tx(copy.accountSavedPlans)}
              </h2>
              <Link href="/plan" className="text-sm font-medium text-[var(--jade)] hover:underline">
                {tx(copy.navPlan)}
              </Link>
            </div>
            {shareNote ? <p className="mt-2 text-xs text-[var(--ink-soft)]">{shareNote}</p> : null}
            {plans.length === 0 ? (
              <div className="av-empty-panel mt-4 px-5 py-8">
                <p className="text-sm text-[var(--ink-soft)]">{tx(copy.accountEmptyPlans)}</p>
                <Link
                  href="/plan"
                  className="mt-4 inline-flex h-10 items-center rounded-full border border-[var(--jade)]/30 px-5 text-sm font-medium text-[var(--jade-deep)] hover:bg-[var(--mist)]"
                >
                  {tx(copy.navPlan)}
                </Link>
              </div>
            ) : (
              <ul className="mt-4 divide-y divide-[var(--ink-soft)]/10">
                {plans.map((plan) => (
                  <li key={plan.id} className="flex flex-wrap items-center justify-between gap-3 py-3 text-sm">
                    <div>
                      <p className="font-medium text-[var(--ink)]">{tx(plan.summary)}</p>
                      <p className="text-[var(--ink-soft)]">
                        {plan.checkIn && plan.checkOut
                          ? `${plan.checkIn} → ${plan.checkOut}`
                          : plan.createdAt.slice(0, 10)}
                        {` · ~$${plan.estimatedUsd}`}
                      </p>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <Link
                        href={plan.shareToken ? `/share/plan/${plan.shareToken}` : `/plan`}
                        className="rounded-full border border-[var(--jade)]/30 px-3 py-1 text-xs font-medium text-[var(--jade-deep)]"
                      >
                        {tx(copy.accountOpenPlan)}
                      </Link>
                      <button
                        type="button"
                        onClick={() => void onSharePlan(plan.id)}
                        className="rounded-full bg-[var(--jade)] px-3 py-1 text-xs font-medium text-white"
                      >
                        {tx(copy.accountSharePlan)}
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </FadeIn>

        <FadeIn>
          <div className="av-marketing-surface p-6 sm:p-8">
            <h2 className="font-[family-name:var(--font-display)] text-xl text-[var(--jade-deep)]">
              {tx(copy.accountLedger)}
            </h2>
            <ul className="mt-4 divide-y divide-[var(--ink-soft)]/10">
              {ledger.slice(0, 12).map((item) => (
                <li key={item.id} className="flex justify-between gap-3 py-2.5 text-sm">
                  <span className="text-[var(--ink-soft)]">{item.reason}</span>
                  <span className={`tabular-nums font-medium ${item.delta >= 0 ? "text-[var(--jade)]" : "text-[var(--ink)]"}`}>
                    {item.delta >= 0 ? `+${item.delta}` : item.delta}
                  </span>
                </li>
              ))}
              {redemptions.map((item) => (
                <li key={item.id} className="flex justify-between gap-3 py-2.5 text-sm">
                  <span className="text-[var(--ink-soft)]">
                    {tx(copy.accountRedeemLedgerPrefix)} {item.points}{" "}
                    {tx(copy.accountRedeemLedgerPts)} · {item.status}
                    {item.discountUsd != null ? ` · ~$${item.discountUsd}` : ""}
                  </span>
                </li>
              ))}
            </ul>
            <Button variant="outline" className="mt-6" onClick={() => void logout()}>
              {tx(copy.accountSignOut)}
            </Button>
          </div>
        </FadeIn>
      </section>
    </>
  );
}
