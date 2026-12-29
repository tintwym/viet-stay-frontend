import type { Metadata } from "next";
import { metadataLocale, metaText } from "@/lib/page-meta";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await metadataLocale();
  const title = metaText(locale, "Privacy Policy", "ကိုယ်ရေးမူဝါဒ", "Chính sách quyền riêng tư");
  const description = metaText(
    locale,
    "What An Việt collects when you inquire or sign in, how we use cookies and session data, and how to reach us with privacy questions.",
    "မေးမြန်း သို့မဟုတ် ဝင်သုံးသည့်အခါ An Việt စုဆောင်းသည့် အချက်အလက်၊ cookie နှင့် session အသုံးပြုပုံ၊ ကိုယ်ရေးမေးခွန်း ဆက်သွယ်ရန်။",
    "Những gì An Việt thu thập khi bạn gửi yêu cầu hoặc đăng nhập, cách dùng cookie và phiên, và cách liên hệ về quyền riêng tư.",
  );
  return {
    title,
    description,
    alternates: { canonical: "/privacy" },
    openGraph: { title, description, url: "/privacy", images: ["/images/hoi-an.jpg"] },
  };
}

export default function PrivacyLayout({ children }: { children: React.ReactNode }) {
  return children;
}
