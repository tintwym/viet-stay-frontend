"use client";

import { useEffect, useMemo, useRef, useState, useTransition } from "react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { CheckCircle2, MessageCircle } from "lucide-react";
import { useAuthModal } from "@/components/auth-modal";
import { DateRangeFields } from "@/components/date-range-fields";
import { useLocale } from "@/components/locale-provider";
import { avPageClass } from "@/components/page-container";
import { Button } from "@/components/ui/button";
import { GuestStepper } from "@/components/ui/guest-stepper";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { StayPriceBreakdown } from "@/components/stay-price-breakdown";
import { useApiData } from "@/hooks/use-api-data";
import {
  ApiError,
  fetchBookingTargets,
  fetchHomestay,
  fetchHomestayAvailability,
  fetchMyRedemptions,
  fetchMyTravelers,
  submitBooking,
} from "@/lib/api";
import { estimateStayPrice } from "@/lib/stay-pricing";
import { useGuestSession } from "@/lib/auth";
import { CONTACT } from "@/lib/contact";
import { whatsappHref } from "@/lib/whatsapp";
import type { Redemption } from "@/lib/types";
import {
  formatDateRange,
  isISODate,
  nightsBetween,
  rangesOverlap,
} from "@/lib/dates";
import { bookingConflictCopy, isBookingRuleError } from "@/lib/booking-query";
import type { BookingTarget, ContactMethod } from "@/lib/types";
import { clearPlanInquiry, readPlanInquiry } from "@/lib/plan-inquiry";
import { cn } from "@/lib/utils";

type FormState = {
  name: string;
  email: string;
  phone: string;
  interest: "tour" | "homestay" | "both" | "package";
  selection: string;
  checkIn: string;
  checkOut: string;
  guests: number;
  message: string;
};

const BOOKING_DRAFT_KEY = "anviet-booking-draft";
const NOTES_MAX = 500;

const CONTACT_METHODS = [
  { value: "email", label: "contactEmail" },
  { value: "whatsapp", label: "contactWhatsapp" },
  { value: "zalo", label: "contactZalo" },
  { value: "phone", label: "contactPhone" },
] as const satisfies readonly { value: ContactMethod; label: string }[];

const PHONE_COUNTRY_CODES = [
  { value: "+84", label: "VN +84" },
  { value: "+95", label: "MM +95" },
  { value: "+66", label: "TH +66" },
  { value: "+855", label: "KH +855" },
  { value: "+856", label: "LA +856" },
  { value: "+65", label: "SG +65" },
  { value: "+60", label: "MY +60" },
  { value: "+62", label: "ID +62" },
  { value: "+81", label: "JP +81" },
  { value: "+82", label: "KR +82" },
  { value: "+86", label: "CN +86" },
  { value: "+91", label: "IN +91" },
  { value: "+61", label: "AU +61" },
  { value: "+44", label: "UK +44" },
  { value: "+1", label: "US/CA +1" },
] as const;

function splitPhone(phone: string) {
  const value = phone.trim();
  const match = [...PHONE_COUNTRY_CODES]
    .sort((a, b) => b.value.length - a.value.length)
    .find((item) => value.startsWith(item.value));
  if (!match) return { code: null, number: value.replace(/^\+\d+\s*/, "") };
  return { code: match.value, number: value.slice(match.value.length).trim() };
}

function normalizeQuery(query: string) {
  return new URLSearchParams(query).toString();
}

/**
 * Next.js keeps visited pages alive, so a new link into /booking must start a
 * fresh form while the form's own URL updates keep the current one.
 */
export function BookingForm() {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const query = normalizeQuery(searchParams.toString());
  const [session, setSession] = useState({ query, own: [] as string[], key: 0 });

  // A hidden, kept-alive page also sees the URL of whichever route is active.
  if (pathname === "/booking" && query !== session.query) {
    const ownIndex = session.own.indexOf(query);
    setSession(
      ownIndex >= 0
        ? { ...session, query, own: session.own.slice(ownIndex + 1) }
        : { query, own: [], key: session.key + 1 },
    );
  }

  function onOwnQuery(next: string) {
    const normalized = normalizeQuery(next);
    setSession((prev) => {
      const latest = prev.own.at(-1) ?? prev.query;
      return latest === normalized ? prev : { ...prev, own: [...prev.own, normalized] };
    });
  }

  return <BookingFormFields key={session.key} onOwnQuery={onOwnQuery} />;
}

