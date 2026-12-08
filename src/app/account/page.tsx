"use client";

import { FormEvent, useEffect, useState, useTransition } from "react";
import { useAuthModal } from "@/components/auth-modal";
import { FadeIn } from "@/components/fade-in";
import { PageHero } from "@/components/page-hero";
import { useLocale } from "@/components/locale-provider";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useGuestSession } from "@/lib/auth";
import {
  fetchMyBookings,
  fetchMyLedger,
  fetchMyRedemptions,
  putSavedRemote,
  requestRedeem,
} from "@/lib/api";
import { useSaved } from "@/lib/saved";
import type { GuestBooking, PointLedgerEntry, Redemption } from "@/lib/types";

export default function AccountPage() {
  const { copy, tx } = useLocale();
  const { user, loading, logout, refresh } = useGuestSession();
  const { openAuth } = useAuthModal();
  const { saved } = useSaved();
  const [bookings, setBookings] = useState<GuestBooking[]>([]);
  const [ledger, setLedger] = useState<PointLedgerEntry[]>([]);
  const [redemptions, setRedemptions] = useState<Redemption[]>([]);
  const [points, setPoints] = useState(100);
  const [note, setNote] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();

  useEffect(() => {
    if (!user) return;
    Promise.all([fetchMyBookings(), fetchMyLedger(), fetchMyRedemptions()])
      .then(([nextBookings, nextLedger, nextRedemptions]) => {
        setBookings(nextBookings);
        setLedger(nextLedger);
        setRedemptions(nextRedemptions);
      })
      .catch(() => {
        setBookings([]);
        setLedger([]);
        setRedemptions([]);
      });
  }, [user]);

  useEffect(() => {
    if (!user) return;
    const items = saved.map((key) => {
      const [kind, slug] = key.split(":") as ["homestay" | "tour", string];
      return { kind, slug };
    });
    void putSavedRemote(items).catch(() => undefined);
  }, [user, saved]);

  if (loading) {
    return <div className="min-h-[50vh]" />;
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
            <div className="rounded-[1.75rem] border border-[var(--ink-soft)]/10 bg-white p-6 text-center shadow-[0_18px_50px_-28px_rgba(18,63,54,0.45)] sm:p-8">
              <p className="text-sm text-[var(--ink-soft)]">{tx(copy.authSupport)}</p>
              <button
                type="button"
                onClick={() => openAuth("login")}
                className="mt-5 inline-flex h-10 items-center justify-center rounded-xl bg-[var(--jade)] px-4 text-sm font-medium text-white hover:bg-[var(--jade-deep)]"
              >
                {tx(copy.navSignIn)}
              </button>
            </div>
          </FadeIn>
        </section>
      </>
    );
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
        setError(err instanceof Error ? err.message : "Could not redeem");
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
          <div className="rounded-[1.75rem] border border-[var(--ink-soft)]/10 bg-white p-6 shadow-[0_18px_50px_-28px_rgba(18,63,54,0.45)] sm:p-8">
            <p className="text-xs font-semibold tracking-[0.14em] text-[var(--lantern)] uppercase">
              {tx(copy.accountPoints)}
            </p>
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
                <Label htmlFor="note">Note</Label>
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
          <div className="rounded-[1.75rem] border border-[var(--ink-soft)]/10 bg-white p-6 sm:p-8">
            <h2 className="font-[family-name:var(--font-display)] text-xl text-[var(--jade-deep)]">
              {tx(copy.accountTrips)}
            </h2>
            {bookings.length === 0 ? (
              <p className="mt-3 text-sm text-[var(--ink-soft)]">{tx(copy.accountEmptyTrips)}</p>
            ) : (
              <ul className="mt-4 divide-y divide-[var(--ink-soft)]/10">
                {bookings.map((item) => (
                  <li key={item.id} className="flex flex-wrap items-center justify-between gap-2 py-3 text-sm">
                    <div>
                      <p className="font-medium text-[var(--ink)]">
                        {item.selection ?? item.interest}
                      </p>
                      <p className="text-[var(--ink-soft)]">
                        {item.checkIn} → {item.checkOut}
                      </p>
                    </div>
                    <span className="rounded-full bg-[var(--mist)] px-2.5 py-1 text-xs font-medium text-[var(--jade-deep)]">
                      {item.status ?? "new"}
                      {item.pointsAwarded ? ` · +${item.pointsAwarded}` : ""}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </FadeIn>

        <FadeIn>
          <div className="rounded-[1.75rem] border border-[var(--ink-soft)]/10 bg-white p-6 sm:p-8">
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
                    Redeem {item.points} pts · {item.status}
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
