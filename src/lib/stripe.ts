import type { Appearance, Stripe, StripeElementLocale } from "@stripe/stripe-js";
import { loadStripe } from "@stripe/stripe-js/pure";
import { fetchDepositConfig } from "@/lib/api";

export type StripeConfig = { enabled: boolean; publishableKey: string };

let configPromise: Promise<StripeConfig> | null = null;
const instances = new Map<string, Promise<Stripe | null>>();

export function loadStripeConfig(): Promise<StripeConfig> {
  configPromise ??= fetchDepositConfig()
    .then((config) => ({
      enabled: config.stripeEnabled,
      publishableKey: config.stripeEnabled
        ? config.publishableKey?.trim() || process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY?.trim() || ""
        : "",
    }))
    .catch((error) => {
      configPromise = null;
      throw error;
    });
  return configPromise;
}

export function getStripe(publishableKey: string): Promise<Stripe | null> {
  let instance = instances.get(publishableKey);
  if (!instance) {
    instance = loadStripe(publishableKey).catch((error) => {
      instances.delete(publishableKey);
      throw error;
    });
    instances.set(publishableKey, instance);
  }
  return instance;
}

export const stripeAppearance: Appearance = {
  theme: "stripe",
  variables: {
    colorPrimary: "#1d6d5c",
    borderRadius: "12px",
    fontFamily: "system-ui, sans-serif",
  },
};

export const stripeCheckoutAppearance: Omit<Appearance, "rules"> = {
  theme: "stripe",
  labels: "auto",
  inputs: "spaced",
  variables: {
    borderRadius: "4px",
    colorBackground: "#ffffff",
    colorDanger: "#df1b41",
    colorPrimary: "#0570de",
    colorSuccess: "#00c853",
    colorText: "#30313d",
    fontSizeBase: "16px",
    spacingUnit: "4px",
  },
};

export function stripeLocale(locale: string): StripeElementLocale {
  return locale === "vi" ? "vi" : "en";
}
