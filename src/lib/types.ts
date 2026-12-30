export type LocalizedString = {
  en: string;
  my: string;
  vi?: string;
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
  baseCity?: string | null;
  seasonNote?: LocalizedString | null;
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
  /** Guest category: local-feel stay vs hotel-style. */
  stayType?: "homestay" | "hotel" | string | null;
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
  gettingHere?: LocalizedString | null;
  grabTip?: LocalizedString | null;
};

export type AppAlert = {
  id: string;
  kind: "holiday" | "travel" | "ops" | string;
  title: LocalizedString;
  body: LocalizedString;
  startDate: string;
  endDate: string;
  severity: "info" | "warn" | string;
  enabled?: boolean | null;
};

export type PackageItem = {
  kind: "tour" | "homestay" | string;
  slug: string;
};

export type TravelPackage = {
  slug: string;
  title: LocalizedString;
  region: LocalizedString;
  summary: LocalizedString;
  pullQuote: LocalizedString;
  nightsHint: number;
  daysHint: number;
  priceFromUsd: number;
  image: string;
  imageAlt: LocalizedString;
  items: PackageItem[];
  highlights: LocalizedString[];
  inquiryOpen?: boolean | null;
  opsNote?: LocalizedString | null;
};

export type TourDeparturePublic = {
  id: string;
  departureDate: string;
  capacity: number;
  seatsBooked: number;
  seatsLeft: number;
  notes: string | null;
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
  stayType?: "homestay" | "hotel" | string;
};

export type CatalogSearchStayFilters = {
  guests?: number | null;
  neighborhood?: string | null;
  tag?: string | null;
  stayType?: string | null;
  q?: string | null;
  checkIn?: string | null;
  checkOut?: string | null;
};

export type CatalogSearchTourFilters = {
  baseHub?: string | null;
  region?: string | null;
  format?: string | null;
  q?: string | null;
};

export type CatalogSearchResponse = {
  source: "gemini" | "fallback" | string;
  kind: "stays" | "tours" | string;
  understood: LocalizedString;
  stays: CatalogSearchStayFilters | null;
  tours: CatalogSearchTourFilters | null;
};

export type DateRange = { start: string; end: string };

export type Availability = { slug: string; booked: DateRange[] };

export type Review = {
  name: string;
  country: string;
  date: string;
  rating: number;
  text: LocalizedString;
  /** `"sample"` for demo seed reviews from CatalogData; absent on legacy rows. */
  source?: "sample" | string;
};

export type BookingTarget = {
  value: string;
  kind: "tour" | "homestay" | "package";
  label: LocalizedString;
};

export type BookingPayload = {
  name: string;
  email: string;
  phone?: string;
  interest: "tour" | "homestay" | "both" | "package";
  selection?: string;
  checkIn: string;
  checkOut: string;
  guests: number;
  message?: string;
  website?: string;
  redemptionId?: string;
  promoCode?: string;
  flexibleDates?: boolean;
  contactMethod?: ContactMethod;
};

export type ContactMethod = "email" | "whatsapp" | "zalo" | "phone";

export type GuestTraveler = {
  id: string;
  userId: string;
  name: string;
  email: string;
  phone: string | null;
  createdAt: string;
};

export type GuestPromoClaim = {
  id: string;
  userId: string;
  promoId: string;
  code: string;
  discountUsd: number;
  percent?: number;
  claimedAt: string;
};

export type PriceAlert = {
  id: string;
  userId: string;
  kind: "homestay" | "tour" | "package" | string;
  slug: string;
  email: string;
  createdAt: string;
  active: boolean;
};

export type PublicSavedShare = {
  ownerFirstName: string;
  items: { kind: string; slug: string }[];
  createdAt: string;
};

export type GuestProfile = {
  id: string;
  name: string;
  email: string;
  phone?: string | null;
  emailVerified: boolean;
  pointsBalance: number;
  createdAt: string;
  loyaltyTier?: string | null;
  pointsToNextTier?: number | null;
  lifetimePoints?: number | null;
};

export type LoyaltyStatus = {
  tier: string;
  lifetimePoints: number;
  pointsToNextTier: number;
  memberDiscountPercent: number;
  nextTier: string | null;
  nextTierAt: number | null;
};

export type PaymentCredit = {
  id: string;
  userId: string;
  bookingId: string | null;
  amountUsd: number;
  kind: string;
  status: string;
  note: string | null;
  stripeRefundId?: string | null;
  createdAt: string;
  updatedAt: string;
};

export type BillingMethod = {
  id: string;
  userId: string;
  stripePaymentMethodId: string;
  brand: string | null;
  last4: string | null;
  expMonth: number | null;
  expYear: number | null;
  createdAt: string;
};

export type InquiryMessage = {
  id: string;
  bookingId: string;
  sender: string;
  body: string;
  createdAt: string;
  adminEmail?: string | null;
};

export type Recommendation = {
  kind: string;
  slug: string;
  reason: string;
};

export type GuestPreferences = {
  userId: string;
  dietary: string[];
  accessibility: string[];
  defaultGuests: number | null;
  preferredStayType: string | null;
  preferredNeighborhood: string | null;
  currency: string | null;
  notes: string | null;
  updatedAt: string | null;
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
  hostItineraryNotes: string | null;
  guestShareToken: string | null;
  confirmable?: boolean | null;
  depositRequested?: boolean | null;
  depositStatus?: string | null;
  confirmationNumber?: string | null;
  depositAmountUsd?: number | null;
  refundStatus?: string | null;
  refundAmountUsd?: number | null;
  canSubmitReview?: boolean;
  reviewSubmitted?: boolean;
};

export type TourUpcomingDeparture = {
  tourSlug: string;
  departureId: string;
  departureDate: string;
  seatsLeft: number;
};

export type PublicGuestQuote = {
  guestFirstName: string;
  selectionLabel: string | null;
  selection: string | null;
  interest: string;
  checkIn: string;
  checkOut: string;
  guests: number;
  status: string;
  hostItineraryNotes: string | null;
  guestMessage: string | null;
  confirmationNumber: string | null;
  depositRequested: boolean;
  depositStatus: string;
  confirmable: boolean;
  canPayDeposit: boolean;
  depositAmountUsd: number;
  stripeCheckoutAvailable: boolean;
  depositInstructions: LocalizedString;
};

export type DepositPublicConfig = {
  stripeEnabled: boolean;
  publishableKey: string;
  depositAmountUsd: number;
  depositInstructions: LocalizedString;
};

export type DepositCheckoutResponse = {
  clientSecret: string;
  stripe: boolean;
  amountUsd: number;
};

export type ShareLink = {
  token: string;
  path: string;
};

export type TripPlanRequest = {
  locale: "en" | "my" | "vi";
  budgetUsd?: number;
  checkIn: string;
  checkOut: string;
  guests: number;
  interests: string[];
  notes?: string;
  startRegion?: PlanRegion;
  pace?: PlanPace;
};

export type PlanRegion = "north" | "central" | "south" | "any";
export type PlanPace = "relaxed" | "balanced" | "packed";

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
  userId?: string | null;
  shareToken?: string | null;
  checkIn?: string | null;
  checkOut?: string | null;
  guests?: number | null;
  interests?: string[] | null;
  notes?: string | null;
};
