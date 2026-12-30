"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import {
  CURRENCY_COOKIE,
  formatMoney,
  type DisplayCurrency,
} from "@/lib/currency";
import { useLocale } from "@/components/locale-provider";

type CurrencyContextValue = {
  currency: DisplayCurrency;
  setCurrency: (currency: DisplayCurrency) => void;
  formatPrice: (amountUsd: number) => string;
};

const CurrencyContext = createContext<CurrencyContextValue | null>(null);

export function CurrencyProvider({
  initialCurrency,
  vndRate,
  mmkRate,
  children,
}: {
  initialCurrency: DisplayCurrency;
  vndRate?: number;
  mmkRate?: number;
  children: ReactNode;
}) {
  const { locale } = useLocale();
  const [currency, setCurrencyState] = useState<DisplayCurrency>(initialCurrency);

  const setCurrency = useCallback((next: DisplayCurrency) => {
    document.cookie = `${CURRENCY_COOKIE}=${next};path=/;max-age=31536000;samesite=lax`;
    setCurrencyState(next);
  }, []);

  const formatPrice = useCallback(
    (amountUsd: number) => formatMoney(amountUsd, currency, locale, vndRate, mmkRate),
    [currency, locale, vndRate, mmkRate],
  );

  const value = useMemo(
    () => ({ currency, setCurrency, formatPrice }),
    [currency, setCurrency, formatPrice],
  );

  return (
    <CurrencyContext.Provider value={value}>{children}</CurrencyContext.Provider>
  );
}

export function useCurrency() {
  const ctx = useContext(CurrencyContext);
  if (!ctx) {
    throw new Error("useCurrency must be used within CurrencyProvider");
  }
  return ctx;
}

export function useFormatPrice() {
  return useCurrency().formatPrice;
}