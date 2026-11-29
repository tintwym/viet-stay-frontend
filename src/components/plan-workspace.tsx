"use client";

import Link from "next/link";
import { useEffect, useState, useTransition } from "react";
import { ItineraryTimeline } from "@/components/itinerary-timeline";
import { useLocale } from "@/components/locale-provider";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { requestTripPlan } from "@/lib/api";
import type { TripPlan } from "@/lib/types";
import { cn } from "@/lib/utils";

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
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");

  useEffect(() => {
    const start = new Date();
    start.setDate(start.getDate() + 14);
    const end = new Date(start);
    end.setDate(end.getDate() + 5);
    const fmt = (d: Date) => d.toISOString().slice(0, 10);
    setCheckIn(fmt(start));
    setCheckOut(fmt(end));
  }, []);
  const [guests, setGuests] = useState("2");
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

    if (!checkIn || !checkOut || Date.parse(checkOut) <= Date.parse(checkIn)) {
      setError(tx(copy.formDateError));
      return;
    }

    startTransition(async () => {
      try {
        const result = await requestTripPlan({
          locale,
          checkIn,
          checkOut,
          guests: Number(guests) || 2,
          budgetUsd: budgetUsd ? Number(budgetUsd) : undefined,
          interests,
          notes: notes.trim() || undefined,
        });
        setPlan(result);
      } catch (err) {
        setPlan(null);
        setError(err instanceof Error ? err.message : tx(copy.planError));
      }
    });
  }

  const fieldClass =
    "h-10 rounded-xl border-[var(--ink-soft)]/20 bg-white px-3 text-[var(--ink)]";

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
        className="h-fit space-y-5 rounded-3xl border border-[var(--ink-soft)]/10 bg-white/85 p-5 shadow-sm backdrop-blur sm:p-6 lg:sticky lg:top-24"
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="plan-checkIn">{tx(copy.formCheckIn)}</Label>
            <Input
              id="plan-checkIn"
              type="date"
              className={fieldClass}
              value={checkIn}
              onChange={(e) => setCheckIn(e.target.value)}
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="plan-checkOut">{tx(copy.formCheckOut)}</Label>
            <Input
              id="plan-checkOut"
              type="date"
              className={fieldClass}
              value={checkOut}
              onChange={(e) => setCheckOut(e.target.value)}
              required
            />
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="plan-guests">{tx(copy.formGuests)}</Label>
            <Input
              id="plan-guests"
              type="number"
              min={1}
              max={20}
              className={fieldClass}
              value={guests}
              onChange={(e) => setGuests(e.target.value)}
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="plan-budget">{tx(copy.planBudget)}</Label>
            <Input
              id="plan-budget"
              type="number"
              min={100}
              step={50}
              className={fieldClass}
              value={budgetUsd}
              onChange={(e) => setBudgetUsd(e.target.value)}
            />
          </div>
        </div>

        <div className="space-y-2">
          <p className="text-sm font-medium">{tx(copy.planInterests)}</p>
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

        <div className="space-y-2">
          <Label htmlFor="plan-notes">{tx(copy.planNotes)}</Label>
          <Textarea
            id="plan-notes"
            rows={3}
            className="rounded-xl border-[var(--ink-soft)]/20 bg-white px-3 py-2 text-[var(--ink)]"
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

      <section className="rounded-3xl border border-[var(--ink-soft)]/10 bg-white/70 p-5 backdrop-blur sm:p-6">
        {!plan ? (
          <p className="py-16 text-center text-sm text-[var(--ink-soft)]">
            {tx(copy.planEmpty)}
          </p>
        ) : (
          <div className="space-y-6">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="text-xs font-semibold tracking-[0.14em] text-[var(--jade)] uppercase">
                  {tx(copy.planResult)}
                </p>
                <h2 className="mt-1 font-[family-name:var(--font-display)] text-2xl text-[var(--ink)] sm:text-3xl">
                  {tx(plan.summary)}
                </h2>
              </div>
              <span
                className={cn(
                  "rounded-full px-3 py-1 text-xs font-medium",
                  plan.source === "openai"
                    ? "bg-[var(--jade)]/12 text-[var(--jade-deep)]"
                    : "bg-[var(--lantern)]/15 text-[var(--ink)]",
                )}
              >
                {plan.source === "openai"
                  ? tx(copy.planAiBadge)
                  : tx(copy.planSampleBadge)}
              </span>
            </div>

            <p className="text-sm text-[var(--ink-soft)]">
              {tx(copy.planEstimate)} ${plan.estimatedUsd}
            </p>
            <p className="text-xs text-[var(--ink-soft)]">{tx(plan.disclaimer)}</p>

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
                    <span className="text-[var(--ink-soft)]">Day {day.day}:</span>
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
