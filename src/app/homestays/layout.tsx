import type { Metadata } from "next";
import { metadataLocale, metaText } from "@/lib/page-meta";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await metadataLocale();
  const title = metaText(locale, "Stays in Da Nang", "ဒါနန်းရှိ တည်းခိုရာများ", "Chỗ ở tại Đà Nẵng");
  const description = metaText(
    locale,
    "Apartments, houses, and rooms across Da Nang — filter by dates, guests, and neighborhood, or browse the map. Free inquiry, no payment.",
    "ဒါနန်းရှိ တိုက်ခန်း၊ အိမ်နှင့် အခန်းများ — ရက်၊ ဧည့်သည်နှင့် ရပ်ကွက်ဖြင့် စစ်ပါ၊ သို့မဟုတ် မြေပုံကြည့်ပါ။ အခမဲ့ မေးမြန်း၊ ငွေမချေရ။",
    "Căn hộ, nhà và phòng khắp Đà Nẵng — lọc theo ngày, số khách và khu vực, hoặc xem bản đồ. Yêu cầu miễn phí, chưa thanh toán.",
  );
  return {
    title,
    description,
    alternates: { canonical: "/homestays" },
    openGraph: {
      title,
      description,
      url: "/homestays",
      images: ["/images/stays/da-nang-hero.jpg"],
    },
  };
}

export default function HomestaysLayout({ children }: { children: React.ReactNode }) {
  return children;
}
