import { Suspense } from "react";
import { DynamicMarker } from "@/components/dynamic-marker";
import { TourDetailBody } from "@/components/tour-detail-page";
import { LoadingBlock } from "@/components/loading-block";
import { getCatalogTour } from "@/lib/catalog-server";

async function TourDetailLoader({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const initialTour = await getCatalogTour(slug);
  return <TourDetailBody initialTour={initialTour} />;
}

export default function TourDetailPage({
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
        <TourDetailLoader params={params} />
      </Suspense>
      <DynamicMarker />
    </>
  );
}
