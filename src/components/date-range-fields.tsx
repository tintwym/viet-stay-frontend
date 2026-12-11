"use client";

import { useSyncExternalStore } from "react";
import { useLocale } from "@/components/locale-provider";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { addDaysISO, nightsBetween, todayISO } from "@/lib/dates";
import type { LocalizedString } from "@/lib/i18n";
import { cn } from "@/lib/utils";

const noopSubscribe = () => () => {};

/** Today's date on the client; empty during SSR so server and client markup match. */
function useToday() {
  return useSyncExternalStore(noopSubscribe, todayISO, () => "");
}

export function DateRangeFields({
  idPrefix,
  checkIn,
  checkOut,
  onChange,
  startLabel,
  endLabel,
  required,
  fieldClassName,
  className,
}: {
  idPrefix: string;
  checkIn: string;
  checkOut: string;
  onChange: (next: { checkIn: string; checkOut: string }) => void;
  startLabel?: LocalizedString;
  endLabel?: LocalizedString;
  required?: boolean;
  fieldClassName?: string;
  /** Wrapper layout — defaults to a responsive 1→2 column grid so date text is not crushed. */
  className?: string;
}) {
  const { copy, tx } = useLocale();
  const today = useToday();
  const nights = nightsBetween(checkIn, checkOut);
  const checkOutMin = checkIn
    ? addDaysISO(checkIn, 1)
    : today
      ? addDaysISO(today, 1)
      : undefined;

  return (
    <div
      className={cn(
        "grid min-w-0 grid-cols-1 gap-3 min-[420px]:grid-cols-2 min-[420px]:gap-4",
        className,
      )}
    >
      <div className={cn("flex min-w-0 flex-col gap-1.5", fieldClassName)}>
        <Label htmlFor={`${idPrefix}-checkIn`}>
          {tx(startLabel ?? copy.formCheckIn)}
        </Label>
        <Input
          id={`${idPrefix}-checkIn`}
          type="date"
          min={today || undefined}
          value={checkIn}
          required={required}
          onChange={(e) => {
            const nextIn = e.target.value;
            const nextOut =
              nextIn && checkOut && checkOut <= nextIn
                ? addDaysISO(nextIn, 1)
                : checkOut;
            onChange({ checkIn: nextIn, checkOut: nextOut });
          }}
          className="shadow-none"
        />
      </div>
      <div className={cn("flex min-w-0 flex-col gap-1.5", fieldClassName)}>
        <Label htmlFor={`${idPrefix}-checkOut`} className="justify-between">
          <span>{tx(endLabel ?? copy.formCheckOut)}</span>
          {nights > 0 ? (
            <span className="text-xs font-normal text-[var(--jade)]">
              {nights} {nights === 1 ? tx(copy.night) : tx(copy.nights)}
            </span>
          ) : null}
        </Label>
        <Input
          id={`${idPrefix}-checkOut`}
          type="date"
          min={checkOutMin}
          value={checkOut}
          required={required}
          onChange={(e) => onChange({ checkIn, checkOut: e.target.value })}
          className="shadow-none"
        />
      </div>
    </div>
  );
}
