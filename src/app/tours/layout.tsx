import type { Metadata } from "next";
import { metadataLocale, metaText } from "@/lib/page-meta";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await metadataLocale();
  const title = metaText(locale, "Vietnam Tours", "ဗီယက်နမ် ခရီးစဉ်များ", "Tour Việt Nam");
  const description = metaText(
    locale,
    "Guided routes across Vietnam — Ha Long & Sapa, Hoi An & Hue, the Mekong Delta — with clear day-by-day plans.",
    "ဗီယက်နမ်တစ်ဝှမ်း လမ်းညွှန်ခရီး — ဟာလောင်နှင့် ဆာပါ၊ ဟွိုင်အန်နှင့် ဟွေး၊ မဲခေါင် — နေ့စဉ် အစီအစဉ် ရှင်းရှင်း။",
    "Hành trình có hướng dẫn khắp Việt Nam — Hạ Long & Sa Pa, Hội An & Huế, Đồng bằng sông Cửu Long — lịch trình từng ngày rõ ràng.",
  );
  return {
    title,
    description,
    alternates: { canonical: "/tours" },
    openGraph: { title, description, url: "/tours", images: ["/images/sapa.jpg"] },
  };
}

export default function ToursLayout({ children }: { children: React.ReactNode }) {
  return children;
}
