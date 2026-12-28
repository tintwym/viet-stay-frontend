"use client";

import {
  useEffect,
  useMemo,
  useState,
  useSyncExternalStore,
  useTransition,
} from "react";
import { Check, Loader2, Map, Sparkles } from "lucide-react";
import { DateRangeFields } from "@/components/date-range-fields";
import { TripPlanView } from "@/components/trip-plan-view";
import { useLocale } from "@/components/locale-provider";
import { Button } from "@/components/ui/button";
import { GuestStepper } from "@/components/ui/guest-stepper";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { ApiError, requestTripPlan, shareMyTripPlan } from "@/lib/api";
import { useGuestSession } from "@/lib/auth";
import { SITE_URL } from "@/lib/site";
import { addDaysISO, nightsBetween, todayISO } from "@/lib/dates";
import type { PlanPace, PlanRegion, TripPlan, TripPlanRequest } from "@/lib/types";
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
                      ? "border-[var(--lagoon)] text-[var(--lagoon)]"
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

const REGIONS = [
  { value: "north", label: "planRegionNorth" },
  { value: "central", label: "planRegionCentral" },
  { value: "south", label: "planRegionSouth" },
  { value: "any", label: "planRegionAny" },
] as const satisfies readonly { value: PlanRegion; label: string }[];

const PACES = [
  { value: "relaxed", label: "planPaceRelaxed" },
  { value: "balanced", label: "planPaceBalanced" },
  { value: "packed", label: "planPacePacked" },
] as const satisfies readonly { value: PlanPace; label: string }[];

function Pill({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={cn(
        "rounded-full border px-3 py-1.5 text-xs font-medium transition-colors",
        active
          ? "border-[var(--jade)] bg-[var(--jade)] text-white"
          : "border-[var(--ink-soft)]/20 bg-white text-[var(--ink-soft)] hover:border-[var(--jade)]/40",
      )}
    >
      {children}
    </button>
  );
}

