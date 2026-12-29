import type { Metadata } from "next";
import { getCatalogHomestay } from "@/lib/catalog-server";
import { catalogText, metadataLocale, metaText } from "@/lib/page-meta";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const locale = await metadataLocale();
  const { slug } = await params;
  const stay = await getCatalogHomestay(slug);
  if (!stay) {
    return {
      title: metaText(locale, "Stay not found", "တည်းခိုရာ မတွေ့ပါ", "Không tìm thấy chỗ ở"),
      robots: { index: false },
    };
  }
  const name = catalogText(locale, stay.title, stay.title.en);
  const neighborhood = catalogText(locale, stay.neighborhood, stay.neighborhood.en);
  const city = catalogText(locale, stay.city, stay.city.en);
  const summary = catalogText(locale, stay.summary, stay.summary.en);
  const title = `${name} · ${neighborhood}, ${city}`;
  const description = metaText(
    locale,
    `${summary} From $${stay.priceFromUsd}/night · up to ${stay.maxGuests} guests.`,
    `${summary} တစ်ညလျှင် $${stay.priceFromUsd} မှ · အများဆုံး ${stay.maxGuests} ဦး။`,
    `${summary} Từ $${stay.priceFromUsd}/đêm · tối đa ${stay.maxGuests} khách.`,
  );
  return {
    title,
    description,
    alternates: { canonical: `/homestays/${stay.slug}` },
    openGraph: {
      title,
      description,
      url: `/homestays/${stay.slug}`,
      images: [{ url: stay.image, alt: catalogText(locale, stay.imageAlt, stay.imageAlt.en) }],
    },
    twitter: { card: "summary_large_image", title, description, images: [stay.image] },
  };
}

export default function HomestayLayout({ children }: { children: React.ReactNode }) {
  return children;
}
