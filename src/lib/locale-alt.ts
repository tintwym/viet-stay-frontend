import type { Locale } from "@/lib/i18n";

export function localeAlt(locale: Locale, en: string, my: string, vi: string) {
  if (locale === "vi") return vi;
  if (locale === "my") return my;
  return en;
}
