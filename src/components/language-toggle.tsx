"use client";

import { useLocale } from "@/components/locale-provider";
import type { Locale } from "@/lib/i18n";
import { useSiteConfig } from "@/components/site-config";
import { cn } from "@/lib/utils";

const ALL_OPTIONS: { code: Locale; label: string }[] = [
  { code: "en", label: "EN" },
  { code: "vi", label: "VI" },
  { code: "my", label: "MY" },
];

export function LanguageToggle({
  className,
  tone = "light",
  compact = false,
}: {
  className?: string;
  tone?: "light" | "hero";
  /** Single chip that cycles — for narrow mobile headers. */
  compact?: boolean;
}) {
  const { locale, setLocale, copy, tx } = useLocale();
  const enabled = useSiteConfig().languages;
  const chosen = ALL_OPTIONS.filter((item) => Array.isArray(enabled) && enabled.includes(item.code));
  const OPTIONS = chosen.length ? chosen : ALL_OPTIONS;
  const hero = tone === "hero";
  const active = OPTIONS.find((item) => item.code === locale) ?? OPTIONS[0];

  function cycle() {
    const index = OPTIONS.findIndex((item) => item.code === locale);
    const next = OPTIONS[(index + 1) % OPTIONS.length];
    setLocale(next.code);
  }

  if (OPTIONS.length < 2) return null;

  if (compact) {
    return (
      <button
        type="button"
        onClick={cycle}
        aria-label={`${tx(copy.language)}: ${active.label}`}
        title={tx(copy.language)}
        className={cn(
          "inline-flex h-8 min-w-[2.4rem] items-center justify-center rounded-full border px-2 text-[11px] font-semibold leading-none backdrop-blur-sm",
          hero
            ? "border-white/25 bg-white/15 text-white"
            : "border-[var(--ink-soft)]/15 bg-white/70 text-[var(--jade-deep)]",
          className,
        )}
      >
        {active.label}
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
      aria-label={tx(copy.language)}
    >
      {OPTIONS.map(({ code, label }) => (
        <button
          key={code}
          type="button"
          onClick={() => setLocale(code)}
          className={cn(
            "min-w-[1.9rem] rounded-full px-1.5 py-1 text-[11px] font-medium leading-none transition-colors sm:min-w-[2.25rem] sm:px-2 sm:text-xs",
            locale === code
              ? hero
                ? "bg-white text-[var(--jade-deep)]"
                : "bg-[var(--jade)] text-white"
              : hero
                ? "text-white/80 hover:text-white"
                : "text-[var(--ink-soft)] hover:text-[var(--ink)]",
          )}
        >
          {label}
        </button>
      ))}
    </div>
  );
}
