import { Suspense } from "react";
import { DynamicMarker } from "@/components/dynamic-marker";
import { HomestayDetailBody } from "@/components/homestay-detail-page";
import { LoadingBlock } from "@/components/loading-block";
import { getCatalogHomestay } from "@/lib/catalog-server";

async function HomestayDetailLoader({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const initialStay = await getCatalogHomestay(slug);
  return <HomestayDetailBody initialStay={initialStay} />;
}

export default function HomestayDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <>
      <Suspense
        fallback={
          <div className="pt-28">
            <LoadingBlock />
          </div>
        }
      >
        <HomestayDetailLoader params={params} />
      </Suspense>
      <DynamicMarker />
    </>
  );
}
