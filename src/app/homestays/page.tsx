import { HomestaysPageClient } from "@/app/homestays/homestays-page-client";
import { getHomestaysCatalog } from "@/lib/catalog-server";

export default async function HomestaysPage() {
  const initialStays = await getHomestaysCatalog();
  return <HomestaysPageClient initialStays={initialStays} />;
}