import type { Locale } from "@/lib/i18n";

/** Indicative rate for display only — not live FX. */
export const INDICATIVE_USD_VND_RATE = 25_500;

export type DisplayCurrency = "USD" | "VND";

export const CURRENCY_COOKIE = "anviet-currency";

export function parseDisplayCurrency(raw: string | undefined): DisplayCurrency {
  return raw === "VND" ? "VND" : "USD";
}

export function convertUsdToVnd(usd: number): number {
  return Math.round(usd * INDICATIVE_USD_VND_RATE);
}

export function intlLocale(locale: Locale): string {
  if (locale === "vi") return "vi-VN";
  if (locale === "my") return "my-MM";
  return "en-US";
}

/** Format a USD anchor amount in the visitor's chosen display currency. */
export function formatMoney(
  amountUsd: number,
  currency: DisplayCurrency,
  locale: Locale,
): string {
  if (currency === "VND") {
    return new Intl.NumberFormat(intlLocale(locale), {
      style: "currency",
      currency: "VND",
      maximumFractionDigits: 0,
    }).format(convertUsdToVnd(amountUsd));
  }
  return new Intl.NumberFormat(intlLocale(locale), {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(amountUsd);
}