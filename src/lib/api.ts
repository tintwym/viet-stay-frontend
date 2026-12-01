import type {
  Availability,
  BookingPayload,
  Review,
  BookingTarget,
  Homestay,
  HomestaySearchParams,
  Tour,
  TripPlan,
  TripPlanRequest,
} from "@/lib/types";

const API_URL =
  process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, "") ??
  "http://localhost:4851";

export class ApiError extends Error {
  constructor(
    message: string,
    readonly status: number,
  ) {
    super(message);
    this.name = "ApiError";
  }
}

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(`${API_URL}${path}`, {
    ...init,
    headers: {
      "Content-Type": "application/json",
      ...(init?.headers ?? {}),
    },
    cache: "no-store",
  });

  if (!response.ok) {
    const body = await response.text();
    let message = body || `Request failed (${response.status})`;
    try {
      const parsed = JSON.parse(body) as { error?: string };
      if (parsed.error) message = parsed.error;
    } catch {
      /* keep raw text */
    }
    throw new ApiError(message, response.status);
  }

  return response.json() as Promise<T>;
}

export function getApiUrl() {
  return API_URL;
}

export function fetchTours() {
  return request<Tour[]>("/api/tours");
}

export function fetchTour(slug: string) {
  return request<Tour>(`/api/tours/${slug}`);
}

export function fetchHomestays(params: HomestaySearchParams = {}) {
  const query = new URLSearchParams();
  if (params.guests != null) query.set("guests", String(params.guests));
  if (params.minPrice != null) query.set("minPrice", String(params.minPrice));
  if (params.maxPrice != null) query.set("maxPrice", String(params.maxPrice));
  if (params.neighborhood) query.set("neighborhood", params.neighborhood);
  if (params.tag) query.set("tag", params.tag);
  if (params.q) query.set("q", params.q);
  if (params.checkIn && params.checkOut) {
    query.set("checkIn", params.checkIn);
    query.set("checkOut", params.checkOut);
  }
  const suffix = query.toString() ? `?${query.toString()}` : "";
  return request<Homestay[]>(`/api/homestays${suffix}`);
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
