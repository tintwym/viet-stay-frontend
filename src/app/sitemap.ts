import type { MetadataRoute } from "next";
import { getCatalogSlugs } from "@/lib/catalog-server";
import { SITE_URL } from "@/lib/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { tours, homestays, packages } = await getCatalogSlugs();
  const pages = ["", "/tours", "/homestays", "/packages", "/plan", "/booking", "/account", "/terms", "/privacy"].map((path) => ({
    url: `${SITE_URL}${path}`,
    changeFrequency: "weekly" as const,
    priority: path === "" ? 1 : 0.8,
  }));
  return [
    ...pages,
    ...tours.map((slug) => ({
      url: `${SITE_URL}/tours/${slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...homestays.map((slug) => ({
      url: `${SITE_URL}/homestays/${slug}`,
      changeFrequency: "weekly" as const,
      priority: 0.7,
    })),
    ...packages.map((slug) => ({
      url: `${SITE_URL}/packages/${slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
