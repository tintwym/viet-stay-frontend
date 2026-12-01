"use client";

import { useLocale } from "@/components/locale-provider";
import type { TourDay } from "@/lib/types";
import { cn } from "@/lib/utils";

const partLabel = {
  morning: "morning",
  afternoon: "afternoon",
  evening: "evening",
} as const;

export function ItineraryTimeline({ days }: { days: TourDay[] }) {
  const { copy, tx } = useLocale();

  return (
    <ol className="space-y-8">
      {days.map((day, index) => (
        <li
          key={day.day}
          className="animate-day-in relative grid gap-4 border-l-2 border-[var(--jade)]/25 pl-6 sm:grid-cols-[7rem_1fr] sm:gap-8"
          style={{ animationDelay: `${index * 90}ms` }}
        >
          <div className="absolute top-1.5 -left-[9px] size-4 rounded-full border-2 border-[var(--jade)] bg-[var(--mist)]" />
          <div>
            <p className="text-xs font-semibold tracking-[0.14em] text-[var(--jade)] uppercase">
              {tx(copy.planDay)} {day.day}
            </p>
            <h3 className="mt-1 font-[family-name:var(--font-display),family-name:var(--font-myanmar)] text-xl text-[var(--ink)] sm:text-2xl">
              {tx(day.title)}
            </h3>
          </div>
          <div className="space-y-3">
            {day.blocks.map((block) => (
              <div
                key={`${day.day}-${block.part}-${block.title.en}`}
                className="grid gap-1 border-b border-[var(--ink-soft)]/10 pb-3 last:border-0 sm:grid-cols-[6.5rem_1fr]"
              >
                <span
                  className={cn(
                    "text-xs font-medium tracking-wide uppercase",
                    block.part === "morning" && "text-[var(--lagoon)]",
                    block.part === "afternoon" && "text-[var(--jade)]",
                    block.part === "evening" && "text-[var(--lantern)]",
                  )}
                >
                  {tx(copy[partLabel[block.part]])}
                </span>
                <div>
                  <p className="font-medium text-[var(--ink)]">{tx(block.title)}</p>
                  <p className="mt-0.5 text-sm leading-relaxed text-[var(--ink-soft)]">
                    {tx(block.detail)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </li>
      ))}
    </ol>
  );
}
