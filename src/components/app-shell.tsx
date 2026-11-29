import { cookies } from "next/headers";
import { Suspense, type ReactNode } from "react";
import { LocaleProvider } from "@/components/locale-provider";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { LOCALE_COOKIE, type Locale } from "@/lib/i18n";

export async function AppShell({ children }: { children: ReactNode }) {
  const jar = await cookies();
  const initialLocale: Locale =
    jar.get(LOCALE_COOKIE)?.value === "my" ? "my" : "en";

  return (
    <LocaleProvider initialLocale={initialLocale}>
      <Suspense fallback={null}>
        <SiteHeader />
      </Suspense>
      <main className="flex-1">{children}</main>
      <Suspense fallback={null}>
        <SiteFooter />
      </Suspense>
    </LocaleProvider>
  );
}
