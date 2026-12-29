import type { Metadata } from "next";
import { Suspense } from "react";
import {
  Be_Vietnam_Pro,
  Cormorant_Garamond,
  Noto_Sans_Myanmar,
} from "next/font/google";
import { BrandSplash } from "@/components/brand-splash";
import { LocaleRoot } from "@/components/locale-root";
import { metadataLocale, metaText } from "@/lib/page-meta";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import { FaqChat } from "@/components/faq-chat";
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

export async function generateMetadata(): Promise<Metadata> {
  const locale = await metadataLocale();
  const title = metaText(
    locale,
    "An Việt — Vietnam tours & homestays",
    "An Việt — ဗီယက်နမ် ခရီးစဉ်နှင့် တည်းခိုရာ",
    "An Việt — tour Việt Nam và chỗ ở",
  );
  const description = metaText(
    locale,
    "Clear Vietnam itineraries and handpicked Da Nang stays. EN / VI / မြန်မာ.",
    "ဗီယက်နမ် ခရီးစဉ် ရှင်းရှင်းနှင့် ဒါနန်း တည်းခိုရာ ရွေးချယ်ထားသည်။",
    "Lịch trình Việt Nam rõ ràng và chỗ ở Đà Nẵng được chọn lọc.",
  );
  const imageAlt = metaText(
    locale,
    "Limestone islets rising from Ha Long Bay mist",
    "ဟာလောင်ပင်လယ်ကွေ့ မြူထဲက ကျောက်တောင်ကျွန်းများ",
    "Đảo đá vôi nhô lên từ sương vịnh Hạ Long",
  );
  return {
    metadataBase: new URL(SITE_URL),
    title: {
      default: title,
      template: "%s · An Việt",
    },
    description,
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
      title,
      description,
      url: SITE_URL,
      locale: locale === "vi" ? "vi_VN" : locale === "my" ? "my_MM" : "en_US",
      alternateLocale: ["en_US", "vi_VN", "my_MM"].filter(
        (item) => item !== (locale === "vi" ? "vi_VN" : locale === "my" ? "my_MM" : "en_US"),
      ),
      images: [
        { url: "/brand/splash.png", alt: "An Việt" },
        { url: "/images/ha-long.jpg", alt: imageAlt },
      ],
    },
    alternates: {
      canonical: SITE_URL,
    },
    twitter: { card: "summary_large_image" },
  };
}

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
        <Suspense fallback={null}>
          <LocaleRoot>
            <BrandSplash />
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
            <Suspense fallback={null}>
              <FaqChat />
            </Suspense>
          </LocaleRoot>
        </Suspense>
      </body>
    </html>
  );
}
