import type { Locale } from "@/lib/i18n";

/** Indicative rates for display only — not live FX. */
export const INDICATIVE_USD_VND_RATE = 25_500;
/** Rough market-style display rate for Myanmar guests. */
export const INDICATIVE_USD_MMK_RATE = 4_800;

export type DisplayCurrency = "USD" | "VND" | "MMK";

export const CURRENCY_COOKIE = "anviet-currency";

export function parseDisplayCurrency(raw: string | undefined): DisplayCurrency {
  if (raw === "VND") return "VND";
  if (raw === "MMK") return "MMK";
  return "USD";
}

export function convertUsdToVnd(usd: number): number {
  return Math.round(usd * INDICATIVE_USD_VND_RATE);
}

export function convertUsdToMmk(usd: number): number {
  return Math.round(usd * INDICATIVE_USD_MMK_RATE);
}

export function intlLocale(locale: Locale): string {
  if (locale === "vi") return "vi-VN";
  if (locale === "my") return "my-MM";
  return "en-US";
}

function formatWhole(amount: number): string {
  // en-US grouping is identical in Node SSR and browsers. Locale currency
  // patterns are not: my-MM is "1,180 US$" on Node and "US$1,180" in Chrome.
  return new Intl.NumberFormat("en-US", {
    maximumFractionDigits: 0,
    numberingSystem: "latn",
  }).format(amount);
}

/** Format a USD anchor amount in the visitor's chosen display currency. */
export function formatMoney(
  amountUsd: number,
  currency: DisplayCurrency,
  _locale: Locale,
  vndRate = INDICATIVE_USD_VND_RATE,
  mmkRate = INDICATIVE_USD_MMK_RATE,
): string {
  if (currency === "VND") {
    return `₫${formatWhole(Math.round(amountUsd * vndRate))}`;
  }
  if (currency === "MMK") {
    return `MMK ${formatWhole(Math.round(amountUsd * mmkRate))}`;
  }
  return `$${formatWhole(amountUsd)}`;
}
