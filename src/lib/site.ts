function normalizeOrigin(value: string) {
  const trimmed = value.trim().replace(/\/$/, "");
  if (!trimmed) return "";
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  return `https://${trimmed}`;
}

function resolveSiteUrl() {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  if (explicit?.trim()) return normalizeOrigin(explicit);

  // Prefer the stable production host over the per-deploy preview URL.
  const production = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (production?.trim()) return normalizeOrigin(production);

  const vercel = process.env.VERCEL_URL;
  if (vercel?.trim()) return normalizeOrigin(vercel);

  return "http://localhost:3847";
}

export const SITE_URL = resolveSiteUrl();

export const SITE_NAME = "An Việt";
