"use client";

import type { StripeCheckoutSession } from "@stripe/stripe-js";
import { CreditCard } from "lucide-react";
import { useEffect, useState } from "react";
import { useLocale } from "@/components/locale-provider";
import { StripeCheckoutForm } from "@/components/stripe-checkout-form";
import { startShareQuoteDepositCheckout, syncShareQuoteDeposit } from "@/lib/api";
import { loadStripeConfig, type StripeConfig } from "@/lib/stripe";
import type { DepositCheckoutResponse, PublicGuestQuote } from "@/lib/types";

export function StripeDeposit({
  token,
  amountUsd,
  onQuote,
  onProcessing,
}: {
  token: string;
  amountUsd: number;
  onQuote: (quote: PublicGuestQuote) => void;
  onProcessing?: () => void;
}) {
  const { copy, tx } = useLocale();
  const [config, setConfig] = useState<StripeConfig | null>(null);
  const [checkout, setCheckout] = useState<DepositCheckoutResponse | null>(null);
  const [busy, setBusy] = useState(false);
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    loadStripeConfig()
      .catch(() => ({ enabled: true, publishableKey: "" }))
      .then((next) => {
        if (active) setConfig(next);
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!processing) return;
    let attempts = 0;
    const timer = window.setInterval(() => {
      attempts += 1;
      if (attempts > 10) {
        window.clearInterval(timer);
        return;
      }
      syncShareQuoteDeposit(token)
        .then((quote) => {
          if (quote.depositStatus === "paid") onQuote(quote);
        })
        .catch(() => undefined);
    }, 3000);
    return () => window.clearInterval(timer);
  }, [onQuote, processing, token]);

  async function onStart() {
    setBusy(true);
    setError(null);
    try {
      if (!config?.publishableKey) {
        const refreshed = await loadStripeConfig().catch(() => null);
        if (!refreshed?.publishableKey) {
          setError(tx(copy.depositCheckoutFailed));
          return;
        }
        setConfig(refreshed);
      }
      const result = await startShareQuoteDepositCheckout(token);
      if (result.stripe && result.clientSecret) {
        setCheckout(result);
        return;
      }
      setError(tx(copy.depositCheckoutFailed));
    } catch (err) {
      setError(err instanceof Error ? err.message : tx(copy.depositCheckoutFailed));
      syncShareQuoteDeposit(token)
        .then((quote) => {
          if (quote.depositStatus === "paid") onQuote(quote);
        })
        .catch(() => undefined);
    } finally {
      setBusy(false);
    }
  }

  async function onComplete(session: StripeCheckoutSession) {
    const settled = session.status.type === "complete";
    const quote = await syncShareQuoteDeposit(token).catch((err: unknown) => {
      if (settled) return null;
      throw err;
    });
    if (quote?.depositStatus === "paid") {
      onQuote(quote);
      return;
    }
    if (settled) {
      setCheckout(null);
      setProcessing(true);
      onProcessing?.();
      return;
    }
    throw new Error(tx(copy.stripePaymentFailed));
  }

  return (
    <div className="mt-5 rounded-xl border border-[var(--jade)]/20 bg-[var(--mist)]/40 p-4">
      <div className="flex items-center justify-between gap-3">
        <p className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--jade-deep)]">
          <CreditCard className="size-4" aria-hidden />
          {tx(copy.stripeTitle)}
        </p>
        <p className="text-lg font-semibold text-[var(--jade-deep)]">${checkout?.amountUsd ?? amountUsd}</p>
      </div>
      <p className="mt-1 text-xs text-[var(--ink-soft)]">{tx(copy.accountDepositPending)}</p>

      {processing ? (
        <p className="mt-3 rounded-lg bg-white px-3 py-2 text-sm text-[var(--jade-deep)]" role="status">
          {tx(copy.stripeProcessing)}
        </p>
      ) : checkout && config ? (
        <div className="mt-4 rounded-xl bg-white p-4">
          <StripeCheckoutForm
            key={checkout.clientSecret}
            publishableKey={config.publishableKey}
            clientSecret={checkout.clientSecret}
            onComplete={onComplete}
            onCancel={() => setCheckout(null)}
          />
        </div>
      ) : (
        <>
          <button
            type="button"
            disabled={busy || !config}
            onClick={() => void onStart()}
            className="mt-3 inline-flex h-11 w-full items-center justify-center rounded-full bg-[var(--jade)] px-4 text-sm font-medium text-white hover:bg-[var(--jade-deep)] disabled:opacity-60"
          >
            {busy ? tx(copy.stripeLoading) : tx(copy.accountPayDepositCta)}
          </button>
          {error ? (
            <p className="av-alert mt-2 text-sm" role="alert">
              {error}
            </p>
          ) : null}
          <p className="mt-2 text-xs text-[var(--ink-soft)]">{tx(copy.stripeSecureNote)}</p>
        </>
      )}
    </div>
  );
}
