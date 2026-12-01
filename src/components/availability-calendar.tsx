"use client";

import { useMemo, useState, useSyncExternalStore } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useLocale } from "@/components/locale-provider";
import { addDaysISO, parseISODate, toISODate, todayISO } from "@/lib/dates";
import type { DateRange } from "@/lib/types";
import { cn } from "@/lib/utils";

const MONTHS_AHEAD = 12;

function noopSubscribe() {
  return () => {};
}

function monthStart(today: string, offset: number) {
  const base = parseISODate(today) ?? new Date();
  return new Date(base.getFullYear(), base.getMonth() + offset, 1);
}

/** Monday-first grid cells for one month; `null` pads the leading weekdays. */
function monthCells(first: Date) {
  const lead = (first.getDay() + 6) % 7;
  const days = new Date(first.getFullYear(), first.getMonth() + 1, 0).getDate();
  const cells: (string | null)[] = Array.from({ length: lead }, () => null);
  for (let day = 1; day <= days; day += 1) {
    cells.push(toISODate(new Date(first.getFullYear(), first.getMonth(), day)));
  }
  return cells;
}

export function AvailabilityCalendar({
  booked,
  checkIn,
  checkOut,
  onChange,
}: {
  booked: DateRange[];
  checkIn: string;
  checkOut: string;
  onChange: (next: { checkIn: string; checkOut: string }) => void;
}) {
  const { locale, copy, tx } = useLocale();
  const today = useSyncExternalStore(noopSubscribe, todayISO, () => "");
  const [offset, setOffset] = useState(0);
  const [draftIn, setDraftIn] = useState<string | null>(null);

  const intlLocale = locale === "my" ? "my-MM" : "en-GB";
  const start = draftIn ?? checkIn;
  const end = draftIn ? "" : checkOut;

  const isBookedNight = useMemo(() => {
    return (day: string) => booked.some((range) => range.start <= day && day < range.end);
  }, [booked]);

  const weekdays = useMemo(() => {
    const monday = new Date(2024, 0, 1);
    const format = new Intl.DateTimeFormat(intlLocale, { weekday: "narrow" });
    return Array.from({ length: 7 }, (_, i) =>
      format.format(new Date(monday.getFullYear(), 0, 1 + i)),
    );
  }, [intlLocale]);

  if (!today) {
    return <div className="h-80 animate-pulse rounded-2xl bg-[var(--jade)]/5" aria-hidden />;
  }

  function canCheckOut(day: string) {
    if (!start || day <= start) return false;
    for (let night = start; night < day; night = addDaysISO(night, 1)) {
      if (isBookedNight(night)) return false;
    }
    return true;
  }

  function onPick(day: string) {
    const free = day >= today && !isBookedNight(day);
    if (start && !end && canCheckOut(day)) {
      setDraftIn(null);
      onChange({ checkIn: start, checkOut: day });
      return;
    }
    if (free) setDraftIn(day);
  }

  const months = [offset, offset + 1].map((value) => monthStart(today, value));
  const monthTitle = new Intl.DateTimeFormat(intlLocale, { month: "long", year: "numeric" });
  const dayLabel = new Intl.DateTimeFormat(intlLocale, {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <div>
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm text-[var(--ink-soft)]" aria-live="polite">
          {draftIn ? tx(copy.availabilityPickOut) : tx(copy.availabilityHint)}
        </p>
        <div className="flex shrink-0 gap-1">
          <button
            type="button"
            onClick={() => setOffset((value) => Math.max(0, value - 1))}
            disabled={offset === 0}
            aria-label={tx(copy.prevMonth)}
            className="flex size-9 items-center justify-center rounded-full border border-[var(--ink-soft)]/15 text-[var(--ink)] transition hover:bg-[var(--mist)] disabled:opacity-35"
          >
            <ChevronLeft className="size-4" aria-hidden />
          </button>
          <button
            type="button"
            onClick={() => setOffset((value) => Math.min(MONTHS_AHEAD - 1, value + 1))}
            disabled={offset >= MONTHS_AHEAD - 1}
            aria-label={tx(copy.nextMonth)}
            className="flex size-9 items-center justify-center rounded-full border border-[var(--ink-soft)]/15 text-[var(--ink)] transition hover:bg-[var(--mist)] disabled:opacity-35"
          >
            <ChevronRight className="size-4" aria-hidden />
          </button>
        </div>
      </div>

      <div className="mt-4 grid gap-6 md:grid-cols-2 md:gap-8">
        {months.map((first, index) => (
          <div key={first.toISOString()} className={cn(index === 1 && "hidden md:block")}>
            <p className="text-center text-sm font-semibold text-[var(--ink)]">
              {monthTitle.format(first)}
            </p>
            <div className="mt-3 grid grid-cols-7 text-center text-[11px] font-medium text-[var(--ink-soft)]">
              {weekdays.map((label, i) => (
                <span key={i} className="py-1" aria-hidden>
                  {label}
                </span>
              ))}
            </div>
            <div className="grid grid-cols-7 gap-y-1">
              {monthCells(first).map((day, i) => {
                if (!day) return <span key={`pad-${i}`} />;
                const past = day < today;
                const bookedNight = isBookedNight(day);
                const isStart = day === start;
                const isEnd = day === end;
                const inRange = !!start && !!end && day > start && day < end;
                const pickable = start && !end && canCheckOut(day);
                const disabled = past || (bookedNight && !pickable);
                const date = parseISODate(day);
                return (
                  <div
                    key={day}
                    className={cn(
                      "flex justify-center",
                      inRange && "bg-[var(--jade)]/10",
                      isStart && end && "rounded-l-full bg-[var(--jade)]/10",
                      isEnd && "rounded-r-full bg-[var(--jade)]/10",
                    )}
                  >
                    <button
                      type="button"
                      disabled={disabled}
                      onClick={() => onPick(day)}
                      aria-pressed={isStart || isEnd}
                      aria-label={`${date ? dayLabel.format(date) : day}${bookedNight ? ` · ${tx(copy.availabilityBooked)}` : ""}`}
                      className={cn(
                        "flex size-10 items-center justify-center rounded-full text-sm transition-colors",
                        disabled
                          ? "cursor-not-allowed text-[var(--ink-soft)]/40"
                          : "text-[var(--ink)] hover:bg-[var(--jade)]/12",
                        bookedNight && !past && "line-through decoration-[var(--ink-soft)]/50",
                        (isStart || isEnd) && "bg-[var(--jade)] font-semibold text-white hover:bg-[var(--jade-deep)]",
                      )}
                    >
                      {date?.getDate()}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-xs text-[var(--ink-soft)]">
        <div className="flex flex-wrap items-center gap-4">
          <span className="inline-flex items-center gap-1.5">
            <span className="size-3 rounded-full bg-[var(--jade)]" aria-hidden />
            {tx(copy.availabilitySelected)}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="text-[var(--ink-soft)]/50 line-through" aria-hidden>
              12
            </span>
            {tx(copy.availabilityBooked)}
          </span>
        </div>
        {start ? (
          <button
            type="button"
            onClick={() => {
              setDraftIn(null);
              onChange({ checkIn: "", checkOut: "" });
            }}
            className="font-medium text-[var(--ink)] underline underline-offset-4"
          >
            {tx(copy.clearDates)}
          </button>
        ) : null}
      </div>
    </div>
  );
}
