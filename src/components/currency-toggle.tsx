"use client";

import { useCurrency } from "@/components/currency-provider";
import { useLocale } from "@/components/locale-provider";
import type { DisplayCurrency } from "@/lib/currency";
import { useSiteConfig } from "@/components/site-config";
import { cn } from "@/lib/utils";

const ALL_OPTIONS: { code: DisplayCurrency; labelKey: "currencyUsd" | "currencyVnd" | "currencyMmk" }[] =
  [
    { code: "USD", labelKey: "currencyUsd" },
    { code: "VND", labelKey: "currencyVnd" },
    { code: "MMK", labelKey: "currencyMmk" },
  ];

export function CurrencyToggle({
  className,
  tone = "light",
  compact = false,
}: {
  className?: string;
  tone?: "light" | "hero";
  /** Single chip that cycles — for narrow mobile headers. */
  compact?: boolean;
}) {
  const { currency, setCurrency } = useCurrency();
  const { copy, tx } = useLocale();
  const enabled = useSiteConfig().currencies;
  const chosen = ALL_OPTIONS.filter((item) => Array.isArray(enabled) && enabled.includes(item.code));
  const OPTIONS = chosen.length ? chosen : ALL_OPTIONS;
  const hero = tone === "hero";
  const active = OPTIONS.find((item) => item.code === currency) ?? OPTIONS[0];

  function cycle() {
    const index = OPTIONS.findIndex((item) => item.code === currency);
    const next = OPTIONS[(index + 1) % OPTIONS.length];
    setCurrency(next.code);
  }

  if (OPTIONS.length < 2) return null;

  if (compact) {
    return (
      <button
        type="button"
        onClick={cycle}
        aria-label={`${tx(copy.currencyLabel)}: ${tx(copy[active.labelKey])}`}
        title={tx(copy.currencyLabel)}
        className={cn(
          "inline-flex h-8 min-w-[2.75rem] items-center justify-center rounded-full border px-2 text-[11px] font-semibold leading-none backdrop-blur-sm",
          hero
            ? "border-white/25 bg-white/15 text-white"
            : "border-[var(--ink-soft)]/15 bg-white/70 text-[var(--jade-deep)]",
          className,
        )}
      >
        {tx(copy[active.labelKey])}
      </button>
    );
  }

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
