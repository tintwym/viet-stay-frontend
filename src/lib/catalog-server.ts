import { cacheLife } from "next/cache";
import type { BookingTarget, Homestay, Tour, TravelPackage } from "@/lib/types";

const API_URL =
  process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, "") ?? "http://localhost:4851";

const CATALOG_TIMEOUT_MS = API_URL.includes("onrender.com") ? 90_000 : 6_500;

async function getJson<T>(path: string, timeoutMs = CATALOG_TIMEOUT_MS): Promise<T | null> {
  const delays = API_URL.includes("onrender.com") ? [0, 900, 1_800] : [0, 900];
  for (let attempt = 0; attempt < delays.length; attempt++) {
    if (delays[attempt] > 0) {
      await new Promise((resolve) => setTimeout(resolve, delays[attempt]));
    }
    try {
      const response = await fetch(`${API_URL}${path}`, {
        signal: AbortSignal.timeout(timeoutMs),
        next: { revalidate: 3600 },
      });
      if (response.ok) return (await response.json()) as T;
    } catch {
      /* retry once for cold Render */
    }
  }
  return null;
}

export type FeaturedCatalog = {
  tours: Tour[];
  homestays: Homestay[];
  packages: TravelPackage[];
};

export async function getFeaturedCatalog(): Promise<FeaturedCatalog | null> {
  const [tours, homestays, packages] = await Promise.all([
    getJson<Tour[]>("/api/tours"),
    getJson<Homestay[]>("/api/homestays"),
    getJson<TravelPackage[]>("/api/packages"),
  ]);
  if (!tours?.length && !homestays?.length && !packages?.length) return null;
  return {
    tours: tours ?? [],
    homestays: homestays ?? [],
    packages: packages ?? [],
  };
}

export async function getHomestaysCatalog(): Promise<Homestay[] | null> {
  return getJson<Homestay[]>("/api/homestays");
}

export async function getToursCatalog(): Promise<Tour[] | null> {
  return getJson<Tour[]>("/api/tours");
}

export async function getPackagesCatalog(): Promise<TravelPackage[] | null> {
  return getJson<TravelPackage[]>("/api/packages");
}

export async function getBookingTargetsCatalog(): Promise<BookingTarget[] | null> {
  return getJson<BookingTarget[]>("/api/booking-targets");
}

/** Cached server-side reads for metadata; the UI still fetches live on the client. */
export async function getCatalogTour(slug: string) {
  "use cache";
  cacheLife("hours");
  return getJson<Tour>(`/api/tours/${encodeURIComponent(slug)}`);
}

export async function getCatalogHomestay(slug: string) {
  "use cache";
  cacheLife("hours");
  return getJson<Homestay>(`/api/homestays/${encodeURIComponent(slug)}`);
}

export async function getCatalogPackage(slug: string) {
  "use cache";
  cacheLife("hours");
  return getJson<TravelPackage>(`/api/packages/${encodeURIComponent(slug)}`);
}

/**
 * Sitemap uses this during `next build`. Avoid `"use cache"` here — a slow or
 * unreachable API otherwise fails the whole Vercel deploy with a prerender timeout.
 */
export async function getCatalogSlugs() {
  const [tours, stays, packages] = await Promise.all([
    getJson<Tour[]>("/api/tours"),
    getJson<Homestay[]>("/api/homestays"),
    getJson<TravelPackage[]>("/api/packages"),
  ]);
  return {
    tours: (tours ?? []).map((tour) => tour.slug),
    homestays: (stays ?? []).map((stay) => stay.slug),
    packages: (packages ?? []).map((pkg) => pkg.slug),
  };
}
