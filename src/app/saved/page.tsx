import type { Metadata } from "next";
import { PageContainer } from "@/components/page-container";
import { SavedList } from "@/components/saved-list";

export const metadata: Metadata = {
  title: "Saved",
  description: "Stays and tours you saved on this device.",
  robots: { index: false },
};

export default function SavedPage() {
  return (
    <PageContainer as="section" padTop>
      <SavedList />
    </PageContainer>
  );
}