function PillGroup({ id, label, children }: { id: string; label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-1.5">
      <p id={id} className="text-sm font-medium leading-snug text-[var(--ink)]">
        {label}
      </p>
      <div role="group" aria-labelledby={id} className="flex flex-wrap gap-2">
        {children}
      </div>
    </div>
  );
}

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
  const [startRegion, setStartRegion] = useState<PlanRegion>("any");
  const [pace, setPace] = useState<PlanPace>("balanced");
  const { user } = useGuestSession();
  const [plan, setPlan] = useState<TripPlan | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [shareNote, setShareNote] = useState<string | null>(null);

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

    if (interests.length === 0) {
      setError(tx(copy.planInterestsError));
      return;
    }

    generate({
      locale,
      checkIn: tripIn,
      checkOut: tripOut,
      guests,
      budgetUsd: budgetUsd ? Number(budgetUsd) : undefined,
      interests,
      notes: notes.trim() || undefined,
      startRegion,
      pace,
    });
  }

  function onExample() {
    const start = defaults.checkIn || tripIn;
    const end = addDaysISO(start, 5);
    const exampleNotes = tx(copy.planExampleNotes);
    const exampleInterests = ["heritage", "food", "beach"];
    setError(null);
    setCheckIn(start);
    setCheckOut(end);
    setGuests(2);
    setBudgetUsd("900");
    setStartRegion("central");
    setPace("balanced");
    setInterests(exampleInterests);
    setNotes(exampleNotes);
    generate({
      locale,
      checkIn: start,
      checkOut: end,
      guests: 2,
      budgetUsd: 900,
      interests: exampleInterests,
      notes: exampleNotes,
      startRegion: "central",
      pace: "balanced",
    });
  }

  function generate(request: TripPlanRequest) {
    setShareNote(null);
    startTransition(async () => {
      try {
        const result = await requestTripPlan(request);
        setPlan(result);
      } catch (err) {
        setPlan(null);
        if (err instanceof ApiError && err.message.trim()) {
          setError(err.message);
        } else {
          setError(tx(copy.planError));
        }
      }
    });
  }

  const fieldClass = "shadow-none";

  async function onSharePlan() {
    if (!plan) return;
    try {
      const link = await shareMyTripPlan(plan.id);
      setPlan((prev) => (prev ? { ...prev, shareToken: link.token } : prev));
      await navigator.clipboard.writeText(`${SITE_URL}${link.path}`);
      setShareNote(tx(copy.accountShareCopied));
    } catch {
      setShareNote(tx(copy.accountShareFailed));
    }
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.15fr)] lg:gap-10">
      <form
        onSubmit={onSubmit}
        className="av-marketing-surface h-fit space-y-5 p-5 sm:p-6"
      >
        <div className="grid gap-3 sm:grid-cols-2 md:gap-4">
          <DateRangeFields
            idPrefix="plan"
            className="sm:col-span-2"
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
          <div className="flex min-w-0 flex-col gap-1.5">
            <Label htmlFor="plan-guests">{tx(copy.formGuests)}</Label>
            <GuestStepper id="plan-guests" value={guests} onChange={setGuests} />
          </div>
          <div className="flex min-w-0 flex-col gap-1.5">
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
              aria-describedby="plan-budget-hint"
            />
            <p id="plan-budget-hint" className="text-xs text-[var(--ink-soft)]">
              {tx(copy.planBudgetHint)}
            </p>
          </div>
        </div>

        <PillGroup id="plan-region-label" label={tx(copy.planRegion)}>
          {REGIONS.map((item) => (
            <Pill key={item.value} active={startRegion === item.value} onClick={() => setStartRegion(item.value)}>
              {tx(copy[item.label])}
            </Pill>
          ))}
        </PillGroup>

        <PillGroup id="plan-pace-label" label={tx(copy.planPace)}>
          {PACES.map((item) => (
            <Pill key={item.value} active={pace === item.value} onClick={() => setPace(item.value)}>
              {tx(copy[item.label])}
            </Pill>
          ))}
        </PillGroup>

        <PillGroup id="plan-interests-label" label={tx(copy.planInterests)}>
          {INTEREST_VALUES.map((value, index) => (
            <Pill key={value} active={interests.includes(value)} onClick={() => toggleInterest(value)}>
              {tx(copy[INTEREST_KEYS[index]])}
            </Pill>
          ))}
        </PillGroup>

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
          <p className="av-alert" role="alert">
            {error}
          </p>
        ) : null}

        <Button
          type="submit"
          variant="marketing"
          size="pill"
          disabled={pending}
          className="w-full"
        >
          {pending ? tx(copy.planGenerating) : tx(copy.planGenerate)}
        </Button>
      </form>

      <section className="rounded-[1.75rem] border border-[var(--ink-soft)]/10 bg-[linear-gradient(160deg,#ffffff_0%,color-mix(in_oklab,var(--jade)_6%,white)_100%)] p-5 sm:p-6">
        {pending ? (
          <PlanLoading />
        ) : !plan ? (
          <div className="flex min-h-[16rem] flex-col items-center justify-center px-4 py-10 text-center sm:min-h-[22rem]">
            <span className="mb-4 flex size-14 items-center justify-center rounded-2xl bg-[var(--jade)]/10 text-[var(--jade-deep)]">
              <Map className="size-7" strokeWidth={1.5} aria-hidden />
            </span>
            <p className="text-xs font-semibold tracking-[0.16em] text-[var(--lantern)] uppercase">
              {tx(copy.planResult)}
            </p>
            <p className="mt-3 font-[family-name:var(--font-display),family-name:var(--font-myanmar)] text-2xl text-[var(--ink)]">
              {tx(copy.planEmptyTitle)}
            </p>
            <p className="mt-2 max-w-sm text-sm text-[var(--ink-soft)]">
              {tx(copy.planEmpty)}
            </p>
            <button
              type="button"
              onClick={onExample}
              disabled={!today}
              className="mt-6 inline-flex items-center gap-2 rounded-full border border-[var(--jade)]/30 bg-white px-4 py-2 text-sm font-medium text-[var(--jade-deep)] transition hover:bg-[var(--mist)]"
            >
              <Sparkles className="size-4 shrink-0 text-[var(--lantern)]" aria-hidden />
              {tx(copy.planExample)}
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            <TripPlanView plan={plan} onShareLink={user && plan.userId ? onSharePlan : undefined} />
            {shareNote ? <p className="text-xs text-[var(--ink-soft)]">{shareNote}</p> : null}
          </div>
        )}
      </section>
    </div>
  );
}
