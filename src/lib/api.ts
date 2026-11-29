import type {
  BookingPayload,
  BookingTarget,
  Homestay,
  Tour,
  TripPlan,
  TripPlanRequest,
} from "@/lib/types";

const API_URL =
  process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, "") ??
  "http://localhost:4851";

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
    throw new Error(body || `Request failed (${response.status})`);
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

export function fetchHomestays() {
  return request<Homestay[]>("/api/homestays");
}

export function fetchHomestay(slug: string) {
  return request<Homestay>(`/api/homestays/${slug}`);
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
  });
}
