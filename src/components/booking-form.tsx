"use client";

import { useEffect, useMemo, useState, useTransition } from "react";
import { ChevronDown } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { useLocale } from "@/components/locale-provider";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { fetchBookingTargets, submitBooking } from "@/lib/api";
import type { BookingTarget } from "@/lib/types";

type FormState = {
  name: string;
  email: string;
  phone: string;
  interest: "tour" | "homestay" | "both";
  selection: string;
  checkIn: string;
  checkOut: string;
  guests: string;
  message: string;
};

export function BookingForm() {
  const { copy, tx } = useLocale();
  const searchParams = useSearchParams();
  const preset = searchParams.get("for") ?? "";
  const [pending, startTransition] = useTransition();
  const [status, setStatus] = useState<
    "idle" | "success" | "error" | "date-error" | "api-error"
  >("idle");
  const [apiError, setApiError] = useState("");
  const [targets, setTargets] = useState<BookingTarget[]>([]);
  const [form, setForm] = useState<FormState>(() => ({
    name: "",
    email: "",
    phone: "",
    interest: preset.startsWith("homestay:")
      ? "homestay"
      : preset.startsWith("tour:")
        ? "tour"
        : "both",
    selection: preset,
    checkIn: "",
    checkOut: "",
    guests: "2",
    message: "",
  }));

  useEffect(() => {
    fetchBookingTargets()
      .then(setTargets)
      .catch(() => setTargets([]));
  }, []);

  const options = useMemo(() => {
    if (form.interest === "tour") {
      return targets.filter((item) => item.kind === "tour");
    }
    if (form.interest === "homestay") {
      return targets.filter((item) => item.kind === "homestay");
    }
    return targets;
  }, [form.interest, targets]);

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

    if (Date.parse(form.checkOut) <= Date.parse(form.checkIn)) {
      setStatus("date-error");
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
          guests: Number(form.guests),
          message: form.message.trim() || undefined,
        });
        setStatus("success");
      } catch (error) {
        setApiError(tx(copy.formApiError));
        setStatus("api-error");
      }
    });
  }

  const fieldClass = "shadow-none";
  const selectClass =
    "h-11 w-full appearance-none rounded-xl border border-[var(--ink-soft)]/18 bg-white/92 px-3 pr-10 text-sm text-[var(--ink)] shadow-sm outline-none transition-[border-color,box-shadow,background-color] focus:border-[var(--jade)]/45 focus:bg-white focus:ring-4 focus:ring-[color:color-mix(in_oklab,var(--jade)_18%,transparent)]";

  return (
    <form onSubmit={onSubmit} className="space-y-5">
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="name">{tx(copy.formName)}</Label>
          <Input
            id="name"
            className={fieldClass}
            placeholder={tx(copy.formNamePlaceholder)}
            value={form.name}
            onChange={(e) => update("name", e.target.value)}
            autoComplete="name"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="email">{tx(copy.formEmail)}</Label>
          <Input
            id="email"
            type="email"
            className={fieldClass}
            placeholder={tx(copy.formEmailPlaceholder)}
            value={form.email}
            onChange={(e) => update("email", e.target.value)}
            autoComplete="email"
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="phone">{tx(copy.formPhone)}</Label>
          <Input
            id="phone"
            className={fieldClass}
            placeholder={tx(copy.formPhonePlaceholder)}
            value={form.phone}
            onChange={(e) => update("phone", e.target.value)}
            autoComplete="tel"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="interest">{tx(copy.formType)}</Label>
          <div className="relative">
            <select
              id="interest"
              className={selectClass}
              value={form.interest}
              onChange={(e) => {
                const interest = e.target.value as FormState["interest"];
                update("interest", interest);
                update("selection", "");
              }}
            >
              <option value="tour">{tx(copy.formTypeTour)}</option>
              <option value="homestay">{tx(copy.formTypeHomestay)}</option>
              <option value="both">{tx(copy.formTypeBoth)}</option>
            </select>
            <ChevronDown className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-[var(--ink-soft)]" />
          </div>
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="selection">{tx(copy.formSelection)}</Label>
        <div className="relative">
          <select
            id="selection"
            className={selectClass}
            value={form.selection}
            onChange={(e) => update("selection", e.target.value)}
          >
            <option value="">{tx(copy.formSelectionPlaceholder)}</option>
            {options.map((item) => (
              <option key={item.value} value={item.value}>
                {tx(item.label)}
              </option>
            ))}
          </select>
          <ChevronDown className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-[var(--ink-soft)]" />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <div className="space-y-2">
          <Label htmlFor="checkIn">{tx(copy.formCheckIn)}</Label>
          <Input
            id="checkIn"
            type="date"
            className={fieldClass}
            value={form.checkIn}
            onChange={(e) => update("checkIn", e.target.value)}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="checkOut">{tx(copy.formCheckOut)}</Label>
          <Input
            id="checkOut"
            type="date"
            className={fieldClass}
            value={form.checkOut}
            onChange={(e) => update("checkOut", e.target.value)}
          />
        </div>
        <div className="space-y-2 sm:col-span-2 lg:col-span-1">
          <Label htmlFor="guests">{tx(copy.formGuests)}</Label>
          <Input
            id="guests"
            type="number"
            min={1}
            max={20}
            className={fieldClass}
            value={form.guests}
            onChange={(e) => update("guests", e.target.value)}
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="message">{tx(copy.formMessage)}</Label>
        <Textarea
          id="message"
          rows={4}
          className="shadow-none"
          placeholder={tx(copy.formMessagePlaceholder)}
          value={form.message}
          onChange={(e) => update("message", e.target.value)}
        />
      </div>

      {status === "error" ? (
        <p className="text-sm text-red-700" role="alert">
          {tx(copy.formError)}
        </p>
      ) : null}
      {status === "date-error" ? (
        <p className="text-sm text-red-700" role="alert">
          {tx(copy.formDateError)}
        </p>
      ) : null}
      {status === "api-error" ? (
        <p className="text-sm text-red-700" role="alert">
          {apiError}
        </p>
      ) : null}
      {status === "success" ? (
        <p
          className="rounded-xl bg-[var(--jade)]/10 px-4 py-3 text-sm text-[var(--jade-deep)]"
          role="status"
        >
          {tx(copy.formSuccess)}
        </p>
      ) : null}

      <Button
        type="submit"
        disabled={pending}
        className="h-11 w-full rounded-full bg-[var(--jade)] px-6 text-white shadow-sm transition hover:bg-[var(--jade-deep)] sm:w-auto"
      >
        {pending ? tx(copy.formSending) : tx(copy.formSubmit)}
      </Button>
    </form>
  );
}
