import type { Metadata } from "next";
import { metadataLocale, metaText } from "@/lib/page-meta";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await metadataLocale();
  const title = metaText(locale, "Plan with AI", "AI ဖြင့် စီစဉ်ရန်", "Lên kế hoạch với AI");
  const description = metaText(
    locale,
    "Tell us your dates, budget, and interests — get a day-by-day Vietnam plan with matching tours and Da Nang stays.",
    "ရက်၊ ဘတ်ဂျက်နှင့် စိတ်ဝင်စားမှု ပြောပါ — ကိုက်ညီသော ခရီးနှင့် ဒါနန်း တည်းခိုရာပါ နေ့စဉ် အစီအစဉ် ရယူပါ။",
    "Cho chúng tôi biết ngày, ngân sách và sở thích — nhận lịch trình Việt Nam theo ngày, kèm tour và chỗ ở Đà Nẵng phù hợp.",
  );
  return {
    title,
    description,
    alternates: { canonical: "/plan" },
    openGraph: { title, description, url: "/plan", images: ["/images/hoi-an.jpg"] },
  };
}

export default function PlanLayout({ children }: { children: React.ReactNode }) {
  return children;
}
