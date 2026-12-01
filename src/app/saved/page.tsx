import type { Metadata } from "next";
import { SavedList } from "@/components/saved-list";

export const metadata: Metadata = {
  title: "Saved",
  description: "Stays and tours you saved on this device.",
  robots: { index: false },
};

export default function SavedPage() {
  return (
    <section className="mx-auto max-w-6xl px-4 pt-24 pb-16 sm:pt-28 md:px-6 md:pb-20 xl:max-w-7xl">
      <SavedList />
    </section>
  );
}
