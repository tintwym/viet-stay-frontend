"use client";

import type { SetupIntent } from "@stripe/stripe-js";
import { CreditCard } from "lucide-react";
import { useEffect, useState } from "react";
import { useLocale } from "@/components/locale-provider";
import { StripeForm } from "@/components/stripe-form";
import { Button } from "@/components/ui/button";
import {
  confirmBillingMethod,
  createBillingSetupIntent,
  deleteBillingMethod,
  fetchBillingMethods,
} from "@/lib/api";
import { getStripe, loadStripeConfig, type StripeConfig } from "@/lib/stripe";
import type { BillingMethod } from "@/lib/types";

async function saveSetupIntent(intent: SetupIntent) {
  const method = intent.payment_method;
  const id = typeof method === "string" ? method : method?.id;
  if (intent.status !== "succeeded" || !id) return false;
  await confirmBillingMethod(id);
  return true;
}

export function AccountBilling() {
  const { copy, tx } = useLocale();
  const [methods, setMethods] = useState<BillingMethod[]>([]);
  const [config, setConfig] = useState<StripeConfig | null>(null);
  const [clientSecret, setClientSecret] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [opening, setOpening] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    let active = true;
    fetchBillingMethods()
      .then((rows) => {
        if (active) setMethods(rows);
      })
      .catch(() => undefined);

    loadStripeConfig()
      .catch(() => ({ enabled: false, publishableKey: "" }))
      .then(async (next) => {
        if (!active) return;
        setConfig(next);
        const url = new URL(window.location.href);
        const returned = url.searchParams.get("setup_intent_client_secret");
        if (!returned || !next.publishableKey) return;
        for (const key of ["setup_intent", "setup_intent_client_secret", "redirect_status"]) {
          url.searchParams.delete(key);
        }
        window.history.replaceState(window.history.state, "", url);
        try {
          const stripe = await getStripe(next.publishableKey);
          const result = await stripe?.retrieveSetupIntent(returned);
          if (result?.setupIntent && (await saveSetupIntent(result.setupIntent))) {
            const rows = await fetchBillingMethods();
            if (active) {
              setMethods(rows);
              setSaved(true);
            }
          } else if (active) {
            setError(tx(copy.stripeCardFailed));
          }
        } catch (err) {
          if (active) setError(err instanceof Error ? err.message : tx(copy.stripeCardFailed));
        }
      });
    return () => {
      active = false;
    };
    // Runs once on mount; locale changes should not refetch billing.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const available = Boolean(config?.enabled && config.publishableKey);

  async function onAdd() {
    setOpening(true);
    setError(null);
    setSaved(false);
    try {
      const intent = await createBillingSetupIntent();
      setClientSecret(intent.clientSecret);
    } catch (err) {
      setError(err instanceof Error ? err.message : tx(copy.accountBillingUnavailable));
    } finally {
      setOpening(false);
    }
  }

  async function onRemove(id: string) {
    setBusy(true);
    setError(null);
    setSaved(false);
    try {
      await deleteBillingMethod(id);
      setMethods(await fetchBillingMethods());
    } catch (err) {
      setError(err instanceof Error ? err.message : tx(copy.accountExtrasFailed));
    } finally {
      setBusy(false);
    }
  }

  async function onComplete(intent: SetupIntent) {
    if (!(await saveSetupIntent(intent))) throw new Error(tx(copy.stripeCardFailed));
    setMethods(await fetchBillingMethods());
    setClientSecret(null);
    setSaved(true);
  }

  return (
    <div className="av-marketing-surface p-6 sm:p-8">
      <h2 className="font-[family-name:var(--font-display)] text-xl text-[var(--jade-deep)]">
        {tx(copy.accountBillingTitle)}
      </h2>
      <p className="mt-1 text-sm text-[var(--ink-soft)]">{tx(copy.accountBillingSupport)}</p>
      <ul className="mt-4 divide-y divide-[var(--ink-soft)]/10">
        {methods.length === 0 ? (
          <li className="py-2 text-sm text-[var(--ink-soft)]">{tx(copy.accountBillingEmpty)}</li>
        ) : (
          methods.map((item) => (
            <li key={item.id} className="flex flex-wrap items-center justify-between gap-2 py-2.5 text-sm">
              <span className="inline-flex items-center gap-2 font-medium text-[var(--ink)]">
                <CreditCard className="size-4 text-[var(--jade)]" aria-hidden />
                {(item.brand || "Card").toUpperCase()} ···· {item.last4}
                {item.expMonth && item.expYear
                  ? ` · ${String(item.expMonth).padStart(2, "0")}/${item.expYear}`
                  : ""}
              </span>
              <button
                type="button"
                disabled={busy}
                className="text-xs font-medium text-[var(--jade-deep)] underline-offset-2 hover:underline disabled:opacity-60"
                onClick={() => void onRemove(item.id)}
              >
                {tx(copy.accountTravelerRemove)}
              </button>
            </li>
          ))
        )}
      </ul>

      {error ? (
        <p className="av-alert mt-3 text-sm" role="alert">
          {error}
        </p>
      ) : null}
      {saved ? (
        <p className="mt-3 text-sm text-[var(--jade-deep)]" role="status">
          {tx(copy.stripeCardSaved)}
        </p>
      ) : null}

      {clientSecret && config ? (
        <div className="mt-4 rounded-xl border border-[var(--jade)]/15 bg-white p-4">
          <StripeForm
            mode="setup"
            publishableKey={config.publishableKey}
            clientSecret={clientSecret}
            submitLabel={tx(copy.stripeSaveCard)}
            busyLabel={tx(copy.stripeSaving)}
            returnUrl={`${window.location.origin}/account`}
            onComplete={onComplete}
            onCancel={() => setClientSecret(null)}
          />
        </div>
      ) : config && !available ? (
        <p className="mt-4 rounded-xl bg-[var(--mist)]/60 px-4 py-3 text-sm text-[var(--ink-soft)]">
          {tx(copy.accountBillingUnavailable)}
        </p>
      ) : (
        <Button
          type="button"
          variant="outline"
          size="pill"
          className="mt-4"
          disabled={busy || opening || !available}
          onClick={() => void onAdd()}
        >
          {tx(opening ? copy.stripeLoading : copy.accountBillingAdd)}
        </Button>
      )}
    </div>
  );
}
