import { ToursPageClient } from "@/app/tours/tours-page-client";
import { getToursCatalog } from "@/lib/catalog-server";

export default async function ToursPage() {
  const initialTours = await getToursCatalog();
  return <ToursPageClient initialTours={initialTours} />;
}
