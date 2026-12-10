"use client";

import { useCurrency } from "@/components/currency-provider";
import { useLocale } from "@/components/locale-provider";
import { cn } from "@/lib/utils";

export function CurrencyToggle({
  className,
  tone = "light",
}: {
  className?: string;
  tone?: "light" | "hero";
}) {
  const { currency, setCurrency } = useCurrency();
  const { copy, tx } = useLocale();
  const hero = tone === "hero";

  return (
    <div
      className={cn(
        "inline-flex items-center rounded-full border p-0.5 backdrop-blur-sm",
        hero
          ? "border-white/25 bg-white/15"
          : "border-[var(--ink-soft)]/15 bg-white/70",
        className,
      )}
      role="group"
      aria-label={tx(copy.currencyLabel)}
    >
      <button
        type="button"
        onClick={() => setCurrency("USD")}
        className={cn(
          "min-w-[2.5rem] rounded-full px-2 py-1 text-xs font-medium leading-none transition-colors",
          currency === "USD"
            ? hero
              ? "bg-white text-[var(--jade-deep)]"
              : "bg-[var(--jade)] text-white"
            : hero
              ? "text-white/80 hover:text-white"
              : "text-[var(--ink-soft)] hover:text-[var(--ink)]",
        )}
      >
        {tx(copy.currencyUsd)}
      </button>
      <button
        type="button"
        onClick={() => setCurrency("VND")}
        className={cn(
          "min-w-[2.5rem] rounded-full px-2 py-1 text-xs font-medium leading-none transition-colors",
          currency === "VND"
            ? hero
              ? "bg-white text-[var(--jade-deep)]"
              : "bg-[var(--jade)] text-white"
            : hero
              ? "text-white/80 hover:text-white"
              : "text-[var(--ink-soft)] hover:text-[var(--ink)]",
        )}
      >
        {tx(copy.currencyVnd)}
      </button>
    </div>
  );
}