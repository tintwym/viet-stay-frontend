function resolveSiteUrl() {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (explicit) return explicit.replace(/\/$/, "");
  // Vercel injects this on every deploy when NEXT_PUBLIC_SITE_URL is unset.
  const vercel = process.env.VERCEL_URL?.trim();
  if (vercel) return `https://${vercel.replace(/^https?:\/\//, "").replace(/\/$/, "")}`;
  return "http://localhost:3847";
}

export const SITE_URL = resolveSiteUrl();

export const SITE_NAME = "An Việt";
