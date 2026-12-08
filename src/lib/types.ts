export type LocalizedString = {
  en: string;
  my: string;
};

export type DayPart = "morning" | "afternoon" | "evening";

export type ItineraryBlock = {
  part: DayPart;
  title: LocalizedString;
  detail: LocalizedString;
};

export type TourDay = {
  day: number;
  title: LocalizedString;
  blocks: ItineraryBlock[];
};

export type Tour = {
  slug: string;
  title: LocalizedString;
  region: LocalizedString;
  summary: LocalizedString;
  days: number;
  priceFromUsd: number;
  image: string;
  imageAlt: LocalizedString;
  inclusions: LocalizedString[];
  itinerary: TourDay[];
};

export type Homestay = {
  slug: string;
  title: LocalizedString;
  city: LocalizedString;
  neighborhood: LocalizedString;
  summary: LocalizedString;
  nightsHint: number;
  priceFromUsd: number;
  maxGuests: number;
  bedrooms: number;
  beds: number;
  bathrooms: number;
  propertyType: "apartment" | "house" | "room" | string;
  lat: number;
  lng: number;
  image: string;
  imageAlt: LocalizedString;
  photos: string[];
  rating: number;
  reviewCount: number;
  amenities: LocalizedString[];
  tags: string[];
  hostNotes: LocalizedString;
};

export type HomestaySearchParams = {
  guests?: number;
  minPrice?: number;
  maxPrice?: number;
  neighborhood?: string;
  tag?: string;
  q?: string;
  checkIn?: string;
  checkOut?: string;
};

export type DateRange = { start: string; end: string };

export type Availability = { slug: string; booked: DateRange[] };

export type Review = {
  name: string;
  country: string;
  date: string;
  rating: number;
  text: LocalizedString;
};

export type BookingTarget = {
  value: string;
  kind: "tour" | "homestay";
  label: LocalizedString;
};

export type BookingPayload = {
  name: string;
  email: string;
  phone?: string;
  interest: "tour" | "homestay" | "both";
  selection?: string;
  checkIn: string;
  checkOut: string;
  guests: number;
  message?: string;
  website?: string;
  redemptionId?: string;
};

export type GuestProfile = {
  id: string;
  name: string;
  email: string;
  phone?: string | null;
  emailVerified: boolean;
  pointsBalance: number;
  createdAt: string;
};

export type PointLedgerEntry = {
  id: string;
  userId: string;
  delta: number;
  reason: string;
  bookingId: string | null;
  createdAt: string;
};

export type Redemption = {
  id: string;
  userId: string;
  points: number;
  discountUsd: number | null;
  status: "pending" | "approved" | "rejected" | "applied";
  note: string | null;
  bookingId: string | null;
  createdAt: string;
  updatedAt: string;
};

export type GuestBooking = {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  interest: string;
  selection: string | null;
  checkIn: string;
  checkOut: string;
  guests: number;
  message: string | null;
  createdAt: string;
  status: string | null;
  updatedAt: string | null;
  userId: string | null;
  pointsAwarded: number | null;
  redemptionId: string | null;
  discountUsd: number | null;
};

export type TripPlanRequest = {
  locale: "en" | "my";
  budgetUsd?: number;
  checkIn: string;
  checkOut: string;
  guests: number;
  interests: string[];
  notes?: string;
};

export type TripPlanDay = TourDay & {
  suggestedTourSlug?: string;
  suggestedHomestaySlug?: string;
};

export type TripPlan = {
  id: string;
  summary: LocalizedString;
  days: TripPlanDay[];
  estimatedUsd: number;
  disclaimer: LocalizedString;
  source: "gemini" | "sample";
  createdAt: string;
};
