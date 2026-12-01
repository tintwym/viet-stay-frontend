import { Suspense } from "react";
import { DynamicMarker } from "@/components/dynamic-marker";
import { HomestayDetailBody } from "@/components/homestay-detail-page";
import { LoadingBlock } from "@/components/loading-block";

export default function HomestayDetailPage() {
  return (
    <>
      <Suspense
        fallback={
          <div className="pt-28">
            <LoadingBlock />
          </div>
        }
      >
        <HomestayDetailBody />
      </Suspense>
      <DynamicMarker />
    </>
  );
}
