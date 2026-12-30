import type { SiteConfig } from "@/lib/api";

const API_URL = process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, "") ?? "http://localhost:4851";

/** Settings managed in the admin panel. Falls back to site defaults when the API is slow. */
export async function getSiteConfig(): Promise<SiteConfig> {
  try {
    const response = await fetch(`${API_URL}/api/site-config`, {
      signal: AbortSignal.timeout(2500),
      next: { revalidate: 30 },
    });
    return response.ok ? ((await response.json()) as SiteConfig) : {};
  } catch {
    return {};
  }
}
