import { Suspense } from "react";
import { ContentPage } from "@/components/site-config";

async function Body({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <ContentPage id={id} />;
}

export default function ManagedPage({ params }: { params: Promise<{ id: string }> }) {
  return (
    <Suspense fallback={<div className="min-h-[50vh]" />}>
      <Body params={params} />
    </Suspense>
  );
}
