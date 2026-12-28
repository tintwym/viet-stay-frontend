"use client";

import { Elements, PaymentElement, useElements, useStripe } from "@stripe/react-stripe-js";
import type { PaymentIntent, SetupIntent, Stripe } from "@stripe/stripe-js";
import { useEffect, useMemo, useState, type FormEvent } from "react";
import { useLocale } from "@/components/locale-provider";
import { getStripe, stripeAppearance, stripeLocale } from "@/lib/stripe";

type Common = {
  publishableKey: string;
  clientSecret: string;
  customerSessionClientSecret?: string | null;
  submitLabel: string;
  busyLabel: string;
  returnUrl: string;
  onCancel: () => void;
};

type Props = Common &
  (
    | { mode: "setup"; onComplete: (intent: SetupIntent) => Promise<void> }
    | { mode: "payment"; onComplete: (intent: PaymentIntent) => Promise<void> }
  );

export function StripeForm(props: Props) {
  const { locale, copy, tx } = useLocale();
  const [stripe, setStripe] = useState<Stripe | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let active = true;
    getStripe(props.publishableKey)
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
  }, [props.publishableKey]);

  const options = useMemo(
    () => ({
      clientSecret: props.clientSecret,
      appearance: stripeAppearance,
      locale: stripeLocale(locale),
      ...(props.customerSessionClientSecret
        ? { customerSessionClientSecret: props.customerSessionClientSecret }
        : {}),
    }),
    [locale, props.clientSecret, props.customerSessionClientSecret],
  );

  if (failed) {
    return (
      <div className="space-y-3">
        <p className="av-alert text-sm" role="alert">
          {tx(copy.stripeLoadFailed)}
        </p>
        <button
          type="button"
          onClick={props.onCancel}
          className="inline-flex h-10 items-center rounded-full border border-[var(--jade)]/30 px-5 text-sm font-medium text-[var(--jade-deep)]"
        >
          {tx(copy.stripeCancel)}
        </button>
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
    <Elements stripe={stripe} options={options}>
      <StripeFields {...props} />
    </Elements>
  );
}

function StripeFields(props: Props) {
  const { copy, tx } = useLocale();
  const stripe = useStripe();
  const elements = useElements();
  const [ready, setReady] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [completed, setCompleted] = useState<SetupIntent | PaymentIntent | null>(null);

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    if (!stripe || !elements || busy) return;
    setBusy(true);
    setError(null);
    const fallback = tx(props.mode === "setup" ? copy.stripeCardFailed : copy.depositCheckoutFailed);
    try {
      const confirm = { elements, confirmParams: { return_url: props.returnUrl }, redirect: "if_required" as const };
      if (props.mode === "setup") {
        let intent = completed as SetupIntent | null;
        if (!intent) {
          const result = await stripe.confirmSetup(confirm);
          if (result.error) {
            setError(result.error.message ?? fallback);
            return;
          }
          intent = result.setupIntent;
          setCompleted(intent);
        }
        await props.onComplete(intent);
      } else {
        let intent = completed as PaymentIntent | null;
        if (!intent) {
          const result = await stripe.confirmPayment(confirm);
          if (result.error) {
            setError(result.error.message ?? fallback);
            return;
          }
          intent = result.paymentIntent;
          setCompleted(intent);
        }
        await props.onComplete(intent);
      }
    } catch (err) {
      setError(err instanceof Error && err.message ? err.message : fallback);
    } finally {
      setBusy(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      {!ready && !error ? (
        <p className="py-2 text-sm text-[var(--ink-soft)]" role="status">
          {tx(copy.stripeLoading)}
        </p>
      ) : null}
      <PaymentElement
        options={{ layout: "tabs" }}
        onReady={() => setReady(true)}
        onLoadError={() => setError(tx(copy.stripeLoadFailed))}
      />
      {error ? (
        <p className="av-alert text-sm" role="alert">
          {error}
        </p>
      ) : null}
      <div className="flex flex-wrap gap-2">
        <button
          type="submit"
          disabled={!stripe || !elements || !ready || busy}
          className="inline-flex h-11 flex-1 items-center justify-center rounded-full bg-[var(--jade)] px-5 text-sm font-medium text-white hover:bg-[var(--jade-deep)] disabled:opacity-60"
        >
          {busy ? props.busyLabel : props.submitLabel}
        </button>
        <button
          type="button"
          disabled={busy}
          onClick={props.onCancel}
          className="inline-flex h-11 items-center justify-center rounded-full border border-[var(--jade)]/30 px-5 text-sm font-medium text-[var(--jade-deep)] hover:bg-[var(--mist)] disabled:opacity-60"
        >
          {tx(copy.stripeCancel)}
        </button>
      </div>
      <p className="text-xs text-[var(--ink-soft)]">{tx(copy.stripeSecureNote)}</p>
    </form>
  );
}
