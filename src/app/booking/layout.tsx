import type { Metadata } from "next";
import { metadataLocale, metaText } from "@/lib/page-meta";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await metadataLocale();
  const title = metaText(locale, "Send Inquiry", "မေးမြန်းစာ ပို့မယ်", "Gửi yêu cầu");
  const description = metaText(
    locale,
    "Send a free inquiry for a Vietnam tour or a Da Nang stay. No payment online — we confirm availability within one business day.",
    "ဗီယက်နမ် ခရီး သို့မဟုတ် ဒါနန်း တည်းခိုရာအတွက် အခမဲ့ မေးမြန်းပါ။ အွန်လိုင်း ငွေမချေရ — လုပ်ငန်းရက် တစ်ရက်အတွင်း ရနိုင်မှု အတည်ပြုပါမယ်။",
    "Gửi yêu cầu miễn phí cho tour Việt Nam hoặc chỗ ở Đà Nẵng. Không thanh toán trên web — chúng tôi xác nhận lịch trống trong một ngày làm việc.",
  );
  return {
    title,
    description,
    alternates: { canonical: "/booking" },
    openGraph: { title, description, url: "/booking", images: ["/images/stays/da-nang-hero.jpg"] },
  };
}

export default function BookingLayout({ children }: { children: React.ReactNode }) {
  return children;
}
