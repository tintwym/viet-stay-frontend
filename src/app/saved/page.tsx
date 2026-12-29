import type { Metadata } from "next";
import { PageContainer } from "@/components/page-container";
import { SavedList } from "@/components/saved-list";
import { metadataLocale, metaText } from "@/lib/page-meta";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await metadataLocale();
  return {
    title: metaText(locale, "Saved", "သိမ်းထား", "Đã lưu"),
    description: metaText(
      locale,
      "Stays and tours you saved on this device.",
      "ဤစက်တွင် သိမ်းထားသော တည်းခိုရာနှင့် ခရီးစဉ်များ။",
      "Chỗ ở và tour bạn đã lưu trên thiết bị này.",
    ),
    robots: { index: false },
  };
}

export default function SavedPage() {
  return (
    <PageContainer as="section" padTop>
      <SavedList />
    </PageContainer>
  );
}
