"use client";

import { CheckoutForm, CheckoutFormProvider, useCheckoutForm } from "@stripe/react-stripe-js/checkout";
import type { Stripe, StripeCheckoutFormConfirmEvent, StripeCheckoutSession } from "@stripe/stripe-js";
import { useEffect, useMemo, useRef, useState } from "react";
import { useLocale } from "@/components/locale-provider";
import { getStripe, stripeCheckoutAppearance } from "@/lib/stripe";

const formOptions = { layout: "expanded" } as const;

type Props = {
  publishableKey: string;
  clientSecret: string;
  onComplete: (session: StripeCheckoutSession) => Promise<void>;
  onCancel: () => void;
};

export function StripeCheckoutForm({ publishableKey, clientSecret, onComplete, onCancel }: Props) {
  const { copy, tx } = useLocale();
  const [stripe, setStripe] = useState<Stripe | null>(null);
  const [failed, setFailed] = useState(false);
  const options = useMemo(() => ({ clientSecret, appearance: stripeCheckoutAppearance }), [clientSecret]);

  useEffect(() => {
    let active = true;
    getStripe(publishableKey)
      .then((instance) => {
        if (!active) return;
        if (instance) setStripe(instance);
        else setFailed(true);
      })
      .catch(() => {
        if (active) setFailed(true);
      });
    return () => {
      active = false;
    };
  }, [publishableKey]);

  if (failed) {
    return (
      <div className="space-y-3">
        <p className="av-alert text-sm" role="alert">
          {tx(copy.stripeLoadFailed)}
        </p>
        <CancelButton onCancel={onCancel} />
      </div>
    );
  }

  if (!stripe) {
    return (
      <p className="py-4 text-sm text-[var(--ink-soft)]" role="status">
        {tx(copy.stripeLoading)}
      </p>
    );
  }

  return (
    <CheckoutFormProvider stripe={stripe} options={options}>
      <CheckoutFields onComplete={onComplete} onCancel={onCancel} />
    </CheckoutFormProvider>
  );
}

function CheckoutFields({ onComplete, onCancel }: Pick<Props, "onComplete" | "onCancel">) {
  const { copy, tx } = useLocale();
  const checkoutState = useCheckoutForm();
  const [ready, setReady] = useState(false);
  const [loadFailed, setLoadFailed] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const confirming = useRef(false);

  async function onConfirm(event: StripeCheckoutFormConfirmEvent) {
    if (checkoutState.type !== "success" || confirming.current) return;
    confirming.current = true;
    setBusy(true);
    setError(null);
    const fallback = tx(copy.stripePaymentFailed);
    try {
      const result = await checkoutState.checkout.confirm({ formConfirmEvent: event, redirect: "if_required" });
      // The embedded form shows its own message for declined or invalid payments.
      if (result.type === "error") return;
      await onComplete(result.session);
    } catch (err) {
      console.error("Payment confirmation error:", err);
      setError(err instanceof Error && err.message ? err.message : fallback);
    } finally {
      confirming.current = false;
      setBusy(false);
    }
  }

  const failed = loadFailed || checkoutState.type === "error";

  return (
    <div className="space-y-4">
      {!ready && !failed ? (
        <p className="py-2 text-sm text-[var(--ink-soft)]" role="status">
          {tx(copy.stripeLoading)}
        </p>
      ) : null}
      <CheckoutForm
        id="checkout-form"
        options={formOptions}
        onReady={() => setReady(true)}
        onLoadError={() => setLoadFailed(true)}
        onConfirm={onConfirm}
      />
      {failed || error ? (
        <p className="av-alert text-sm" role="alert">
          {failed ? tx(copy.stripeLoadFailed) : error}
        </p>
      ) : null}
      <CancelButton onCancel={onCancel} disabled={busy} />
      <p className="text-xs text-[var(--ink-soft)]">{tx(copy.stripeSecureNote)}</p>
    </div>
  );
}

function CancelButton({ onCancel, disabled }: { onCancel: () => void; disabled?: boolean }) {
  const { copy, tx } = useLocale();
  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onCancel}
      className="inline-flex h-10 items-center justify-center rounded-full border border-[var(--jade)]/30 px-5 text-sm font-medium text-[var(--jade-deep)] hover:bg-[var(--mist)] disabled:opacity-60"
    >
      {tx(copy.stripeCancel)}
    </button>
  );
}
