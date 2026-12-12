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

export async function LocaleRoot({ children }: { children: ReactNode }) {
  const cookieStore = await cookies();
  const locale = parseLocale(cookieStore.get(LOCALE_COOKIE)?.value);
  const currency = parseDisplayCurrency(cookieStore.get(CURRENCY_COOKIE)?.value);

  return (
    <LocaleProvider initialLocale={locale}>
      <CurrencyProvider initialCurrency={currency}>
        <GuestSessionProvider>
          <HeaderSurfaceProvider>
            <AuthModalProvider>{children}</AuthModalProvider>
          </HeaderSurfaceProvider>
        </GuestSessionProvider>
      </CurrencyProvider>
    </LocaleProvider>
  );
}
