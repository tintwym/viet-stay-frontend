"use client";

import { Suspense } from "react";
import { PackageDetailBody } from "@/components/package-detail-page";

export default function PackageSlugPage() {
  return (
    <Suspense fallback={<div className="min-h-[50vh]" />}>
      <PackageDetailBody />
    </Suspense>
  );
}