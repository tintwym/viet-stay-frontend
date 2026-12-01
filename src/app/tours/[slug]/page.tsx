import { Suspense } from "react";
import { DynamicMarker } from "@/components/dynamic-marker";
import { TourDetailBody } from "@/components/tour-detail-page";
import { LoadingBlock } from "@/components/loading-block";

export default function TourDetailPage() {
  return (
    <>
      <Suspense
        fallback={
          <div className="pt-28">
            <LoadingBlock />
          </div>
        }
      >
        <TourDetailBody />
      </Suspense>
      <DynamicMarker />
    </>
  );
}
