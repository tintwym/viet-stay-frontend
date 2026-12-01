import type { Metadata } from "next";
import { getCatalogTour } from "@/lib/catalog-server";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const tour = await getCatalogTour(slug);
  if (!tour) {
    return { title: "Tour not found", robots: { index: false } };
  }
  const title = `${tour.title.en} · ${tour.days}-day ${tour.region.en} tour`;
  const description = `${tour.summary.en} From $${tour.priceFromUsd} per person.`;
  return {
    title,
    description,
    alternates: { canonical: `/tours/${tour.slug}` },
    openGraph: {
      title,
      description,
      url: `/tours/${tour.slug}`,
      images: [{ url: tour.image, alt: tour.imageAlt.en }],
    },
    twitter: { card: "summary_large_image", title, description, images: [tour.image] },
  };
}

export default function TourLayout({ children }: { children: React.ReactNode }) {
  return children;
}