function BookingFormFields({ onOwnQuery }: { onOwnQuery: (query: string) => void }) {
  const { locale, copy, tx, txTitle } = useLocale();
  const { user } = useGuestSession();
  const { openAuth } = useAuthModal();
  const router = useRouter();
  const searchParams = useSearchParams();
  const preset = searchParams.get("for") ?? "";
  const [pending, startTransition] = useTransition();
  const [status, setStatus] = useState<
    "idle" | "success" | "error" | "date-error" | "api-error"
  >("idle");
  const [apiError, setApiError] = useState("");
  const [website, setWebsite] = useState("");
  const [targets, setTargets] = useState<BookingTarget[]>([]);
  const [redemptions, setRedemptions] = useState<Redemption[]>([]);
  const [redemptionId, setRedemptionId] = useState("");
  const [promoCode, setPromoCode] = useState("");
  const [travelers, setTravelers] = useState<
    { id: string; name: string; email: string; phone: string | null }[]
  >([]);
  const [phoneCode, setPhoneCode] = useState("+84");
  const [flexibleDates, setFlexibleDates] = useState(false);
  const [contactMethod, setContactMethod] = useState<ContactMethod>("email");
  const needsPhone = contactMethod !== "email";
  const [form, setForm] = useState<FormState>(() => {
    const paramIn = searchParams.get("checkIn");
    const paramOut = searchParams.get("checkOut");
    const paramGuests = Number(searchParams.get("guests"));
    return {
      name: "",
      email: "",
      phone: "",
      interest: searchParams.get("interest") === "both"
        ? "both"
        : preset.startsWith("homestay:")
        ? "homestay"
        : preset.startsWith("tour:")
          ? "tour"
          : preset.startsWith("package:")
            ? "package"
            : "both",
      selection: preset,
      checkIn: isISODate(paramIn) ? paramIn : "",
      checkOut: isISODate(paramOut) ? paramOut : "",
      guests: paramGuests >= 1 ? Math.min(20, Math.floor(paramGuests)) : 2,
      message: "",
    };
  });

  useEffect(() => {
    fetchBookingTargets()
      .then(setTargets)
      .catch(() => setTargets([]));
  }, []);

  const statusRef = useRef(status);
  useEffect(() => {
    statusRef.current = status;
  }, [status]);

  // Coming back to a finished inquiry should offer a fresh form.
  useEffect(
    () => () => {
      if (statusRef.current !== "success") return;
      setStatus("idle");
      setFlexibleDates(false);
      setRedemptionId("");
      setPromoCode("");
      setForm((prev) => ({ ...prev, message: "" }));
    },
    [],
  );

  const [planId] = useState(() => searchParams.get("plan"));
  const planApplied = useRef(false);
  useEffect(() => {
    if (!planId || planApplied.current) return;
    planApplied.current = true;
    const planNotes = readPlanInquiry(planId).slice(0, NOTES_MAX);
    // eslint-disable-next-line react-hooks/set-state-in-effect -- syncs form state with its inputs
    if (planNotes) setForm((prev) => ({ ...prev, message: prev.message || planNotes }));
  }, [planId]);

  useEffect(() => {
    if (!user) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- syncs form state with its inputs
      setRedemptions([]);
      setRedemptionId("");
      setTravelers([]);
      return;
    }
    setForm((prev) => ({
      ...prev,
      name: prev.name || user.name,
      email: prev.email || user.email,
    }));
    fetchMyRedemptions()
      .then((items) =>
        setRedemptions(items.filter((item) => item.status === "approved" || item.status === "pending")),
      )
      .catch(() => setRedemptions([]));
    fetchMyTravelers()
      .then(setTravelers)
      .catch(() => setTravelers([]));
  }, [user]);

  const options = useMemo(() => {
    if (form.interest === "tour") {
      return targets.filter((item) => item.kind === "tour");
    }
    if (form.interest === "homestay") {
      return targets.filter((item) => item.kind === "homestay");
    }
    if (form.interest === "package") {
      return targets.filter((item) => item.kind === "package");
    }
    return targets;
  }, [form.interest, targets]);

  const selectedLabel = targets.find((item) => item.value === form.selection)?.label;
  const isStay = form.interest === "homestay";
  const staySlug = form.selection.startsWith("homestay:")
    ? form.selection.slice("homestay:".length)
    : "";
  const stayDetails = useApiData<import("@/lib/types").Homestay | null>(
    () => (staySlug ? fetchHomestay(staySlug) : Promise.resolve(null)),
    [staySlug],
  );
  const availability = useApiData(
    () =>
      staySlug
        ? fetchHomestayAvailability(staySlug)
        : Promise.resolve({ slug: "", booked: [] }),
    [staySlug],
  );
  const datesTaken =
    availability.status === "success" &&
    nightsBetween(form.checkIn, form.checkOut) > 0 &&
    availability.data.booked.some((range) =>
      rangesOverlap(range, { start: form.checkIn, end: form.checkOut }),
    );

  const nights = nightsBetween(form.checkIn, form.checkOut);
  const stayEstimate =
    isStay &&
    nights > 0 &&
    stayDetails.status === "success" &&
    stayDetails.data
      ? estimateStayPrice(stayDetails.data.priceFromUsd, nights)
      : null;

  function persistTripQuery(merged: FormState) {
    const params = new URLSearchParams(searchParams.toString());
    if (merged.interest === "both" && merged.selection) params.set("interest", "both");
    else params.delete("interest");
    params.delete("plan");
    if (merged.selection) params.set("for", merged.selection);
    else params.delete("for");
    if (merged.checkIn) params.set("checkIn", merged.checkIn);
    else params.delete("checkIn");
    if (merged.checkOut) params.set("checkOut", merged.checkOut);
    else params.delete("checkOut");
    if (merged.guests) params.set("guests", String(merged.guests));
    else params.delete("guests");
    const qs = params.toString();
    // Called from state updaters, so navigate after the current render.
    queueMicrotask(() => {
      onOwnQuery(qs);
      router.replace(qs ? `/booking?${qs}` : "/booking", { scroll: false });
    });
    try {
      sessionStorage.setItem(
        BOOKING_DRAFT_KEY,
        JSON.stringify({
          selection: merged.selection,
          checkIn: merged.checkIn,
          checkOut: merged.checkOut,
          guests: merged.guests,
          interest: merged.interest,
        }),
      );
    } catch {
      /* ignore */
    }
  }

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    setStatus("idle");
    setForm((prev) => {
      const next = { ...prev, [key]: value };
      if (
        key === "selection" ||
        key === "checkIn" ||
        key === "checkOut" ||
        key === "guests" ||
        key === "interest"
      ) {
        persistTripQuery(next);
      }
      return next;
    });
  }

  function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    if (
      !form.name.trim() ||
      !form.email.trim() ||
      !form.checkIn ||
      !form.checkOut ||
      !form.guests ||
      (needsPhone && !form.phone.trim())
    ) {
      setStatus("error");
      return;
    }

    if (nightsBetween(form.checkIn, form.checkOut) <= 0) {
      setStatus("date-error");
      return;
    }

    if (datesTaken) {
      setStatus("api-error");
      setApiError(tx(copy.datesUnavailable));
      return;
    }

    startTransition(async () => {
      try {
        await submitBooking({
          name: form.name.trim(),
          email: form.email.trim(),
          phone: form.phone.trim()
            ? `${phoneCode} ${form.phone.trim()}`.replace(/\s+/g, " ")
            : undefined,
          interest: form.interest,
          selection: form.selection || undefined,
          checkIn: form.checkIn,
          checkOut: form.checkOut,
          guests: form.guests,
          message: form.message.trim() || undefined,
          website: website || undefined,
          redemptionId: redemptionId || undefined,
          promoCode: promoCode.trim() || undefined,
          flexibleDates: flexibleDates || undefined,
          contactMethod,
        });
        clearPlanInquiry();
        setStatus("success");
        window.scrollTo({ top: 0, behavior: "smooth" });
      } catch (error) {
        const code = error instanceof ApiError ? error.status : 0;
        const apiMessage = error instanceof ApiError ? error.message : "";
        setApiError(
          isBookingRuleError(code, apiMessage) ? apiMessage : tx(
            code === 409
              ? bookingConflictCopy(apiMessage, {
                  datesUnavailable: copy.datesUnavailable,
                  packageInquiryClosed: copy.packageInquiryClosed,
                  bookingTourSeatsConflict: copy.bookingTourSeatsConflict,
                  bookingPackageDatesConflict: copy.bookingPackageDatesConflict,
                })
              : code === 429
                ? copy.tooManyRequests
                : copy.formApiError,
          ),
        );
        setStatus("api-error");
        if (code === 409) availability.reload();
      }
    });
  }

  const contactLabel = tx(
    copy[CONTACT_METHODS.find((item) => item.value === contactMethod)!.label],
  );

  if (status === "success") {
    const nights = nightsBetween(form.checkIn, form.checkOut);
    return (
      <div className="space-y-6" role="status">
        <div className="text-center">
          <CheckCircle2
            className="mx-auto size-12 text-[var(--jade)]"
            strokeWidth={1.5}
            aria-hidden
          />
          <h2 className="mt-3 font-[family-name:var(--font-display),family-name:var(--font-myanmar)] text-2xl text-[var(--ink)] md:text-3xl">
            {tx(copy.successTitle)}
          </h2>
          <p className="mt-2 text-sm text-[var(--ink-soft)]">
            {needsPhone ? (
              <>
                {tx(copy.successReplyVia)} {contactLabel}{" "}
                <span className="font-medium text-[var(--ink)]">
                  {phoneCode} {form.phone.trim()}
                </span>
              </>
            ) : (
              <>
                {tx(copy.successReply)}{" "}
                <span className="font-medium break-all text-[var(--ink)]">{form.email}</span>
              </>
            )}
          </p>
        </div>

        <dl className="divide-y divide-[var(--ink-soft)]/10 rounded-2xl border border-[var(--ink-soft)]/12 bg-[var(--mist)]/60 px-4 text-sm">
          <div className="py-3">
            <dt className="text-xs font-semibold tracking-[0.14em] text-[var(--lantern)] uppercase">
              {tx(copy.successSummary)}
            </dt>
          </div>
          {selectedLabel ? (
            <div className="flex justify-between gap-4 py-3">
              <dt className="text-[var(--ink-soft)]">{tx(copy.summaryFor)}</dt>
              <dd className="text-right font-medium text-[var(--ink)]">{tx(selectedLabel)}</dd>
            </div>
          ) : null}
          <div className="flex justify-between gap-4 py-3">
            <dt className="text-[var(--ink-soft)]">{tx(copy.summaryDates)}</dt>
            <dd className="text-right font-medium text-[var(--ink)]">
              {formatDateRange(form.checkIn, form.checkOut, locale)} · {nights}{" "}
              {nights === 1 ? tx(copy.night) : tx(copy.nights)}
              {flexibleDates ? ` · ${tx(copy.summaryFlexible)}` : ""}
            </dd>
          </div>
          <div className="flex justify-between gap-4 py-3">
            <dt className="text-[var(--ink-soft)]">{tx(copy.summaryGuests)}</dt>
            <dd className="text-right font-medium text-[var(--ink)]">
              {form.guests} {tx(form.guests === 1 ? copy.guestOne : copy.guestMany)}
            </dd>
          </div>
        </dl>

        <div>
          <p className="text-sm font-medium text-[var(--ink)]">{tx(copy.successFaster)}</p>
          <div className="mt-3 grid grid-cols-2 gap-3">
            <a
              href={whatsappHref({
                locale,
                interest: form.interest,
                selection: form.selection,
                selectionLabel: selectedLabel ? tx(selectedLabel) : undefined,
                checkIn: form.checkIn,
                checkOut: form.checkOut,
                guests: form.guests,
              })}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-[var(--ink-soft)]/20 text-sm font-medium text-[var(--ink)] transition hover:border-[var(--jade)]/40 hover:bg-[var(--jade)]/5"
            >
              <MessageCircle className="size-4 text-[var(--jade)]" aria-hidden />
              {tx(copy.whatsappCta)}
            </a>
            <a
              href={`https://t.me/${CONTACT.telegram}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-[var(--ink-soft)]/20 text-sm font-medium text-[var(--ink)] transition hover:border-[var(--jade)]/40 hover:bg-[var(--jade)]/5"
            >
              <MessageCircle className="size-4 text-[var(--jade)]" aria-hidden />
              {tx(copy.telegramCta)}
            </a>
          </div>
        </div>

        <div className="flex flex-col gap-3 border-t border-[var(--ink-soft)]/10 pt-5 md:flex-row md:items-center md:justify-between">
          <Link
            href="/homestays"
            className="inline-flex h-11 items-center justify-center rounded-full bg-[var(--jade)] px-6 text-sm font-medium text-white transition hover:bg-[var(--jade-deep)]"
          >
            {tx(copy.successBrowse)}
          </Link>
          <button
            type="button"
            onClick={() => {
              setStatus("idle");
              setFlexibleDates(false);
              setRedemptionId("");
              setPromoCode("");
              const next = { ...form, selection: "", message: "" };
              setForm(next);
              persistTripQuery(next);
            }}
            className="h-11 text-sm font-medium text-[var(--jade-deep)] underline underline-offset-4"
          >
            {tx(copy.successAnother)}
          </button>
        </div>
      </div>
    );
  }

  const fieldClass = "shadow-none";
  const formErrorId = "booking-form-error";
  const nameMissing = status === "error" && !form.name.trim();
  const emailMissing = status === "error" && !form.email.trim();
  const phoneMissing = status === "error" && needsPhone && !form.phone.trim();
  const onlyPhoneMissing =
    phoneMissing && !!form.name.trim() && !!form.email.trim() && !!form.checkIn && !!form.checkOut;

  const sectionClass =
    "space-y-4 rounded-2xl border border-[var(--ink-soft)]/10 bg-[var(--mist)]/40 p-4 sm:space-y-4 sm:p-5";

  return (
    <form
      onSubmit={onSubmit}
      className="space-y-6 pb-[calc(7rem+env(safe-area-inset-bottom))] md:space-y-5 md:pb-0"
      noValidate
    >
      {selectedLabel || stayEstimate ? (
        <div className="rounded-2xl border border-[var(--jade)]/18 bg-[var(--mist)]/70 p-4 sm:p-5">
          <p className="text-xs font-semibold tracking-[0.14em] text-[var(--lantern)] uppercase">
            {tx(copy.bookingSummaryTitle)}
          </p>
          {selectedLabel ? (
            <p className="mt-2 font-medium text-[var(--ink)]">{tx(selectedLabel)}</p>
          ) : null}
          {form.checkIn && form.checkOut && nights > 0 ? (
            <p className="mt-1 text-sm text-[var(--ink-soft)]">
              {formatDateRange(form.checkIn, form.checkOut, locale)} · {nights}{" "}
              {nights === 1 ? tx(copy.night) : tx(copy.nights)} · {form.guests}{" "}
              {tx(form.guests === 1 ? copy.guestOne : copy.guestMany)}
            </p>
          ) : null}
          {stayEstimate ? (
            <div className="mt-4 border-t border-[var(--ink-soft)]/10 pt-4">
              <StayPriceBreakdown estimate={stayEstimate} compact />
            </div>
          ) : null}
        </div>
      ) : null}
      <fieldset className={sectionClass}>
        <legend className="px-1 text-xs font-semibold tracking-[0.14em] text-[var(--lantern)] uppercase">
          {tx(copy.formSectionTrip)}
        </legend>
        <div className="grid gap-4">
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="interest">{tx(copy.formType)}</Label>
            <Select
              items={[
                { value: "tour", label: tx(copy.formTypeTour) },
                { value: "homestay", label: tx(copy.formTypeHomestay) },
                { value: "package", label: tx(copy.formTypePackage) },
                { value: "both", label: tx(copy.formTypeBoth) },
              ]}
              value={form.interest}
              onValueChange={(value) => {
                if (value == null) return;
                setStatus("idle");
                const next = { ...form, interest: value as FormState["interest"], selection: "" };
                setForm(next);
                persistTripQuery(next);
              }}
            >
              <SelectTrigger id="interest" className={cn(fieldClass, "w-full")}>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="tour">{tx(copy.formTypeTour)}</SelectItem>
                <SelectItem value="homestay">{tx(copy.formTypeHomestay)}</SelectItem>
                <SelectItem value="package">{tx(copy.formTypePackage)}</SelectItem>
                <SelectItem value="both">{tx(copy.formTypeBoth)}</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="selection">{tx(copy.formSelection)}</Label>
            <Select
              items={options.map((item) => ({ value: item.value, label: txTitle(item.label) }))}
              value={form.selection || null}
              onValueChange={(value) => update("selection", value ?? "")}
            >
              <SelectTrigger id="selection" className={cn(fieldClass, "w-full")}>
                <SelectValue placeholder={tx(copy.formSelectionPlaceholder)} />
              </SelectTrigger>
              <SelectContent>
                {options.map((item) => (
                  <SelectItem key={item.value} value={item.value}>
                    {txTitle(item.label)}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
        <div className="grid gap-3 md:grid-cols-3 md:gap-4">
          <DateRangeFields
            idPrefix="booking"
            className="md:col-span-2"
            checkIn={form.checkIn}
            checkOut={form.checkOut}
            startLabel={isStay ? copy.formCheckIn : copy.tripStart}
            endLabel={isStay ? copy.formCheckOut : copy.tripEnd}
            onChange={(next) => {
              setStatus("idle");
              setForm((prev) => {
                const merged = { ...prev, ...next };
                persistTripQuery(merged);
                return merged;
              });
            }}
          />
          <div className="flex min-w-0 flex-col gap-1.5">
            <Label htmlFor="guests">{tx(copy.formGuests)}</Label>
            <GuestStepper
              id="guests"
              value={form.guests}
              onChange={(value) => update("guests", value)}
            />
          </div>
        </div>
        <div className="space-y-1">
          <label className="inline-flex cursor-pointer items-center gap-2 text-sm text-[var(--ink)]">
            <input
              type="checkbox"
              checked={flexibleDates}
              onChange={(e) => setFlexibleDates(e.target.checked)}
              className="size-4 accent-[var(--jade)]"
            />
            {tx(copy.formFlexibleDates)}
          </label>
          {flexibleDates ? (
            <p className="pl-6 text-xs text-[var(--ink-soft)]">{tx(copy.formFlexibleDatesHint)}</p>
          ) : null}
        </div>
      </fieldset>
      {datesTaken ? (
        <p role="alert" className="av-alert -mt-2">
          {tx(copy.datesUnavailable)}{" "}
          <Link
            href={`/homestays/${staySlug}#availability`}
            className="font-medium underline underline-offset-4"
          >
            {tx(copy.availabilityTitle)}
          </Link>
        </p>
      ) : null}

      <div className="absolute -left-[9999px] h-px w-px overflow-hidden" aria-hidden>
        <label htmlFor="website">Website</label>
        <input
          id="website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>

      <fieldset className={sectionClass}>
        <legend className="px-1 text-xs font-semibold tracking-[0.14em] text-[var(--lantern)] uppercase">
          {tx(copy.formSectionContact)}
        </legend>
        {travelers.length > 0 ? (
          <div className="mb-3 flex flex-col gap-1.5">
            <Label htmlFor="saved-traveler">{tx(copy.accountTravelersTitle)}</Label>
            <Select
              items={[
                { value: "none", label: "—" },
                ...travelers.map((person) => ({
                  value: person.id,
                  label: `${person.name} · ${person.email}`,
                })),
              ]}
              value="none"
              onValueChange={(value) => {
                if (!value || value === "none") return;
                const person = travelers.find((item) => item.id === value);
                if (!person) return;
                const phone = person.phone ? splitPhone(person.phone) : null;
                if (phone?.code) setPhoneCode(phone.code);
                setForm((prev) => ({
                  ...prev,
                  name: person.name,
                  email: person.email,
                  phone: phone?.number ?? prev.phone,
                }));
              }}
            >
              <SelectTrigger id="saved-traveler" className={fieldClass}>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="none">—</SelectItem>
                {travelers.map((person) => (
                  <SelectItem key={person.id} value={person.id}>
                    {person.name} · {person.email}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        ) : null}
        <div className="grid gap-4 md:grid-cols-2">
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="name">{tx(copy.formName)}</Label>
            <Input
              id="name"
              className={fieldClass}
              placeholder={tx(copy.formNamePlaceholder)}
              value={form.name}
              onChange={(e) => update("name", e.target.value)}
              autoComplete="name"
              aria-invalid={nameMissing || undefined}
              aria-describedby={nameMissing ? formErrorId : undefined}
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="email">{tx(copy.formEmail)}</Label>
            <Input
              id="email"
              type="email"
              inputMode="email"
              className={fieldClass}
              placeholder={tx(copy.formEmailPlaceholder)}
              value={form.email}
              onChange={(e) => update("email", e.target.value)}
              autoComplete="email"
              aria-invalid={emailMissing || undefined}
              aria-describedby={emailMissing ? formErrorId : undefined}
            />
          </div>
          <div className="flex flex-col gap-1.5 md:col-span-2">
            <p id="contact-method-label" className="text-sm leading-snug font-medium text-[var(--ink)]">
              {tx(copy.formContactMethod)}
            </p>
            <div role="group" aria-labelledby="contact-method-label" className="flex flex-wrap gap-2">
              {CONTACT_METHODS.map((item) => {
                const active = contactMethod === item.value;
                return (
                  <button
                    key={item.value}
                    type="button"
                    aria-pressed={active}
                    onClick={() => {
                      setStatus("idle");
                      setContactMethod(item.value);
                    }}
                    className={cn(
                      "h-9 rounded-full border px-4 text-sm font-medium transition-colors",
                      active
                        ? "border-[var(--jade)] bg-[var(--jade)] text-white"
                        : "border-[var(--ink-soft)]/20 bg-white text-[var(--ink-soft)] hover:border-[var(--jade)]/40",
                    )}
                  >
                    {tx(copy[item.label])}
                  </button>
                );
              })}
            </div>
          </div>
          <div className="flex flex-col gap-1.5 md:col-span-2">
            <Label htmlFor="phone">{tx(needsPhone ? copy.formPhoneRequired : copy.formPhone)}</Label>
            <div className="grid grid-cols-[8.5rem_minmax(0,1fr)] gap-2">
              <Select
                items={PHONE_COUNTRY_CODES.map((item) => ({
                  value: item.value,
                  label: item.label,
                }))}
                value={phoneCode}
                onValueChange={(value) => value && setPhoneCode(value)}
              >
                <SelectTrigger
                  id="phone-code"
                  className={fieldClass}
                  aria-label={tx(copy.formPhoneCode)}
                >
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {PHONE_COUNTRY_CODES.map((item) => (
                    <SelectItem key={item.value} value={item.value}>
                      {item.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Input
                id="phone"
                type="tel"
                inputMode="tel"
                className={fieldClass}
                placeholder={tx(copy.formPhonePlaceholder)}
                value={form.phone}
                onChange={(e) => update("phone", e.target.value)}
                autoComplete="tel-national"
                required={needsPhone}
                aria-invalid={phoneMissing || undefined}
                aria-describedby={phoneMissing ? formErrorId : undefined}
              />
            </div>
          </div>
        </div>
      </fieldset>

      <fieldset className={sectionClass}>
        <legend className="px-1 text-xs font-semibold tracking-[0.14em] text-[var(--lantern)] uppercase">
          {tx(copy.formSectionNotes)}
        </legend>
      {user ? (
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="redemption">{tx(copy.bookingUsePoints)}</Label>
          <Select
            items={[
              { value: "none", label: tx(copy.bookingNoRedeem) },
              ...redemptions.map((item) => ({
                value: item.id,
                label: `${item.points} pts · ~$${item.discountUsd ?? "?"} · ${item.status}`,
              })),
            ]}
            value={redemptionId || "none"}
            onValueChange={(value) =>
              setRedemptionId(!value || value === "none" ? "" : value)
            }
          >
            <SelectTrigger id="redemption" className={fieldClass}>
              <SelectValue placeholder={tx(copy.bookingNoRedeem)} />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="none">{tx(copy.bookingNoRedeem)}</SelectItem>
              {redemptions.map((item) => (
                <SelectItem key={item.id} value={item.id}>
                  {item.points} pts · ~${item.discountUsd ?? "?"} · {item.status}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <p className="text-xs text-[var(--ink-soft)]">
            {user.pointsBalance} {tx(copy.accountPoints)} ·{" "}
            <Link href="/account" className="text-[var(--jade-deep)] underline-offset-2 hover:underline">
              {tx(copy.navAccount)}
            </Link>
          </p>
          <div className="mt-3 flex flex-col gap-1.5">
            <Label htmlFor="promo-code">{tx(copy.formPromoCode)}</Label>
            <Input
              id="promo-code"
              value={promoCode}
              onChange={(e) => setPromoCode(e.target.value)}
              className={fieldClass}
              autoComplete="off"
            />
            <p className="text-xs text-[var(--ink-soft)]">{tx(copy.formPromoCodeHint)}</p>
          </div>
        </div>
      ) : (
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2 rounded-xl border border-[var(--jade)]/15 bg-white/70 px-3 py-2.5 text-sm leading-relaxed text-[var(--ink-soft)]">
          <button
            type="button"
            onClick={() => openAuth("login")}
            className="inline-flex h-9 shrink-0 items-center justify-center rounded-full bg-[var(--jade-deep)] px-4 text-sm font-medium text-white shadow-sm transition hover:bg-[var(--jade)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--lagoon)]/40"
          >
            {tx(copy.bookingSignInCta)}
          </button>
          <span>{tx(copy.bookingSignInHint)}</span>
        </div>
      )}

      <div className="flex flex-col gap-1.5">
        <div className="flex items-end justify-between gap-3">
          <Label htmlFor="message">{tx(copy.formMessage)}</Label>
          <span className="text-xs tabular-nums text-[var(--ink-soft)]">
            {form.message.length}/{NOTES_MAX}
          </span>
        </div>
        <Textarea
          id="message"
          rows={3}
          maxLength={NOTES_MAX}
          className="shadow-none"
          placeholder={tx(copy.formMessagePlaceholder)}
          value={form.message}
          onChange={(e) => update("message", e.target.value.slice(0, NOTES_MAX))}
        />
        <p className="text-xs text-[var(--ink-soft)]">{tx(copy.formMessageLimitHint)}</p>
      </div>
      </fieldset>

      {status === "error" ? (
        <p id={formErrorId} className="av-alert" role="alert">
          {tx(onlyPhoneMissing ? copy.formPhoneMissing : copy.formError)}
        </p>
      ) : null}
      {status === "date-error" ? (
        <p className="av-alert" role="alert">
          {tx(copy.formDateError)}
        </p>
      ) : null}
      {status === "api-error" ? (
        <p className="av-alert" role="alert">
          {apiError}
        </p>
      ) : null}

      <div className="hidden flex-col gap-3 md:flex md:flex-row md:items-center md:justify-between">
        <p className="text-xs text-[var(--ink-soft)]">
          {tx(copy.inquiryBadge)} · {tx(copy.inquiryReplyTime)}
        </p>
        <Button
          type="submit"
          variant="marketing"
          size="pill"
          disabled={pending || datesTaken}
          aria-busy={pending}
          className="w-auto"
        >
          {pending ? tx(copy.formSending) : tx(copy.formSubmit)}
        </Button>
      </div>

      {/* Mobile: one sticky primary submit — tab bar is hidden on /booking */}
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-[var(--ink-soft)]/15 bg-white py-3 shadow-[0_-12px_40px_-20px_rgba(18,63,54,0.28)] md:hidden pb-[max(0.75rem,env(safe-area-inset-bottom))]">
        <div className={avPageClass}>
          <div className="mx-auto flex max-w-2xl flex-col gap-2">
            <p className="text-center text-[11px] leading-relaxed text-[var(--ink-soft)]">
              {tx(copy.inquiryBadge)} · {tx(copy.inquiryReplyTime)}
            </p>
            <Button
              type="submit"
              variant="marketing"
              size="pill"
              disabled={pending || datesTaken}
              aria-busy={pending}
              className="h-12 w-full"
            >
              {pending ? tx(copy.formSending) : tx(copy.formSubmit)}
            </Button>
          </div>
        </div>
      </div>
    </form>
  );
}
