import { fetchGuestJson } from "@/lib/api-fetch";
import type {
  Availability,
  BillingMethod,
  BookingPayload,
  DepositCheckoutResponse,
  DepositPublicConfig,
  GuestBooking,
  GuestPreferences,
  GuestProfile,
  GuestPromoClaim,
  GuestTraveler,
  InquiryMessage,
  LoyaltyStatus,
  PaymentCredit,
  PointLedgerEntry,
  PriceAlert,
  PublicSavedShare,
  Recommendation,
  Redemption,
  Review,
  BookingTarget,
  AppAlert,
  Homestay,
  CatalogSearchResponse,
  HomestaySearchParams,
  Tour,
  TourDeparturePublic,
  TourUpcomingDeparture,
  TravelPackage,
  PublicGuestQuote,
  ShareLink,
  TripPlan,
  TripPlanRequest,
} from "@/lib/types";

const API_URL =
  process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, "") ??
  "http://localhost:4851";

const GUEST_TOKEN_KEY = "anviet-guest-token";

export type { GuestProfile };

export { ApiError } from "@/lib/api-error";

/** Legacy Bearer from localStorage (pre-cookie). Cleared after cookie session works. */
function guestAuthHeader(): Record<string, string> {
  if (typeof window === "undefined") return {};
  const token = window.localStorage.getItem(GUEST_TOKEN_KEY);
  return token ? { Authorization: `Bearer ${token}` } : {};
}

export function clearLegacyGuestToken() {
  if (typeof window === "undefined") return;
  window.localStorage.removeItem(GUEST_TOKEN_KEY);
}

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  return fetchGuestJson<T>(`${API_URL}${path}`, {
    ...init,
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
      ...guestAuthHeader(),
      ...(init?.headers ?? {}),
    },
    cache: "no-store",
  });
}

export function getApiUrl() {
  return API_URL;
}

export type FaqReply = { answer: string; href: string | null };

export function askFaq(payload: {
  question: string;
  locale: string;
  history?: { role: "user" | "assistant"; text: string }[];
}) {
  return request<FaqReply>("/api/ai/faq", {
    method: "POST",
    body: JSON.stringify(payload),
    signal: AbortSignal.timeout(30_000),
  });
}

export function fetchTours() {
  return request<Tour[]>("/api/tours");
}

export function fetchTour(slug: string) {
  return request<Tour>(`/api/tours/${slug}`);
}

export function fetchTourDepartures(slug: string) {
  return request<TourDeparturePublic[]>(`/api/tours/${encodeURIComponent(slug)}/departures`);
}

export function fetchUpcomingTourDepartures() {
  return request<TourUpcomingDeparture[]>("/api/tours/departures/upcoming");
}

export function submitBookingReview(
  bookingId: string,
  body: {
    rating: number;
    text: { en: string; my: string; vi?: string };
    country?: string;
    slug?: string;
  },
) {
  return request<{ reviewId: string; slug: string; published: boolean }>(
    `/api/me/bookings/${encodeURIComponent(bookingId)}/review`,
    { method: "POST", body: JSON.stringify(body) },
  );
}

export function fetchPackages() {
  return request<TravelPackage[]>("/api/packages");
}

export function fetchPackage(slug: string) {
  return request<TravelPackage>(`/api/packages/${slug}`);
}

export function fetchHomestays(params: HomestaySearchParams = {}) {
  const query = new URLSearchParams();
  if (params.guests != null) query.set("guests", String(params.guests));
  if (params.minPrice != null) query.set("minPrice", String(params.minPrice));
  if (params.maxPrice != null) query.set("maxPrice", String(params.maxPrice));
  if (params.neighborhood) query.set("neighborhood", params.neighborhood);
  if (params.tag) query.set("tag", params.tag);
  if (params.q) query.set("q", params.q);
  if (params.stayType) query.set("stayType", params.stayType);
  if (params.checkIn && params.checkOut) {
    query.set("checkIn", params.checkIn);
    query.set("checkOut", params.checkOut);
  }
  const suffix = query.toString() ? `?${query.toString()}` : "";
  return request<Homestay[]>(`/api/homestays${suffix}`);
}

export function fetchAlerts(params: { from?: string; to?: string } = {}) {
  const query = new URLSearchParams();
  if (params.from) query.set("from", params.from);
  if (params.to) query.set("to", params.to);
  const suffix = query.toString() ? `?${query.toString()}` : "";
  return request<AppAlert[]>(`/api/alerts${suffix}`);
}

