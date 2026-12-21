import { Suspense } from "react";
import { PackageDetailBody } from "@/components/package-detail-page";
import {
  getBookingTargetsCatalog,
  getCatalogPackage,
} from "@/lib/catalog-server";

async function PackageDetailLoader({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [pkg, targets] = await Promise.all([
    getCatalogPackage(slug),
    getBookingTargetsCatalog(),
  ]);
  const initialData =
    pkg != null
      ? {
          pkg,
          labels: Object.fromEntries(
            (targets ?? []).map((target) => [target.value, target.label]),
          ) as Record<string, { en: string; my: string }>,
        }
      : null;

  return <PackageDetailBody initialData={initialData} />;
}

export default function PackageSlugPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense fallback={<div className="min-h-[50vh]" />}>
      <PackageDetailLoader params={params} />
    </Suspense>
  );
}
