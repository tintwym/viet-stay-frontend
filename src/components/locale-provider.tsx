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

type LocaleContextValue = {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  copy: typeof ui;
  tx: (value: LocalizedString) => string;
};

const LocaleContext = createContext<LocaleContextValue | null>(null);

function persistLocale(locale: Locale) {
  window.localStorage.setItem(LOCALE_COOKIE, locale);
  document.cookie = `${LOCALE_COOKIE}=${locale};path=/;max-age=31536000;samesite=lax`;
  document.documentElement.lang = locale === "my" ? "my" : "en";
}

export function LocaleProvider({ children }: { children: ReactNode }) {
  // Always start with "en" so SSR HTML and the first client render match.
  const [locale, setLocaleState] = useState<Locale>("en");

  useEffect(() => {
    const saved = window.localStorage.getItem(LOCALE_COOKIE);
    const next = saved === "en" || saved === "my" ? saved : "en";
    setLocaleState(next);
    persistLocale(next);
  }, []);

  useEffect(() => {
    persistLocale(locale);
  }, [locale]);

  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next);
  }, []);

  const tx = useCallback(
    (value: LocalizedString) => t(value, locale),
    [locale],
  );

  const value = useMemo(
    () => ({ locale, setLocale, copy: ui, tx }),
    [locale, setLocale, tx],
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
