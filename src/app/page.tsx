import { HomePageClient } from "@/components/home-page-client";
import { getFeaturedCatalog } from "@/lib/catalog-server";

export default async function HomePage() {
  const initialCatalog = await getFeaturedCatalog();
  return <HomePageClient initialCatalog={initialCatalog} />;
}