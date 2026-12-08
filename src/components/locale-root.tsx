import type { ReactNode } from "react";
import { cookies } from "next/headers";
import { AuthModalProvider } from "@/components/auth-modal";
import { HeaderSurfaceProvider } from "@/components/header-surface";
import { LocaleProvider } from "@/components/locale-provider";
import { LOCALE_COOKIE, type Locale } from "@/lib/i18n";

export async function LocaleRoot({ children }: { children: ReactNode }) {
  const cookieStore = await cookies();
  const locale: Locale =
    cookieStore.get(LOCALE_COOKIE)?.value === "my" ? "my" : "en";

  return (
    <LocaleProvider initialLocale={locale}>
      <HeaderSurfaceProvider>
        <AuthModalProvider>{children}</AuthModalProvider>
      </HeaderSurfaceProvider>
    </LocaleProvider>
  );
}
