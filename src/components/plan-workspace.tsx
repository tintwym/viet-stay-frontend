"use client";

import Link from "next/link";
import {
  useEffect,
  useMemo,
  useState,
  useSyncExternalStore,
  useTransition,
} from "react";
import { Check, Loader2 } from "lucide-react";
import { DateRangeFields } from "@/components/date-range-fields";
import { ItineraryTimeline } from "@/components/itinerary-timeline";
import { useLocale } from "@/components/locale-provider";
import { Button } from "@/components/ui/button";
import { GuestStepper } from "@/components/ui/guest-stepper";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { requestTripPlan } from "@/lib/api";
import { addDaysISO, nightsBetween, todayISO } from "@/lib/dates";
import type { TripPlan } from "@/lib/types";
import { cn } from "@/lib/utils";

const LOADING_STEPS = ["planLoading1", "planLoading2", "planLoading3"] as const;

function PlanLoading() {
  const { copy, tx } = useLocale();
  const [step, setStep] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(
      () => setStep((prev) => Math.min(prev + 1, LOADING_STEPS.length - 1)),
      3500,
    );
    return () => window.clearInterval(timer);
  }, []);

  return (
    <div className="space-y-6" aria-live="polite" aria-busy>
      <ol className="space-y-3">
        {LOADING_STEPS.map((key, i) => {
          const done = i < step;
          const active = i === step;
          return (
            <li
              key={key}
              className={cn(
                "flex items-center gap-3 text-sm transition-colors",
                done || active ? "text-[var(--ink)]" : "text-[var(--ink-soft)]/60",
              )}
            >
              <span
                className={cn(
                  "flex size-6 shrink-0 items-center justify-center rounded-full border",
                  done
                    ? "border-[var(--jade)] bg-[var(--jade)] text-white"
                    : active
                      ? "border-[var(--jade)] text-[var(--jade)]"
                      : "border-[var(--ink-soft)]/25",
                )}
              >
                {done ? (
                  <Check className="size-3.5" aria-hidden />
                ) : active ? (
                  <Loader2 className="size-3.5 animate-spin" aria-hidden />
                ) : null}
              </span>
              {tx(copy[key])}
            </li>
          );
        })}
      </ol>
      <p className="text-xs text-[var(--ink-soft)]">{tx(copy.planLoadingHint)}</p>
      <div className="space-y-4" aria-hidden>
        {Array.from({ length: 3 }).map((_, i) => (
          <div key={i} className="flex gap-4">
            <div className="size-9 shrink-0 animate-pulse rounded-full bg-[var(--jade)]/10" />
            <div className="flex-1 space-y-2 pt-1">
              <div className="h-4 w-2/5 animate-pulse rounded bg-[var(--jade)]/10" />
              <div className="h-3 w-full animate-pulse rounded bg-[var(--ink-soft)]/8" />
              <div className="h-3 w-4/5 animate-pulse rounded bg-[var(--ink-soft)]/8" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function noopSubscribe() {
  return () => {};
}

const INTEREST_KEYS = [
  "planInterestNature",
  "planInterestFood",
  "planInterestHeritage",
  "planInterestBeach",
  "planInterestFamily",
] as const;

const INTEREST_VALUES = ["nature", "food", "heritage", "beach", "family"] as const;

export function PlanWorkspace() {
  const { locale, copy, tx } = useLocale();
  const [pending, startTransition] = useTransition();
  const today = useSyncExternalStore(noopSubscribe, todayISO, () => "");
  const defaults = useMemo(() => {
    if (!today) return { checkIn: "", checkOut: "" };
    const start = addDaysISO(today, 14);
    return { checkIn: start, checkOut: addDaysISO(start, 5) };
  }, [today]);
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const tripIn = checkIn || defaults.checkIn;
  const tripOut = checkOut || defaults.checkOut;
  const [guests, setGuests] = useState(2);
  const [budgetUsd, setBudgetUsd] = useState("900");
  const [notes, setNotes] = useState("");
  const [interests, setInterests] = useState<string[]>(["nature", "food"]);
  const [plan, setPlan] = useState<TripPlan | null>(null);
  const [error, setError] = useState<string | null>(null);

  function toggleInterest(value: string) {
    setInterests((prev) =>
      prev.includes(value)
        ? prev.filter((item) => item !== value)
        : [...prev, value],
    );
  }

  function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    setError(null);

    if (nightsBetween(tripIn, tripOut) <= 0) {
      setError(tx(copy.formDateError));
      return;
    }

    startTransition(async () => {
      try {
        const result = await requestTripPlan({
          locale,
          checkIn: tripIn,
          checkOut: tripOut,
          guests,
          budgetUsd: budgetUsd ? Number(budgetUsd) : undefined,
          interests,
          notes: notes.trim() || undefined,
        });
        setPlan(result);
      } catch {
        setPlan(null);
        setError(tx(copy.planError));
      }
    });
  }

  const fieldClass = "shadow-none";

  const bookingHref = plan
    ? `/booking?for=${
        plan.days.find((d) => d.suggestedTourSlug)?.suggestedTourSlug
          ? `tour:${plan.days.find((d) => d.suggestedTourSlug)?.suggestedTourSlug}`
          : plan.days.find((d) => d.suggestedHomestaySlug)?.suggestedHomestaySlug
            ? `homestay:${plan.days.find((d) => d.suggestedHomestaySlug)?.suggestedHomestaySlug}`
            : ""
      }`
    : "/booking";

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.15fr)] lg:gap-10">
      <form
        onSubmit={onSubmit}
        className="h-fit space-y-5 rounded-[1.75rem] border border-[var(--ink-soft)]/10 bg-white p-5 shadow-[0_18px_50px_-28px_rgba(18,63,54,0.35)] sm:p-6 lg:sticky lg:top-24"
      >
        <div className="grid grid-cols-2 gap-3 md:gap-4">
          <DateRangeFields
            idPrefix="plan"
            checkIn={tripIn}
            checkOut={tripOut}
            startLabel={copy.tripStart}
            endLabel={copy.tripEnd}
            required
            onChange={(next) => {
              setCheckIn(next.checkIn);
              setCheckOut(next.checkOut);
            }}
          />
          <div className="col-span-2 flex min-w-0 flex-col gap-1.5 sm:col-span-1">
            <Label htmlFor="plan-guests">{tx(copy.formGuests)}</Label>
            <GuestStepper id="plan-guests" value={guests} onChange={setGuests} />
          </div>
          <div className="col-span-2 flex min-w-0 flex-col gap-1.5 sm:col-span-1">
            <Label htmlFor="plan-budget">{tx(copy.planBudget)}</Label>
            <Input
              id="plan-budget"
              type="number"
              min={100}
              step={50}
              inputMode="numeric"
              className={fieldClass}
              value={budgetUsd}
              onChange={(e) => setBudgetUsd(e.target.value)}
            />
          </div>
        </div>

        <div className="flex flex-col gap-1.5">
          <p className="text-sm font-medium leading-snug text-[var(--ink)]">
            {tx(copy.planInterests)}
          </p>
          <div className="flex flex-wrap gap-2">
            {INTEREST_VALUES.map((value, index) => {
              const active = interests.includes(value);
              const labelKey = INTEREST_KEYS[index];
              return (
                <button
                  key={value}
                  type="button"
                  onClick={() => toggleInterest(value)}
                  className={cn(
                    "rounded-full border px-3 py-1.5 text-xs font-medium transition-colors",
                    active
                      ? "border-[var(--jade)] bg-[var(--jade)] text-white"
                      : "border-[var(--ink-soft)]/20 bg-white text-[var(--ink-soft)] hover:border-[var(--jade)]/40",
                  )}
                >
                  {tx(copy[labelKey])}
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex flex-col gap-1.5">
          <Label htmlFor="plan-notes">{tx(copy.planNotes)}</Label>
          <Textarea
            id="plan-notes"
            rows={3}
            className="shadow-none"
            placeholder={tx(copy.planNotesPlaceholder)}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
          />
        </div>

        {error ? (
          <p className="text-sm text-red-700" role="alert">
            {error}
          </p>
        ) : null}

        <Button
          type="submit"
          disabled={pending}
          className="h-11 w-full rounded-full bg-[var(--jade)] text-white hover:bg-[var(--jade-deep)]"
        >
          {pending ? tx(copy.planGenerating) : tx(copy.planGenerate)}
        </Button>
      </form>

      <section className="rounded-[1.75rem] border border-[var(--ink-soft)]/10 bg-[linear-gradient(160deg,#ffffff_0%,color-mix(in_oklab,var(--jade)_6%,white)_100%)] p-5 sm:p-6">
        {pending ? (
          <PlanLoading />
        ) : !plan ? (
          <div className="flex min-h-[16rem] flex-col items-center justify-center px-4 py-10 text-center sm:min-h-[22rem]">
            <p className="text-xs font-semibold tracking-[0.16em] text-[var(--lantern)] uppercase">
              An Việt
            </p>
            <p className="mt-3 font-[family-name:var(--font-display),family-name:var(--font-myanmar)] text-2xl text-[var(--ink)]">
              {tx(copy.planEmptyTitle)}
            </p>
            <p className="mt-2 max-w-sm text-sm text-[var(--ink-soft)]">
              {tx(copy.planEmpty)}
            </p>
          </div>
        ) : (
          <div className="space-y-6">
            <div>
              <p className="text-xs font-semibold tracking-[0.14em] text-[var(--jade)] uppercase">
                {tx(copy.planResult)}
              </p>
              <h2 className="mt-1 font-[family-name:var(--font-display),family-name:var(--font-myanmar)] text-2xl text-[var(--ink)] sm:text-3xl">
                {tx(plan.summary)}
              </h2>
            </div>

            <p className="text-sm text-[var(--ink-soft)]">
              {tx(copy.planEstimate)} ${plan.estimatedUsd}
              <span className="mx-2 text-[var(--ink-soft)]/40">·</span>
              {plan.source === "gemini"
                ? tx(copy.planSourceGemini)
                : tx(copy.planSourceSample)}
            </p>

            <ItineraryTimeline days={plan.days} />

            <div className="space-y-3 border-t border-[var(--ink-soft)]/10 pt-5">
              {plan.days.map((day) => {
                if (!day.suggestedTourSlug && !day.suggestedHomestaySlug) {
                  return null;
                }
                return (
                  <div
                    key={`links-${day.day}`}
                    className="flex flex-wrap items-center gap-2 text-sm"
                  >
                    <span className="text-[var(--ink-soft)]">{tx(copy.planDay)} {day.day}:</span>
                    {day.suggestedTourSlug ? (
                      <Link
                        href={`/tours/${day.suggestedTourSlug}`}
                        className="rounded-full bg-[var(--jade)]/10 px-3 py-1 text-[var(--jade-deep)] hover:bg-[var(--jade)]/15"
                      >
                        {tx(copy.planViewTour)}
                      </Link>
                    ) : null}
                    {day.suggestedHomestaySlug ? (
                      <Link
                        href={`/homestays/${day.suggestedHomestaySlug}`}
                        className="rounded-full bg-[var(--lantern)]/15 px-3 py-1 text-[var(--ink)] hover:bg-[var(--lantern)]/25"
                      >
                        {tx(copy.planViewStay)}
                      </Link>
                    ) : null}
                  </div>
                );
              })}
            </div>

            <Link
              href={bookingHref}
              className="inline-flex h-11 items-center justify-center rounded-full bg-[var(--jade)] px-5 text-sm font-medium text-white transition hover:bg-[var(--jade-deep)]"
            >
              {tx(copy.planBookCta)}
            </Link>
          </div>
        )}
      </section>
    </div>
  );
}
