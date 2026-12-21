import type { Locale } from "@/lib/i18n";

function pad(value: number) {
  return String(value).padStart(2, "0");
}

/** Local calendar date as `YYYY-MM-DD` (not UTC, so it matches the date picker). */
export function toISODate(date: Date) {
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

export function todayISO() {
  return toISODate(new Date());
}

export function parseISODate(value: string) {
  const [y, m, d] = value.split("-").map(Number);
  if (!y || !m || !d) return null;
  return new Date(y, m - 1, d);
}

export function addDaysISO(value: string, days: number) {
  const date = parseISODate(value);
  if (!date) return value;
  date.setDate(date.getDate() + days);
  return toISODate(date);
}

/** Night ranges [start, end) overlap; a check-out day can be the next guest's check-in. */
export function rangesOverlap(
  a: { start: string; end: string },
  b: { start: string; end: string },
) {
  return a.start < b.end && b.start < a.end;
}

export function nightsBetween(checkIn: string, checkOut: string) {
  const start = parseISODate(checkIn);
  const end = parseISODate(checkOut);
  if (!start || !end) return 0;
  return Math.max(0, Math.round((end.getTime() - start.getTime()) / 86_400_000));
}

export function isISODate(value: string | null | undefined): value is string {
  return !!value && /^\d{4}-\d{2}-\d{2}$/.test(value) && !!parseISODate(value);
}

export function formatShortDate(value: string, locale: Locale) {
  const date = parseISODate(value);
  if (!date) return value;
  // my-MM short dates differ between Node ("ဒီ ၂၀") and Chrome ("20 Dec").
  const intl = locale === "vi" ? "vi-VN" : "en-GB";
  return new Intl.DateTimeFormat(intl, {
    day: "numeric",
    month: "short",
    numberingSystem: "latn",
  }).format(date);
}

export function formatDateRange(checkIn: string, checkOut: string, locale: Locale) {
  return `${formatShortDate(checkIn, locale)} – ${formatShortDate(checkOut, locale)}`;
}
