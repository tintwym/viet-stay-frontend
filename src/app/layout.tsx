import type { Metadata } from "next";
import { Suspense } from "react";
import { Fraunces, Manrope, Noto_Sans_Myanmar } from "next/font/google";
import { LocaleProvider } from "@/components/locale-provider";
import { MobileTabBar } from "@/components/mobile-tab-bar";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import "./globals.css";

const display = Fraunces({
  variable: "--font-display",
  subsets: ["latin"],
  axes: ["SOFT", "WONK", "opsz"],
});

const body = Manrope({
  variable: "--font-body",
  subsets: ["latin", "latin-ext"],
});

const myanmar = Noto_Sans_Myanmar({
  variable: "--font-myanmar",
  subsets: ["myanmar"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: {
    default: "An Việt — Vietnam tours & homestays",
    template: "%s · An Việt",
  },
  description:
    "Clear Vietnam itineraries and handpicked Da Nang stays. Bilingual EN / မြန်မာ.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${body.variable} ${myanmar.variable} h-full`}
      suppressHydrationWarning
    >
      <body
        className="flex min-h-full flex-col font-[family-name:var(--font-body),family-name:var(--font-myanmar),sans-serif]"
      >
        <LocaleProvider>
          <Suspense fallback={null}>
            <SiteHeader />
          </Suspense>
          <main className="flex-1">{children}</main>
          <Suspense fallback={null}>
            <SiteFooter />
          </Suspense>
          <Suspense fallback={null}>
            <MobileTabBar />
          </Suspense>
        </LocaleProvider>
      </body>
    </html>
  );
}