export function fetchHomestay(slug: string) {
  return request<Homestay>(`/api/homestays/${slug}`);
}

export function fetchHomestayAvailability(slug: string) {
  return request<Availability>(`/api/homestays/${slug}/availability`);
}

export function fetchHomestayReviews(slug: string) {
  return request<Review[]>(`/api/homestays/${slug}/reviews`);
}

export function fetchBookingTargets() {
  return request<BookingTarget[]>("/api/booking-targets");
}

export function submitBooking(payload: BookingPayload) {
  return request<{ ok: true; inquiry: { id: string; createdAt: string } }>(
    "/api/bookings",
    {
      method: "POST",
      body: JSON.stringify(payload),
    },
  );
}

export function requestTripPlan(payload: TripPlanRequest) {
  return request<TripPlan>("/api/ai/trip-plan", {
    method: "POST",
    body: JSON.stringify(payload),
    // Backend may retry a slow Gemini call; keep the UI waiting longer than that.
    signal: AbortSignal.timeout(90_000),
  });
}

export function interpretCatalogSearch(query: string, kind: "stays" | "tours") {
  return request<CatalogSearchResponse>("/api/ai/catalog-search", {
    method: "POST",
    body: JSON.stringify({ query, kind }),
    // Backend may retry Gemini (~14s + 0.5s + 14s); stay above that.
    signal: AbortSignal.timeout(35_000),
  });
}

export function guestRegister(payload: {
  name: string;
  email: string;
  password: string;
  phone?: string;
}) {
  return request<{ ok: true; token: string; user: GuestProfile }>(
    "/api/auth/register",
    { method: "POST", body: JSON.stringify(payload) },
  );
}

export function guestLogin(payload: { email: string; password: string }) {
  return request<{ ok: true; token: string; user: GuestProfile }>(
    "/api/auth/login",
    { method: "POST", body: JSON.stringify(payload) },
  );
}

