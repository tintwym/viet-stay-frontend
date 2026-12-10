/** Build `/booking` search params from a share quote or deep link preset. */
export function bookingHrefFromQuote(input: {
  selection?: string | null;
  interest?: string | null;
  checkIn?: string | null;
  checkOut?: string | null;
  guests?: number | null;
}): string {
  const params = new URLSearchParams();
  if (input.selection?.trim()) {
    params.set("for", input.selection.trim());
  }
  if (input.checkIn?.trim()) params.set("checkIn", input.checkIn.trim());
  if (input.checkOut?.trim()) params.set("checkOut", input.checkOut.trim());
  if (input.guests != null && input.guests > 0) {
    params.set("guests", String(input.guests));
  }
  const qs = params.toString();
  return qs ? `/booking?${qs}` : "/booking";
}

export function bookingStatusLabel(
  status: string,
  labels: {
    new: { en: string; my: string };
    replied: { en: string; my: string };
    confirmed: { en: string; my: string };
    closed: { en: string; my: string };
  },
  locale: "en" | "my" | "vi",
): string {
  const key = status.toLowerCase().replace(/-/g, "_");
  const map: Record<string, { en: string; my: string }> = {
    new: labels.new,
    replied: labels.replied,
    confirmed: labels.confirmed,
    closed: labels.closed,
  };
  const row = map[key] ?? labels.new;
  if (locale === "vi") return row.en;
  return row[locale];
}