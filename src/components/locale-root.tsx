import type { ReactNode } from "react";
import { cookies } from "next/headers";
import { AuthModalProvider } from "@/components/auth-modal";
import { HeaderSurfaceProvider } from "@/components/header-surface";
import { LocaleProvider } from "@/components/locale-provider";
import { CurrencyProvider } from "@/components/currency-provider";
import { GuestSessionProvider } from "@/lib/auth";
import {
  CURRENCY_COOKIE,
  parseDisplayCurrency,
} from "@/lib/currency";
import { LOCALE_COOKIE, parseLocale } from "@/lib/i18n";
import { MaintenanceGate, SiteConfigProvider } from "@/components/site-config";
import { getSiteConfig } from "@/lib/site-config-server";

function allowed<T extends string>(all: T[], chosen?: string[]) {
  const list = all.filter((x) => Array.isArray(chosen) && chosen.includes(x));
  return list.length ? list : all;
}

export async function LocaleRoot({ children }: { children: ReactNode }) {
  const cookieStore = await cookies();
  const config = await getSiteConfig();
  const languages = allowed([parseLocale("en"), parseLocale("vi"), parseLocale("my")], config.languages);
  const currencies = allowed([parseDisplayCurrency("USD"), parseDisplayCurrency("VND"), parseDisplayCurrency("MMK")], config.currencies);
  const wantedLocale = parseLocale(cookieStore.get(LOCALE_COOKIE)?.value);
  const wantedCurrency = parseDisplayCurrency(cookieStore.get(CURRENCY_COOKIE)?.value);
  const locale = languages.includes(wantedLocale) ? wantedLocale : languages[0];
  const currency = currencies.includes(wantedCurrency) ? wantedCurrency : currencies[0];

  return (
    <SiteConfigProvider config={config}>
      <LocaleProvider initialLocale={locale}>
        <CurrencyProvider
          initialCurrency={currency}
          vndRate={Number(config.vndPerUsd) || undefined}
          mmkRate={Number(config.mmkPerUsd) || undefined}
        >
          <GuestSessionProvider>
            <HeaderSurfaceProvider>
              <AuthModalProvider>
                <MaintenanceGate>{children}</MaintenanceGate>
              </AuthModalProvider>
            </HeaderSurfaceProvider>
          </GuestSessionProvider>
        </CurrencyProvider>
      </LocaleProvider>
    </SiteConfigProvider>
  );
}
