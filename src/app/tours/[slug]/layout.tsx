import type { Metadata } from "next";
import { getCatalogTour } from "@/lib/catalog-server";
import { catalogText, metadataLocale, metaText } from "@/lib/page-meta";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const locale = await metadataLocale();
  const { slug } = await params;
  const tour = await getCatalogTour(slug);
  if (!tour) {
    return {
      title: metaText(locale, "Tour not found", "ခရီး မတွေ့ပါ", "Không tìm thấy tour"),
      robots: { index: false },
    };
  }
  const name = catalogText(locale, tour.title, tour.title.en);
  const region = catalogText(locale, tour.region, tour.region.en);
  const summary = catalogText(locale, tour.summary, tour.summary.en);
  const title = metaText(
    locale,
    `${name} · ${tour.days}-day ${region} tour`,
    `${name} · ${region} ${tour.days} ရက် ခရီး`,
    `${name} · tour ${region} ${tour.days} ngày`,
  );
  const description = metaText(
    locale,
    `${summary} From $${tour.priceFromUsd} per person.`,
    `${summary} တစ်ဦးလျှင် $${tour.priceFromUsd} မှ။`,
    `${summary} Từ $${tour.priceFromUsd} mỗi khách.`,
  );
  return {
    title,
    description,
    alternates: { canonical: `/tours/${tour.slug}` },
    openGraph: {
      title,
      description,
      url: `/tours/${tour.slug}`,
      images: [{ url: tour.image, alt: catalogText(locale, tour.imageAlt, tour.imageAlt.en) }],
    },
    twitter: { card: "summary_large_image", title, description, images: [tour.image] },
  };
}

export default function TourLayout({ children }: { children: React.ReactNode }) {
  return children;
}
