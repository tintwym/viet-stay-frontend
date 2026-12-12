"use client";

import { useCurrency } from "@/components/currency-provider";
import { useLocale } from "@/components/locale-provider";
import type { DisplayCurrency } from "@/lib/currency";
import { cn } from "@/lib/utils";

const OPTIONS: { code: DisplayCurrency; labelKey: "currencyUsd" | "currencyVnd" | "currencyMmk" }[] =
  [
    { code: "USD", labelKey: "currencyUsd" },
    { code: "VND", labelKey: "currencyVnd" },
    { code: "MMK", labelKey: "currencyMmk" },
  ];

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
      {OPTIONS.map(({ code, labelKey }) => (
        <button
          key={code}
          type="button"
          onClick={() => setCurrency(code)}
          className={cn(
            "min-w-[2.1rem] rounded-full px-1.5 py-1 text-[11px] font-medium leading-none transition-colors sm:min-w-[2.5rem] sm:px-2 sm:text-xs",
            currency === code
              ? hero
                ? "bg-white text-[var(--jade-deep)]"
                : "bg-[var(--jade)] text-white"
              : hero
                ? "text-white/80 hover:text-white"
                : "text-[var(--ink-soft)] hover:text-[var(--ink)]",
          )}
        >
          {tx(copy[labelKey])}
        </button>
      ))}
    </div>
  );
}
