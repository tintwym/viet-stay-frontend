"use client";

import Image from "next/image";
import { useLocale } from "@/components/locale-provider";
import {
  itineraryIconFor,
  itineraryImageFor,
  stripDayPrefix,
} from "@/lib/itinerary-visuals";
import { titleCaseEn } from "@/lib/title-case";
import type { TourDay } from "@/lib/types";
import { cn } from "@/lib/utils";

const partLabel = {
  morning: "morning",
  afternoon: "afternoon",
  evening: "evening",
} as const;

const partEmoji = {
  morning: "☀️",
  afternoon: "🌿",
  evening: "🌙",
} as const;

export function ItineraryTimeline({
  days,
  showImages = true,
}: {
  days: TourDay[];
  showImages?: boolean;
}) {
  const { locale, copy, tx, txTitle } = useLocale();

  return (
    <ol className="space-y-10">
      {days.map((day, index) => {
        const blocks = day.blocks ?? [];
        const rawTitle = tx(day.title);
        const stripped = stripDayPrefix(rawTitle, day.day);
        const title = locale === "en" ? titleCaseEn(stripped) : stripped;
        const DayIcon = itineraryIconFor(
          `${rawTitle} ${blocks.map((b) => b.title?.en ?? "").join(" ")}`,
        );
        const imageSrc = showImages
          ? itineraryImageFor(
              `${rawTitle} ${blocks.map((b) => `${b.title?.en ?? ""} ${b.detail?.en ?? ""}`).join(" ")}`,
            )
          : null;

        return (
          <li
            key={day.day}
            className="animate-day-in relative grid gap-4 sm:grid-cols-[7rem_1fr] sm:gap-8"
            style={{ animationDelay: `${index * 90}ms` }}
          >
            <div className="flex items-start gap-3 sm:flex-col sm:items-start sm:gap-2">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-2xl bg-[var(--jade)]/10 text-[var(--jade-deep)] ring-1 ring-[var(--jade)]/20">
                <DayIcon className="size-5" aria-hidden />
              </span>
              <div>
                <p className="text-xs font-semibold tracking-[0.14em] text-[var(--jade)] uppercase">
                  {tx(copy.planDay)} {day.day}
                </p>
                <h3 className="mt-1 font-[family-name:var(--font-display),family-name:var(--font-myanmar)] text-xl leading-snug text-[var(--ink)] sm:text-2xl">
                  {title}
                </h3>
              </div>
            </div>

            <div className="space-y-4">
              {imageSrc ? (
                <div className="relative aspect-[16/7] max-w-xl overflow-hidden rounded-2xl">
                  <Image
                    src={imageSrc}
                    alt=""
                    fill
                    sizes="(max-width: 768px) 100vw, 36rem"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/25 to-transparent" />
                </div>
              ) : null}

              <div className="space-y-3">
                {blocks.map((block) => {
                  const BlockIcon = itineraryIconFor(
                    `${block.title?.en ?? ""} ${block.detail?.en ?? ""}`,
                  );
                  return (
                    <div
                      key={`${day.day}-${block.part}-${block.title?.en ?? block.title?.my ?? "block"}`}
                      className="grid gap-2 border-b border-[var(--ink-soft)]/10 pb-3 last:border-0 sm:grid-cols-[7.5rem_1fr] sm:gap-4"
                    >
                      <span
                        className={cn(
                          "inline-flex items-center gap-1.5 text-xs font-medium tracking-wide uppercase",
                          block.part === "morning" && "text-[var(--lagoon)]",
                          block.part === "afternoon" && "text-[var(--jade)]",
                          block.part === "evening" && "text-[var(--lantern)]",
                        )}
                      >
                        <span aria-hidden>{partEmoji[block.part]}</span>
                        {tx(copy[partLabel[block.part]])}
                      </span>
                      <div className="flex gap-3">
                        <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-xl bg-[var(--mist)] text-[var(--jade-deep)]">
                          <BlockIcon className="size-3.5" aria-hidden />
                        </span>
                        <div className="min-w-0">
                          <p className="font-medium text-[var(--ink)]">{txTitle(block.title)}</p>
                          <p className="mt-0.5 text-sm leading-relaxed text-[var(--ink-soft)]">
                            {tx(block.detail)}
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
