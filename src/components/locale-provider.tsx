"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import {
  ui,
  t,
  LOCALE_COOKIE,
  type Locale,
  type LocalizedString,
} from "@/lib/i18n";
import { titleCaseEn } from "@/lib/title-case";

type LocaleContextValue = {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  copy: typeof ui;
  tx: (value: LocalizedString) => string;
  txTitle: (value: LocalizedString) => string;
};

const LocaleContext = createContext<LocaleContextValue | null>(null);

export function LocaleProvider({
  initialLocale,
  children,
}: {
  initialLocale: Locale;
  children: ReactNode;
}) {
  // The server reads the same cookie, so SSR HTML already matches this locale.
  const [locale, setLocaleState] = useState<Locale>(initialLocale);

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  const setLocale = useCallback((next: Locale) => {
    document.cookie = `${LOCALE_COOKIE}=${next};path=/;max-age=31536000;samesite=lax`;
    setLocaleState(next);
  }, []);

  const tx = useCallback(
    (value: LocalizedString) => t(value, locale),
    [locale],
  );

  const txTitle = useCallback(
    (value: LocalizedString) => {
      const text = t(value, locale);
      return locale === "en" ? titleCaseEn(text) : text;
    },
    [locale],
  );

  const value = useMemo(
    () => ({ locale, setLocale, copy: ui, tx, txTitle }),
    [locale, setLocale, tx, txTitle],
  );

  return (
    <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>
  );
}

export function useLocale() {
  const ctx = useContext(LocaleContext);
  if (!ctx) {
    throw new Error("useLocale must be used within LocaleProvider");
  }
  return ctx;
}
