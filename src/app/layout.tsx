import type { Metadata } from "next";
import { Suspense } from "react";
import {
  Be_Vietnam_Pro,
  Cormorant_Garamond,
  Noto_Sans_Myanmar,
} from "next/font/google";
import { BrandSplash } from "@/components/brand-splash";
import { LocaleRoot } from "@/components/locale-root";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import { MobileTabBar } from "@/components/mobile-tab-bar";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import "./globals.css";

/** Headlines — calm hospitality serif that sits with jade/mist, not SaaS. */
const display = Cormorant_Garamond({
  variable: "--font-display",
  subsets: ["latin", "latin-ext", "vietnamese"],
  weight: ["500", "600", "700"],
  display: "swap",
});

/** Body / UI — built for Vietnamese diacritics; clean EN too. */
const body = Be_Vietnam_Pro({
  variable: "--font-body",
  subsets: ["latin", "latin-ext", "vietnamese"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

/** Myanmar UI — keep a dedicated Myanmar face; Latin stack falls back above. */
const myanmar = Noto_Sans_Myanmar({
  variable: "--font-myanmar",
  subsets: ["myanmar"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const siteDescription =
  "Clear Vietnam itineraries and handpicked Da Nang stays. EN / VI / မြန်မာ.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "An Việt — Vietnam tours & homestays",
    template: "%s · An Việt",
  },
  description: siteDescription,
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/brand/app-icon.png", type: "image/png", sizes: "512x512" },
    ],
    apple: [{ url: "/apple-icon.png", sizes: "180x180" }],
  },
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    title: "An Việt — Vietnam tours & homestays",
    description: siteDescription,
    url: SITE_URL,
    locale: "en_US",
    alternateLocale: ["vi_VN", "my_MM"],
    images: [
      { url: "/brand/splash.png", alt: "An Việt" },
      { url: "/images/ha-long.jpg", alt: "Limestone islets rising from Ha Long Bay mist" },
    ],
  },
  alternates: {
    canonical: SITE_URL,
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${display.variable} ${body.variable} ${myanmar.variable} h-full`}
      suppressHydrationWarning
    >
      <body
        className="flex min-h-full flex-col font-[family-name:var(--font-body),family-name:var(--font-myanmar),sans-serif]"
      >
        <BrandSplash />
        <Suspense fallback={null}>
          <LocaleRoot>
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
          </LocaleRoot>
        </Suspense>
      </body>
    </html>
  );
}
