function normalizeOrigin(value: string) {
  const trimmed = value.trim().replace(/\/$/, "");
  if (!trimmed) return "";
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  return `https://${trimmed}`;
}

function resolveSiteUrl() {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  if (explicit?.trim()) return normalizeOrigin(explicit);

  if (process.env.NODE_ENV === "development" && !process.env.VERCEL) {
    return "http://localhost:3847";
  }

  // Canonical guest site — avoids per-project preview hosts (e.g. *-frontend.vercel.app).
  return "https://viet-stay.vercel.app";
}

export const SITE_URL = resolveSiteUrl();

export const SITE_NAME = "An Việt";
