import { cookies } from "next/headers";
import { LOCALE_COOKIE, parseLocale, type Locale } from "@/lib/i18n";

export async function metadataLocale(): Promise<Locale> {
  const store = await cookies();
  return parseLocale(store.get(LOCALE_COOKIE)?.value);
}

export function metaText(locale: Locale, en: string, my: string, vi: string) {
  if (locale === "vi") return vi;
  if (locale === "my") return my;
  return en;
}

export function catalogText(
  locale: Locale,
  value: { en: string; my: string; vi?: string } | null | undefined,
  fallback: string,
) {
  if (!value) return fallback;
  if (locale === "vi") return value.vi || value.en || fallback;
  if (locale === "my") return value.my || fallback;
  return value.en || fallback;
}