export function guestForgotPassword(payload: { email: string }) {
  return request<{ ok: true }>("/api/auth/forgot-password", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export function guestResetPassword(payload: { token: string; password: string }) {
  return request<{ ok: true }>("/api/auth/reset-password", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export function guestLogout() {
  return request<{ ok: true }>("/api/auth/logout", { method: "POST", body: "{}" });
}

export function fetchMe() {
  return request<GuestProfile>("/api/auth/me");
}

export function fetchMyBookings() {
  return request<GuestBooking[]>("/api/me/bookings");
}

export function fetchMyLedger() {
  return request<PointLedgerEntry[]>("/api/me/ledger");
}

export function fetchMyRedemptions() {
  return request<Redemption[]>("/api/me/redemptions");
}

export function requestRedeem(points: number, note?: string) {
  return request<Redemption>("/api/me/redeem", {
    method: "POST",
    body: JSON.stringify({ points, note }),
  });
}

export function fetchSavedRemote() {
  return request<{ kind: string; slug: string }[]>("/api/me/saved");
}

export function putSavedRemote(items: { kind: string; slug: string }[]) {
  return request<{ kind: string; slug: string }[]>("/api/me/saved", {
    method: "PUT",
    body: JSON.stringify({ items }),
  });
}

export function fetchMyTripPlans() {
  return request<TripPlan[]>("/api/me/trip-plans");
}

export function shareMyTripPlan(id: string) {
  return request<ShareLink>(`/api/me/trip-plans/${encodeURIComponent(id)}/share`, {
    method: "POST",
    body: "{}",
  });
}

export function fetchPublicTripPlan(token: string) {
  return request<TripPlan>(`/api/share/plan/${encodeURIComponent(token)}`);
}

export function fetchPublicGuestQuote(token: string) {
  return request<PublicGuestQuote>(`/api/share/quote/${encodeURIComponent(token)}`);
}

export type MmqrGuestView = {
  available: boolean;
  status: "none" | "awaiting" | "review" | "rejected" | "paid";
  reference: string | null;
  amountMmk: number;
  merchantName: string | null;
  qrImage: string | null;
  walletLabel: string | null;
  walletPhone: string | null;
  transactionId: string | null;
  rejectReason: string | null;
};

export function fetchShareQuoteMmqr(token: string) {
  return request<MmqrGuestView>(`/api/share/quote/${encodeURIComponent(token)}/mmqr`);
}

export function submitShareQuoteMmqrProof(token: string, transactionId: string, image: string) {
  return request<MmqrGuestView>(`/api/share/quote/${encodeURIComponent(token)}/mmqr/proof`, {
    method: "POST",
    body: JSON.stringify({ transactionId, image }),
    signal: AbortSignal.timeout(45_000),
  });
}

export function fetchDepositConfig() {
  return request<DepositPublicConfig>("/api/deposit/config");
}

export type DepositIntentResponse = {
  clientSecret: string;
  customerSessionClientSecret: string | null;
  amountUsd: number;
};

export function startShareQuoteDepositIntent(token: string) {
  return request<DepositIntentResponse>(
    `/api/share/quote/${encodeURIComponent(token)}/deposit-intent`,
    { method: "POST", body: "{}", signal: AbortSignal.timeout(45_000) },
  );
}

export function syncShareQuoteDeposit(token: string) {
  return request<PublicGuestQuote>(
    `/api/share/quote/${encodeURIComponent(token)}/deposit-sync`,
    { method: "POST", body: "{}", signal: AbortSignal.timeout(30_000) },
  );
}

export function createMyBookingDepositLink(id: string) {
  return request<ShareLink>(`/api/me/bookings/${encodeURIComponent(id)}/deposit-link`, {
    method: "POST",
    body: "{}",
  });
}

export function startShareQuoteDepositCheckout(token: string) {
  return request<DepositCheckoutResponse>(
    `/api/share/quote/${encodeURIComponent(token)}/deposit-checkout`,
    { method: "POST", body: "{}", signal: AbortSignal.timeout(45_000) },
  );
}

export function fetchShareQuoteDepositStatus(token: string) {
  return request<{ status: "open" | "complete" | "expired" }>(
    `/api/share/quote/${encodeURIComponent(token)}/deposit-status`,
    { signal: AbortSignal.timeout(30_000) },
  );
}

export function startMyBookingDepositCheckout(id: string) {
  return request<DepositCheckoutResponse>(
    `/api/me/bookings/${encodeURIComponent(id)}/deposit-checkout`,
    { method: "POST", body: "{}" },
  );
}

export function shareMyBooking(id: string) {
  return request<ShareLink>(`/api/me/bookings/${encodeURIComponent(id)}/share`, {
    method: "POST",
    body: "{}",
  });
}

export function cancelMyBooking(id: string) {
  return request<GuestBooking>(`/api/me/bookings/${encodeURIComponent(id)}/cancel`, {
    method: "POST",
    body: "{}",
  });
}

export function fetchMyTravelers() {
  return request<GuestTraveler[]>("/api/me/travelers");
}

export function createTraveler(payload: { name: string; email: string; phone?: string }) {
  return request<GuestTraveler>("/api/me/travelers", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export function updateTraveler(
  id: string,
  payload: { name: string; email: string; phone?: string },
) {
  return request<GuestTraveler>(`/api/me/travelers/${encodeURIComponent(id)}`, {
    method: "PATCH",
    body: JSON.stringify(payload),
  });
}

export function deleteTraveler(id: string) {
  return request<{ ok: true }>(`/api/me/travelers/${encodeURIComponent(id)}`, {
    method: "DELETE",
  });
}

export function fetchMyPromos() {
  return request<GuestPromoClaim[]>("/api/me/promos");
}

export function claimPromo(code: string) {
  return request<GuestPromoClaim>("/api/me/promos", {
    method: "POST",
    body: JSON.stringify({ code }),
  });
}

export function shareMySaved() {
  return request<ShareLink>("/api/me/saved/share", {
    method: "POST",
    body: "{}",
  });
}

export function fetchPublicSavedShare(token: string) {
  return request<PublicSavedShare>(`/api/share/saved/${encodeURIComponent(token)}`);
}

export function fetchMyPriceAlerts() {
  return request<PriceAlert[]>("/api/me/price-alerts");
}

export function createPriceAlert(payload: {
  kind: string;
  slug: string;
  email?: string;
}) {
  return request<PriceAlert>("/api/me/price-alerts", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export function deletePriceAlert(id: string) {
  return request<{ ok: true }>(`/api/me/price-alerts/${encodeURIComponent(id)}`, {
    method: "DELETE",
  });
}

export function fetchMyLoyalty() {
  return request<LoyaltyStatus>("/api/me/loyalty");
}

export function fetchMyCredits() {
  return request<PaymentCredit[]>("/api/me/credits");
}

export function fetchBillingMethods() {
  return request<BillingMethod[]>("/api/me/billing/methods");
}

export function createBillingSetupIntent() {
  return request<{ clientSecret: string; customerId: string }>("/api/me/billing/setup-intent", {
    method: "POST",
    body: "{}",
  });
}

export function confirmBillingMethod(paymentMethodId: string) {
  return request<BillingMethod>("/api/me/billing/methods/confirm", {
    method: "POST",
    body: JSON.stringify({ paymentMethodId }),
  });
}

export function deleteBillingMethod(id: string) {
  return request<{ ok: true }>(`/api/me/billing/methods/${encodeURIComponent(id)}`, {
    method: "DELETE",
  });
}

export function fetchBookingMessages(bookingId: string) {
  return request<InquiryMessage[]>(
    `/api/me/bookings/${encodeURIComponent(bookingId)}/messages`,
  );
}

export function postBookingMessage(bookingId: string, body: string) {
  return request<InquiryMessage>(
    `/api/me/bookings/${encodeURIComponent(bookingId)}/messages`,
    { method: "POST", body: JSON.stringify({ body }) },
  );
}

export function trackBrowse(kind: string, slug: string) {
  return request<{ ok: true }>("/api/me/browse", {
    method: "POST",
    body: JSON.stringify({ kind, slug }),
  }).catch(() => ({ ok: true as const }));
}

export function fetchRecommendations() {
  return request<{ items: Recommendation[] }>("/api/me/recommendations");
}

export function fetchMyPreferences() {
  return request<GuestPreferences>("/api/me/preferences");
}

export function putMyPreferences(payload: {
  dietary?: string[];
  accessibility?: string[];
  defaultGuests?: number | null;
  preferredStayType?: string | null;
  preferredNeighborhood?: string | null;
  currency?: string | null;
  notes?: string | null;
}) {
  return request<GuestPreferences>("/api/me/preferences", {
    method: "PUT",
    body: JSON.stringify(payload),
  });
}

export function memberPrice(priceFromUsd: number, discountPercent: number) {
  if (!discountPercent || discountPercent <= 0) return priceFromUsd;
  return Math.max(1, Math.round(priceFromUsd * (1 - discountPercent / 100)));
}

export function requestEmailVerification() {
  return request<{ ok: true }>("/api/auth/verify-email/request", {
    method: "POST",
    body: "{}",
  });
}

export function confirmEmailVerification(token: string) {
  return request<{ ok: true; emailVerified: boolean }>("/api/auth/verify-email/confirm", {
    method: "POST",
    body: JSON.stringify({ token }),
  });
}

export type SiteConfig = {
  siteName?: string;
  siteDescription?: string;
  logo?: string;
  contactEmail?: string;
  contactPhone?: string;
  contactAddress?: string;
  maintenanceMode?: boolean;
  maintenanceMessage?: string;
  languages?: string[];
  currencies?: string[];
  vndPerUsd?: number | string;
  mmkPerUsd?: number | string;
  termsText?: string;
  privacyText?: string;
  cancellationText?: string;
  content?: { id: string; kind: string; title: string; summary?: string; body?: string; image?: string; link?: string; linkLabel?: string }[];
  promotions?: { code: string; name?: string; description?: string; type?: string; percent?: number; image?: string; discountUsd: number }[];
};

export type ListingExtras = {
  checkInTime?: string;
  checkOutTime?: string;
  smokingAllowed?: boolean;
  petsAllowed?: boolean;
  houseRules?: string;
  category?: string;
  highlights?: string[];
  inclusions?: string[];
  exclusions?: string[];
  meetingPoint?: string;
  cancellationPolicy?: string;
  minParticipants?: number | string;
  maxParticipants?: number | string;
  childPrice?: number | string;
  groupPrice?: number | string;
  groupSize?: number | string;
  images?: string[];
  videos?: string[];
  itinerary?: { title?: string; detail?: string }[];
  reviews?: { customerName: string; rating: number; comment: string; date?: string; response?: string }[];
};

export type InboxMessage = { id: string; subject: string; body: string; createdAt: string };

export function fetchListingExtras(kind: string, slug: string) {
  return request<ListingExtras>(`/api/listing/${kind}/${encodeURIComponent(slug)}`);
}

export function fetchInbox() {
  return request<InboxMessage[]>("/api/me/inbox");
}
