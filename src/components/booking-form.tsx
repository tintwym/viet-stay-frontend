"use client";

import { useEffect, useMemo, useState, useTransition } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { CheckCircle2, MessageCircle } from "lucide-react";
import { useAuthModal } from "@/components/auth-modal";
import { DateRangeFields } from "@/components/date-range-fields";
import { useLocale } from "@/components/locale-provider";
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
import { useApiData } from "@/hooks/use-api-data";
import {
  ApiError,
  fetchBookingTargets,
  fetchHomestayAvailability,
  fetchMyRedemptions,
  submitBooking,
} from "@/lib/api";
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
import type { BookingTarget } from "@/lib/types";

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

export function BookingForm() {
  const { locale, copy, tx } = useLocale();
  const { user } = useGuestSession();
  const { openAuth } = useAuthModal();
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
  const [form, setForm] = useState<FormState>(() => {
    const paramIn = searchParams.get("checkIn");
    const paramOut = searchParams.get("checkOut");
    const paramGuests = Number(searchParams.get("guests"));
    return {
      name: "",
      email: "",
      phone: "",
      interest: preset.startsWith("homestay:")
        ? "homestay"
        : preset.startsWith("tour:")
          ? "tour"
          : preset.startsWith("package:")
            ? "package"
            : "both",
      selection: preset,
      checkIn: isISODate(paramIn) ? paramIn : "",
      checkOut: isISODate(paramOut) ? paramOut : "",
      guests: paramGuests >= 1 ? Math.min(20, paramGuests) : 2,
      message: "",
    };
  });

  useEffect(() => {
    fetchBookingTargets()
      .then(setTargets)
      .catch(() => setTargets([]));
  }, []);

  useEffect(() => {
    if (!user) {
      setRedemptions([]);
      setRedemptionId("");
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

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    setStatus("idle");
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    if (
      !form.name.trim() ||
      !form.email.trim() ||
      !form.checkIn ||
      !form.checkOut ||
      !form.guests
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
          phone: form.phone.trim() || undefined,
          interest: form.interest,
          selection: form.selection || undefined,
          checkIn: form.checkIn,
          checkOut: form.checkOut,
          guests: form.guests,
          message: form.message.trim() || undefined,
          website: website || undefined,
          redemptionId: redemptionId || undefined,
        });
        setStatus("success");
        window.scrollTo({ top: 0, behavior: "smooth" });
      } catch (error) {
        const code = error instanceof ApiError ? error.status : 0;
        setApiError(
          tx(
            code === 409
              ? copy.datesUnavailable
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
            {tx(copy.successReply)}{" "}
            <span className="font-medium break-all text-[var(--ink)]">{form.email}</span>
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
              setForm((prev) => ({ ...prev, selection: "", message: "" }));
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

  const sectionClass =
    "space-y-3.5 rounded-2xl border border-[var(--ink-soft)]/10 bg-[var(--mist)]/40 p-4 sm:space-y-4 sm:p-5";

  return (
    <form onSubmit={onSubmit} className="space-y-5" noValidate>
      <fieldset className={sectionClass}>
        <legend className="px-1 text-xs font-semibold tracking-[0.14em] text-[var(--lantern)] uppercase">
          {tx(copy.formSectionTrip)}
        </legend>
        <div className="grid gap-4 md:grid-cols-2">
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
                update("interest", value as FormState["interest"]);
                update("selection", "");
              }}
            >
              <SelectTrigger id="interest" className={fieldClass}>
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
          <div className="flex flex-col gap-1.5 md:col-span-2">
            <Label htmlFor="selection">{tx(copy.formSelection)}</Label>
            <Select
              items={options.map((item) => ({ value: item.value, label: tx(item.label) }))}
              value={form.selection || null}
              onValueChange={(value) => update("selection", value ?? "")}
            >
              <SelectTrigger id="selection" className={fieldClass}>
                <SelectValue placeholder={tx(copy.formSelectionPlaceholder)} />
              </SelectTrigger>
              <SelectContent>
                {options.map((item) => (
                  <SelectItem key={item.value} value={item.value}>
                    {tx(item.label)}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4">
          <DateRangeFields
            idPrefix="booking"
            checkIn={form.checkIn}
            checkOut={form.checkOut}
            startLabel={isStay ? copy.formCheckIn : copy.tripStart}
            endLabel={isStay ? copy.formCheckOut : copy.tripEnd}
            onChange={(next) => {
              setStatus("idle");
              setForm((prev) => ({ ...prev, ...next }));
            }}
          />
          <div className="col-span-2 flex min-w-0 flex-col gap-1.5 md:col-span-1">
            <Label htmlFor="guests">{tx(copy.formGuests)}</Label>
            <GuestStepper
              id="guests"
              value={form.guests}
              onChange={(value) => update("guests", value)}
            />
          </div>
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
            <Label htmlFor="phone">{tx(copy.formPhone)}</Label>
            <Input
              id="phone"
              type="tel"
              inputMode="tel"
              className={fieldClass}
              placeholder={tx(copy.formPhonePlaceholder)}
              value={form.phone}
              onChange={(e) => update("phone", e.target.value)}
              autoComplete="tel"
            />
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
        </div>
      ) : (
        <p className="text-sm text-[var(--ink-soft)]">
          <button
            type="button"
            onClick={() => openAuth("login")}
            className="font-medium text-[var(--jade-deep)] underline-offset-2 hover:underline"
          >
            {tx(copy.navSignIn)}
          </button>{" "}
          {tx(copy.authSupport)}
        </p>
      )}

      <div className="flex flex-col gap-1.5">
        <Label htmlFor="message">{tx(copy.formMessage)}</Label>
        <Textarea
          id="message"
          rows={3}
          className="shadow-none"
          placeholder={tx(copy.formMessagePlaceholder)}
          value={form.message}
          onChange={(e) => update("message", e.target.value)}
        />
      </div>
      </fieldset>

      {status === "error" ? (
        <p id={formErrorId} className="av-alert" role="alert">
          {tx(copy.formError)}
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

      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <p className="order-2 text-center text-xs text-[var(--ink-soft)] md:order-1 md:text-left">
          {tx(copy.inquiryBadge)}
        </p>
        <Button
          type="submit"
          variant="marketing"
          size="pill"
          disabled={pending || datesTaken}
          aria-busy={pending}
          className="order-1 w-full md:order-2 md:w-auto"
        >
          {pending ? tx(copy.formSending) : tx(copy.formSubmit)}
        </Button>
      </div>
    </form>
  );
}
