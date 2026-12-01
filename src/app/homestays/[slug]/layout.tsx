import type { Metadata } from "next";
import { getCatalogHomestay } from "@/lib/catalog-server";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const stay = await getCatalogHomestay(slug);
  if (!stay) {
    return { title: "Stay not found", robots: { index: false } };
  }
  const title = `${stay.title.en} · ${stay.neighborhood.en}, ${stay.city.en}`;
  const description = `${stay.summary.en} From $${stay.priceFromUsd}/night · up to ${stay.maxGuests} guests · ★ ${stay.rating.toFixed(2)}.`;
  return {
    title,
    description,
    alternates: { canonical: `/homestays/${stay.slug}` },
    openGraph: {
      title,
      description,
      url: `/homestays/${stay.slug}`,
      images: [{ url: stay.image, alt: stay.imageAlt.en }],
    },
    twitter: { card: "summary_large_image", title, description, images: [stay.image] },
  };
}

export default function HomestayLayout({ children }: { children: React.ReactNode }) {
  return children;
}
