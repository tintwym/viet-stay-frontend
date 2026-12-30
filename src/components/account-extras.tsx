"use client";

import { FormEvent, useEffect, useState, useTransition } from "react";
import { useLocale } from "@/components/locale-provider";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  claimPromo,
  createTraveler,
  deletePriceAlert,
  deleteTraveler,
  fetchMyPriceAlerts,
  fetchMyPromos,
  fetchMyTravelers,
} from "@/lib/api";
import type { GuestPromoClaim, GuestTraveler, PriceAlert } from "@/lib/types";

export function AccountExtras() {
  const { copy, tx } = useLocale();
  const [travelers, setTravelers] = useState<GuestTraveler[]>([]);
  const [promos, setPromos] = useState<GuestPromoClaim[]>([]);
  const [alerts, setAlerts] = useState<PriceAlert[]>([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [promoCode, setPromoCode] = useState("");
  const [note, setNote] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();

  function reload() {
    return Promise.all([fetchMyTravelers(), fetchMyPromos(), fetchMyPriceAlerts()])
      .then(([nextTravelers, nextPromos, nextAlerts]) => {
        setTravelers(nextTravelers);
        setPromos(nextPromos);
        setAlerts(nextAlerts);
      })
      .catch(() => {
        /* keep prior */
      });
  }

  useEffect(() => {
    void reload();
  }, []);

  function onAddTraveler(event: FormEvent) {
    event.preventDefault();
    setError(null);
    setNote(null);
    startTransition(async () => {
      try {
        await createTraveler({
          name: name.trim(),
          email: email.trim(),
          phone: phone.trim() || undefined,
        });
        setName("");
        setEmail("");
        setPhone("");
        setNote(tx(copy.accountTravelerSaved));
        await reload();
      } catch (err) {
        setError(err instanceof Error ? err.message : tx(copy.accountExtrasFailed));
      }
    });
  }

  function onClaimPromo(event: FormEvent) {
    event.preventDefault();
    setError(null);
    setNote(null);
    startTransition(async () => {
      try {
        await claimPromo(promoCode.trim());
        setPromoCode("");
        setNote(tx(copy.accountPromoClaimed));
        await reload();
      } catch (err) {
        setError(err instanceof Error ? err.message : tx(copy.accountExtrasFailed));
      }
    });
  }

  return (
    <div className="space-y-6">
      <div className="av-marketing-surface p-6 sm:p-8">
        <h2 className="font-[family-name:var(--font-display)] text-xl text-[var(--jade-deep)]">
          {tx(copy.accountTravelersTitle)}
        </h2>
        <p className="mt-1 text-sm text-[var(--ink-soft)]">{tx(copy.accountTravelersSupport)}</p>
        <ul className="mt-4 divide-y divide-[var(--ink-soft)]/10">
          {travelers.length === 0 ? (
            <li className="py-2 text-sm text-[var(--ink-soft)]">{tx(copy.accountTravelersEmpty)}</li>
          ) : (
            travelers.map((person) => (
              <li key={person.id} className="flex flex-wrap items-center justify-between gap-2 py-2.5 text-sm">
                <div>
                  <p className="font-medium text-[var(--ink)]">{person.name}</p>
                  <p className="text-[var(--ink-soft)]">
                    {person.email}
                    {person.phone ? ` · ${person.phone}` : ""}
                  </p>
                </div>
                <button
                  type="button"
                  className="text-xs font-medium text-[var(--jade-deep)] underline-offset-2 hover:underline"
                  onClick={() => {
                    startTransition(async () => {
                      try {
                        await deleteTraveler(person.id);
                        await reload();
                      } catch (err) {
                        setError(
                          err instanceof Error ? err.message : tx(copy.accountExtrasFailed),
                        );
                      }
                    });
                  }}
                >
                  {tx(copy.accountTravelerRemove)}
                </button>
              </li>
            ))
          )}
        </ul>
        <form onSubmit={onAddTraveler} className="mt-4 grid gap-3 sm:grid-cols-3">
          <div>
            <Label htmlFor="traveler-name">{tx(copy.authName)}</Label>
            <Input
              id="traveler-name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="mt-1.5"
              required
            />
          </div>
          <div>
            <Label htmlFor="traveler-email">{tx(copy.authEmail)}</Label>
            <Input
              id="traveler-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-1.5"
              required
            />
          </div>
          <div>
            <Label htmlFor="traveler-phone">{tx(copy.authPhone)}</Label>
            <Input
              id="traveler-phone"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="mt-1.5"
            />
          </div>
          <div className="sm:col-span-3">
            <Button type="submit" variant="marketing" size="pill" disabled={pending}>
              {tx(copy.accountTravelerAdd)}
            </Button>
          </div>
        </form>
      </div>

      <div className="av-marketing-surface p-6 sm:p-8">
        <h2 className="font-[family-name:var(--font-display)] text-xl text-[var(--jade-deep)]">
          {tx(copy.accountPromosTitle)}
        </h2>
        <p className="mt-1 text-sm text-[var(--ink-soft)]">{tx(copy.accountPromosSupport)}</p>
        <ul className="mt-4 divide-y divide-[var(--ink-soft)]/10">
          {promos.length === 0 ? (
            <li className="py-2 text-sm text-[var(--ink-soft)]">{tx(copy.accountPromosEmpty)}</li>
          ) : (
            promos.map((item) => (
              <li key={item.id} className="flex justify-between gap-3 py-2.5 text-sm">
                <span className="font-mono font-medium text-[var(--jade-deep)]">{item.code}</span>
                <span className="text-[var(--ink-soft)]">{item.percent ? `−${item.percent}%` : `~$${item.discountUsd}`}</span>
              </li>
            ))
          )}
        </ul>
        <form onSubmit={onClaimPromo} className="mt-4 flex flex-wrap items-end gap-3">
          <div className="min-w-[12rem] flex-1">
            <Label htmlFor="promo-code">{tx(copy.accountPromoCodeLabel)}</Label>
            <Input
              id="promo-code"
              value={promoCode}
              onChange={(e) => setPromoCode(e.target.value)}
              className="mt-1.5"
              required
            />
          </div>
          <Button type="submit" variant="marketing" size="pill" disabled={pending}>
            {tx(copy.accountPromoClaimCta)}
          </Button>
        </form>
      </div>

      <div className="av-marketing-surface p-6 sm:p-8">
        <h2 className="font-[family-name:var(--font-display)] text-xl text-[var(--jade-deep)]">
          {tx(copy.accountAlertsTitle)}
        </h2>
        <p className="mt-1 text-sm text-[var(--ink-soft)]">{tx(copy.accountAlertsSupport)}</p>
        <ul className="mt-4 divide-y divide-[var(--ink-soft)]/10">
          {alerts.length === 0 ? (
            <li className="py-2 text-sm text-[var(--ink-soft)]">{tx(copy.accountAlertsEmpty)}</li>
          ) : (
            alerts.map((item) => (
              <li key={item.id} className="flex flex-wrap items-center justify-between gap-2 py-2.5 text-sm">
                <span className="text-[var(--ink)]">
                  {item.kind}:{item.slug}
                  <span className="text-[var(--ink-soft)]"> · {item.email}</span>
                </span>
                <button
                  type="button"
                  className="text-xs font-medium text-[var(--jade-deep)] underline-offset-2 hover:underline"
                  onClick={() => {
                    startTransition(async () => {
                      try {
                        await deletePriceAlert(item.id);
                        await reload();
                      } catch (err) {
                        setError(
                          err instanceof Error ? err.message : tx(copy.accountExtrasFailed),
                        );
                      }
                    });
                  }}
                >
                  {tx(copy.accountAlertRemove)}
                </button>
              </li>
            ))
          )}
        </ul>
      </div>

      {note ? (
        <p className="text-sm text-[var(--jade)]" role="status">
          {note}
        </p>
      ) : null}
      {error ? (
        <p className="av-alert text-sm" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}
