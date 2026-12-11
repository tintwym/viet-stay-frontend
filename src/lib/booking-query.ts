import { t, type Locale, type LocalizedString } from "@/lib/i18n";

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
    new: LocalizedString;
    replied: LocalizedString;
    confirmed: LocalizedString;
    closed: LocalizedString;
  },
  locale: Locale,
): string {
  const key = status.toLowerCase().replace(/-/g, "_");
  const map: Record<string, LocalizedString> = {
    new: labels.new,
    replied: labels.replied,
    confirmed: labels.confirmed,
    closed: labels.closed,
  };
  return t(map[key] ?? labels.new, locale);
}

const BOOKING_409_MARKERS = {
  packageClosed: "not open for inquiries",
  tourSeats: "Not enough seats left",
  packageDates: "stay in this package",
} as const;

/** Map backend 409 inquiry errors to localized guest copy. */
export function bookingConflictCopy(
  apiMessage: string,
  labels: {
    datesUnavailable: LocalizedString;
    packageInquiryClosed: LocalizedString;
    bookingTourSeatsConflict: LocalizedString;
    bookingPackageDatesConflict: LocalizedString;
  },
): LocalizedString {
  if (apiMessage.includes(BOOKING_409_MARKERS.packageClosed)) {
    return labels.packageInquiryClosed;
  }
  if (apiMessage.includes(BOOKING_409_MARKERS.tourSeats)) {
    return labels.bookingTourSeatsConflict;
  }
  if (apiMessage.includes(BOOKING_409_MARKERS.packageDates)) {
    return labels.bookingPackageDatesConflict;
  }
  return labels.datesUnavailable;
}