import { PackagesPageClient } from "@/app/packages/packages-page-client";
import { getPackagesCatalog } from "@/lib/catalog-server";

export default async function PackagesPage() {
  const initialPackages = await getPackagesCatalog();
  return <PackagesPageClient initialPackages={initialPackages} />;
}
