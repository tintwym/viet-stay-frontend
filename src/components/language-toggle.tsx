"use client";

import { useLocale } from "@/components/locale-provider";
import { cn } from "@/lib/utils";

export function LanguageToggle({
  className,
  tone = "light",
}: {
  className?: string;
  tone?: "light" | "hero";
}) {
  const { locale, setLocale, copy, tx } = useLocale();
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
      aria-label={tx(copy.language)}
    >
      <button
        type="button"
        onClick={() => setLocale("en")}
        className={cn(
          "min-w-[2.25rem] rounded-full px-2.5 py-1 text-xs font-medium leading-none transition-colors",
          locale === "en"
            ? hero
              ? "bg-white text-[var(--jade-deep)]"
              : "bg-[var(--jade)] text-white"
            : hero
              ? "text-white/80 hover:text-white"
              : "text-[var(--ink-soft)] hover:text-[var(--ink)]",
        )}
      >
        EN
      </button>
      <button
        type="button"
        onClick={() => setLocale("vi")}
        className={cn(
          "min-w-[2rem] rounded-full px-2 py-1 text-xs font-medium leading-none transition-colors",
          locale === "vi"
            ? hero
              ? "bg-white text-[var(--jade-deep)]"
              : "bg-[var(--jade)] text-white"
            : hero
              ? "text-white/80 hover:text-white"
              : "text-[var(--ink-soft)] hover:text-[var(--ink)]",
        )}
      >
        VI
      </button>
      <button
        type="button"
        onClick={() => setLocale("my")}
        className={cn(
          "min-w-[2.5rem] rounded-full px-2 py-1 text-xs font-medium leading-none transition-colors",
          locale === "my"
            ? hero
              ? "bg-white text-[var(--jade-deep)]"
              : "bg-[var(--jade)] text-white"
            : hero
              ? "text-white/80 hover:text-white"
              : "text-[var(--ink-soft)] hover:text-[var(--ink)]",
        )}
      >
        မြန်
      </button>
    </div>
  );
}
