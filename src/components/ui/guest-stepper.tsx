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
    "flex size-9 shrink-0 items-center justify-center rounded-full border border-[var(--ink-soft)]/20 text-[var(--jade-deep)] transition-colors hover:border-[var(--jade)]/45 hover:bg-[var(--jade)]/8 disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:bg-transparent";

  return (
    <div
      className={cn(
        "flex h-11 w-full min-w-0 items-center justify-between gap-2 rounded-xl border border-[var(--ink-soft)]/18 bg-white/92 px-1",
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
        <Minus className="size-4" aria-hidden />
      </button>
      <output
        id={id}
        aria-live="polite"
        className="min-w-0 truncate text-center text-base text-[var(--ink)] md:text-sm"
      >
        {clamped} {tx(unit)}
      </output>
      <button
        type="button"
        className={buttonClass}
        onClick={() => onChange(clamped + 1)}
        disabled={clamped >= max}
        aria-label={tx(copy.moreGuests)}
      >
        <Plus className="size-4" aria-hidden />
      </button>
    </div>
  );
}
