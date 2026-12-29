import type { Metadata } from "next";
import { metadataLocale, metaText } from "@/lib/page-meta";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await metadataLocale();
  const title = metaText(
    locale,
    "Guest Terms of Service",
    "ဧည့်သည် စည်းကမ်းများ",
    "Điều khoản dành cho khách",
  );
  const description = metaText(
    locale,
    "How An Việt handles booking inquiries, guest accounts, and An Points — a calm guide for planning Vietnam stays and tours.",
    "An Việt က မေးမြန်းစာ၊ ဧည့်အကောင့်နှင့် An Points ကို ကိုင်တွယ်ပုံ — ဗီယက်နမ် တည်းခိုနှင့် ခရီး စီစဉ်ရန် လမ်းညွှန်။",
    "Cách An Việt xử lý yêu cầu, tài khoản khách và An Points — hướng dẫn ngắn để lên kế hoạch chỗ ở và tour Việt Nam.",
  );
  return {
    title,
    description,
    alternates: { canonical: "/terms" },
    openGraph: { title, description, url: "/terms", images: ["/images/ha-long.jpg"] },
  };
}

export default function TermsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
