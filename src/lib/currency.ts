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
  if (currency === "MMK") {
    return new Intl.NumberFormat(intlLocale(locale), {
      style: "currency",
      currency: "MMK",
      maximumFractionDigits: 0,
    }).format(convertUsdToMmk(amountUsd));
  }
  return new Intl.NumberFormat(intlLocale(locale), {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(amountUsd);
}
