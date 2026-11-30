"use client";

import { useEffect, useMemo, useState, useTransition } from "react";
import { useSearchParams } from "next/navigation";
import { useLocale } from "@/components/locale-provider";
import { Button } from "@/components/ui/button";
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

  return (
    <form onSubmit={onSubmit} className="space-y-5">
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
          />
        </div>
        <div className="flex flex-col gap-1.5">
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

      <div className="grid gap-4 md:grid-cols-2">
        <div className="flex flex-col gap-1.5">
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
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="interest">{tx(copy.formType)}</Label>
          <Select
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
              <SelectItem value="homestay">
                {tx(copy.formTypeHomestay)}
              </SelectItem>
              <SelectItem value="both">{tx(copy.formTypeBoth)}</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <Label htmlFor="selection">{tx(copy.formSelection)}</Label>
        <Select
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

      <div className="grid grid-cols-1 gap-3.5 md:grid-cols-3 md:gap-4">
        <div className="flex min-w-0 flex-col gap-1.5">
          <Label htmlFor="checkIn">{tx(copy.formCheckIn)}</Label>
          <Input
            id="checkIn"
            type="date"
            className={fieldClass}
            value={form.checkIn}
            onChange={(e) => update("checkIn", e.target.value)}
          />
        </div>
        <div className="flex min-w-0 flex-col gap-1.5">
          <Label htmlFor="checkOut">{tx(copy.formCheckOut)}</Label>
          <Input
            id="checkOut"
            type="date"
            className={fieldClass}
            value={form.checkOut}
            onChange={(e) => update("checkOut", e.target.value)}
          />
        </div>
        <div className="flex min-w-0 flex-col gap-1.5">
          <Label htmlFor="guests">{tx(copy.formGuests)}</Label>
          <Input
            id="guests"
            type="number"
            min={1}
            max={20}
            inputMode="numeric"
            className={fieldClass}
            value={form.guests}
            onChange={(e) => update("guests", e.target.value)}
          />
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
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
