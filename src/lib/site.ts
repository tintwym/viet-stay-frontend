const CANONICAL_SITE_URL = "https://viet-stay.vercel.app";

/** Retired / wrong project host — never emit this in og:url or sitemap. */
const RETIRED_SITE_HOSTS = new Set([
  "viet-stay-frontend.vercel.app",
  "www.viet-stay-frontend.vercel.app",
]);

function normalizeOrigin(value: string) {
  const trimmed = value.trim().replace(/\/$/, "");
  if (!trimmed) return "";
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  return `https://${trimmed}`;
}

function hostOf(origin: string) {
  try {
    return new URL(origin).host.toLowerCase();
  } catch {
    return "";
  }
}

function resolveSiteUrl() {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  if (explicit?.trim()) {
    const origin = normalizeOrigin(explicit);
    // Vercel env often still points at the old project URL; rewrite to canonical.
    if (RETIRED_SITE_HOSTS.has(hostOf(origin))) return CANONICAL_SITE_URL;
    return origin;
  }

  if (process.env.NODE_ENV === "development" && !process.env.VERCEL) {
    return "http://localhost:3847";
  }

  return CANONICAL_SITE_URL;
}

export const SITE_URL = resolveSiteUrl();

export const SITE_NAME = "An Việt";
