"use client";

import { Minus, Plus } from "lucide-react";
import { useLocale } from "@/components/locale-provider";
import { cn } from "@/lib/utils";

export function GuestStepper({
  id,
  value,
  onChange,
  min = 1,
  max = 20,
  className,
}: {
  id?: string;
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  className?: string;
}) {
  const { copy, tx } = useLocale();
  const clamped = Math.min(max, Math.max(min, value || min));
  const unit = clamped === 1 ? copy.guestOne : copy.guestMany;

  const buttonClass =
    "flex size-10 shrink-0 items-center justify-center rounded-full bg-[var(--jade)]/10 text-[var(--jade-deep)] transition-colors hover:bg-[var(--jade)]/18 active:scale-[0.97] disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:bg-[var(--jade)]/10 md:size-9";

  return (
    <div
      className={cn(
        "flex w-full min-w-0 items-center justify-between gap-3 py-1",
        className,
      )}
    >
      <button
        type="button"
        className={buttonClass}
        onClick={() => onChange(clamped - 1)}
        disabled={clamped <= min}
        aria-label={tx(copy.fewerGuests)}
      >
        <Minus className="size-4" strokeWidth={2.25} aria-hidden />
      </button>
      <output
        id={id}
        aria-live="polite"
        className="min-w-[4.5rem] text-center tabular-nums"
      >
        <span className="block text-xl font-semibold tracking-tight text-[var(--ink)] md:text-lg">
          {clamped}
        </span>
        <span className="block text-xs text-[var(--ink-soft)]">{tx(unit)}</span>
      </output>
      <button
        type="button"
        className={buttonClass}
        onClick={() => onChange(clamped + 1)}
        disabled={clamped >= max}
        aria-label={tx(copy.moreGuests)}
      >
        <Plus className="size-4" strokeWidth={2.25} aria-hidden />
      </button>
    </div>
  );
}
