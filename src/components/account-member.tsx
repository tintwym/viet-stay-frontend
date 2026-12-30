"use client";

import { FormEvent, useEffect, useState, useTransition } from "react";
import { AccountBilling } from "@/components/account-billing";
import { useLocale } from "@/components/locale-provider";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import {
  fetchMyCredits,
  fetchMyLoyalty,
  fetchMyPreferences,
  putMyPreferences,
} from "@/lib/api";
import type {
  GuestPreferences,
  LoyaltyStatus,
  PaymentCredit,
} from "@/lib/types";

const CURRENCIES = ["USD", "VND", "MMK"].map((c) => ({ value: c, label: c }));

export function AccountMember() {
  const { copy, tx } = useLocale();
  const [loyalty, setLoyalty] = useState<LoyaltyStatus | null>(null);
  const [credits, setCredits] = useState<PaymentCredit[]>([]);
  const [prefs, setPrefs] = useState<GuestPreferences | null>(null);
  const [dietary, setDietary] = useState("");
  const [accessibility, setAccessibility] = useState("");
  const [defaultGuests, setDefaultGuests] = useState("2");
  const [neighborhood, setNeighborhood] = useState("");
  const [currency, setCurrency] = useState("USD");
  const [notes, setNotes] = useState("");
  const [note, setNote] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();

  function reload() {
    return Promise.all([
      fetchMyLoyalty().catch(() => null),
      fetchMyCredits().catch(() => [] as PaymentCredit[]),
      fetchMyPreferences().catch(() => null),
    ]).then(([nextLoyalty, nextCredits, nextPrefs]) => {
      setLoyalty(nextLoyalty);
      setCredits(nextCredits);
      if (nextPrefs) {
        setPrefs(nextPrefs);
        setDietary((nextPrefs.dietary ?? []).join(", "));
        setAccessibility((nextPrefs.accessibility ?? []).join(", "));
        setDefaultGuests(String(nextPrefs.defaultGuests ?? 2));
        setNeighborhood(nextPrefs.preferredNeighborhood ?? "");
        setCurrency(nextPrefs.currency ?? "USD");
        setNotes(nextPrefs.notes ?? "");
      }
    });
  }

  useEffect(() => {
    void reload();
  }, []);

  function onSavePrefs(event: FormEvent) {
    event.preventDefault();
    setError(null);
    startTransition(async () => {
      try {
        await putMyPreferences({
          dietary: dietary
            .split(",")
            .map((item) => item.trim())
            .filter(Boolean),
          accessibility: accessibility
            .split(",")
            .map((item) => item.trim())
            .filter(Boolean),
          defaultGuests: Number(defaultGuests) || 2,
          preferredNeighborhood: neighborhood.trim() || null,
          currency,
          notes: notes.trim() || null,
        });
        setNote(tx(copy.accountPrefsSaved));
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
          {tx(copy.accountLoyaltyTitle)}
        </h2>
        {loyalty ? (
          <>
            <p className="mt-2 text-sm capitalize text-[var(--ink)]">
              {tx(copy.accountLoyaltyTier)}:{" "}
              <span className="font-semibold text-[var(--jade-deep)]">{loyalty.tier}</span>
              {loyalty.memberDiscountPercent > 0
                ? ` · ${loyalty.memberDiscountPercent}% ${tx(copy.accountMemberRate)}`
                : ""}
            </p>
            <p className="mt-1 text-sm text-[var(--ink-soft)]">
              {tx(copy.accountLifetimePoints)}: {loyalty.lifetimePoints}
              {loyalty.nextTier
                ? ` · ${loyalty.pointsToNextTier} ${tx(copy.accountPointsToNext)} (${loyalty.nextTier})`
                : ""}
            </p>
            {loyalty.nextTierAt != null && loyalty.nextTierAt > 0 ? (
              <div className="mt-3 h-2 overflow-hidden rounded-full bg-[var(--mist)]">
                <div
                  className="h-full rounded-full bg-[var(--jade)]"
                  style={{
                    width: `${Math.min(
                      100,
                      Math.round(
                        (loyalty.lifetimePoints / Math.max(loyalty.nextTierAt, 1)) * 100,
                      ),
                    )}%`,
                  }}
                />
              </div>
            ) : null}
          </>
        ) : (
          <p className="mt-2 text-sm text-[var(--ink-soft)]">{tx(copy.accountLoyaltyLoading)}</p>
        )}
      </div>

      <div className="av-marketing-surface p-6 sm:p-8">
        <h2 className="font-[family-name:var(--font-display)] text-xl text-[var(--jade-deep)]">
          {tx(copy.accountCreditsTitle)}
        </h2>
        <p className="mt-1 text-sm text-[var(--ink-soft)]">{tx(copy.accountCreditsSupport)}</p>
        <ul className="mt-4 divide-y divide-[var(--ink-soft)]/10">
          {credits.length === 0 ? (
            <li className="py-2 text-sm text-[var(--ink-soft)]">{tx(copy.accountCreditsEmpty)}</li>
          ) : (
            credits.map((item) => (
              <li key={item.id} className="flex justify-between gap-3 py-2.5 text-sm">
                <span className="text-[var(--ink)]">
                  ${item.amountUsd} · {item.kind} · {item.status}
                </span>
                <span className="text-[var(--ink-soft)]">{item.createdAt.slice(0, 10)}</span>
              </li>
            ))
          )}
        </ul>
      </div>

      <AccountBilling />

      <div className="av-marketing-surface p-6 sm:p-8">
        <h2 className="font-[family-name:var(--font-display)] text-xl text-[var(--jade-deep)]">
          {tx(copy.accountPrefsTitle)}
        </h2>
        <p className="mt-1 text-sm text-[var(--ink-soft)]">{tx(copy.accountPrefsSupport)}</p>
        <form onSubmit={onSavePrefs} className="mt-4 grid gap-3 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <Label htmlFor="dietary">{tx(copy.accountPrefsDietary)}</Label>
            <Input
              id="dietary"
              value={dietary}
              onChange={(e) => setDietary(e.target.value)}
              className="mt-1.5"
              placeholder={tx(copy.accountPrefsDietaryPlaceholder)}
            />
          </div>
          <div className="sm:col-span-2">
            <Label htmlFor="accessibility">{tx(copy.accountPrefsAccess)}</Label>
            <Input
              id="accessibility"
              value={accessibility}
              onChange={(e) => setAccessibility(e.target.value)}
              className="mt-1.5"
              placeholder={tx(copy.accountPrefsAccessPlaceholder)}
            />
          </div>
          <div>
            <Label htmlFor="default-guests">{tx(copy.guests)}</Label>
            <Input
              id="default-guests"
              type="number"
              min={1}
              max={20}
              value={defaultGuests}
              onChange={(e) => setDefaultGuests(e.target.value)}
              className="mt-1.5"
            />
          </div>
          <div>
            <Label htmlFor="currency">{tx(copy.currencyLabel)}</Label>
            <Select
              items={CURRENCIES}
              value={currency}
              onValueChange={(value) => {
                if (value != null) setCurrency(value);
              }}
            >
              <SelectTrigger id="currency" className="mt-1.5">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {CURRENCIES.map((c) => (
                  <SelectItem key={c.value} value={c.value}>
                    {c.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="sm:col-span-2">
            <Label htmlFor="neighborhood">{tx(copy.accountPrefsNeighborhood)}</Label>
            <Input
              id="neighborhood"
              value={neighborhood}
              onChange={(e) => setNeighborhood(e.target.value)}
              className="mt-1.5"
            />
          </div>
          <div className="sm:col-span-2">
            <Label htmlFor="pref-notes">{tx(copy.accountNoteLabel)}</Label>
            <Input
              id="pref-notes"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="mt-1.5"
            />
          </div>
          <div className="sm:col-span-2">
            <Button type="submit" variant="marketing" size="pill" disabled={pending}>
              {tx(copy.accountPrefsSave)}
            </Button>
          </div>
        </form>
        {prefs?.updatedAt ? (
          <p className="mt-2 text-xs text-[var(--ink-soft)]">
            {prefs.updatedAt.slice(0, 10)}
          </p>
        ) : null}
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
