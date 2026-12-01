import { cacheLife } from "next/cache";
import type { Homestay, Tour } from "@/lib/types";

const API_URL =
  process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, "") ?? "http://localhost:4851";

async function getJson<T>(path: string): Promise<T | null> {
  try {
    const response = await fetch(`${API_URL}${path}`);
    return response.ok ? ((await response.json()) as T) : null;
  } catch {
    return null;
  }
}

/** Cached server-side reads for metadata and the sitemap; the UI still fetches live on the client. */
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

export async function getCatalogSlugs() {
  "use cache";
  cacheLife("hours");
  const [tours, stays] = await Promise.all([
    getJson<Tour[]>("/api/tours"),
    getJson<Homestay[]>("/api/homestays"),
  ]);
  return {
    tours: (tours ?? []).map((tour) => tour.slug),
    homestays: (stays ?? []).map((stay) => stay.slug),
  };
}
