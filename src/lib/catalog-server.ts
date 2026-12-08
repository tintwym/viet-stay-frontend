import { cacheLife } from "next/cache";
import type { Homestay, Tour, TravelPackage } from "@/lib/types";

const API_URL =
  process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, "") ?? "http://localhost:4851";

async function getJson<T>(path: string): Promise<T | null> {
  try {
    // Keep prerender/build short: Vercel cannot wait on a cold Render wake
    // (and localhost has nothing listening during CI).
    const response = await fetch(`${API_URL}${path}`, {
      signal: AbortSignal.timeout(4000),
      next: { revalidate: 3600 },
    });
    return response.ok ? ((await response.json()) as T) : null;
  } catch {
    return null;
  }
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
