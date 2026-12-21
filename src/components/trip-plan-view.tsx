"use client";

import Link from "next/link";
import { MapPinned, Sparkles, UtensilsCrossed } from "lucide-react";
import { ItineraryTimeline } from "@/components/itinerary-timeline";
import { useLocale } from "@/components/locale-provider";
import { foodTipFor, stripDayPrefix } from "@/lib/itinerary-visuals";
import type { TripPlan, TripPlanDay } from "@/lib/types";

function withFoodTips(days: TripPlanDay[]): TripPlanDay[] {
  return days.map((day) => {
    const blocks = day.blocks ?? [];
    const context = [
      day.title?.en ?? "",
      ...blocks.map((b) => `${b.title?.en ?? ""} ${b.detail?.en ?? ""}`),
      day.suggestedTourSlug ?? "",
    ].join(" ");
    const tip = foodTipFor(context, day.day);

    return {
      ...day,
      title: {
        ...day.title,
        en: stripDayPrefix(day.title?.en ?? "", day.day),
        my: stripDayPrefix(day.title?.my ?? "", day.day),
        vi: day.title?.vi ? stripDayPrefix(day.title.vi, day.day) : day.title?.vi,
      },
      blocks: blocks.map((block) => {
        if (block.part !== "evening") return block;
        const detailEn = block.detail?.en ?? "";
        const alreadyFood =
          /cao lầu|pho|phở|seafood|banh|bánh|mi quang|mì quảng|restaurant|café|cafe|grill|dumpling|rolls|herb|kitchen/i.test(
            detailEn,
          );
        if (alreadyFood) return block;
        return {
          ...block,
          detail: {
            en: `${detailEn} 🍜 ${tip.en}`.trim(),
            my: `${block.detail?.my ?? ""} 🍜 ${tip.my}`.trim(),
            vi: block.detail?.vi ? `${block.detail.vi} 🍜 ${tip.en}`.trim() : `🍜 ${tip.en}`,
          },
        };
      }),
    };
  });
}

export function TripPlanView({
  plan,
  showBookCta = true,
}: {
  plan: TripPlan;
  showBookCta?: boolean;
}) {
  const { copy, tx } = useLocale();
  const days = withFoodTips(plan.days);

  const tourSlug = plan.days.find((d) => d.suggestedTourSlug)?.suggestedTourSlug;
  const staySlug = plan.days.find((d) => d.suggestedHomestaySlug)?.suggestedHomestaySlug;
  const bookingHref = tourSlug
    ? `/booking?for=tour:${tourSlug}`
    : staySlug
      ? `/booking?for=homestay:${staySlug}`
      : "/booking";

  return (
    <div className="space-y-6">
      <div>
        <p className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.14em] text-[var(--jade)] uppercase">
          <Sparkles className="size-3.5" aria-hidden />
          {tx(copy.planResult)}
        </p>
        <h2 className="mt-1 font-[family-name:var(--font-display),family-name:var(--font-myanmar)] text-2xl text-[var(--ink)] sm:text-3xl">
          {tx(plan.summary)}
        </h2>
        {plan.checkIn && plan.checkOut ? (
          <p className="mt-2 inline-flex flex-wrap items-center gap-2 text-sm text-[var(--ink-soft)]">
            <MapPinned className="size-3.5 shrink-0 text-[var(--jade)]" aria-hidden />
            <span>
              {plan.checkIn} → {plan.checkOut}
              {plan.guests ? ` · ${plan.guests} ${tx(copy.formGuests).toLowerCase()}` : ""}
            </span>
          </p>
        ) : null}
      </div>

      <p className="rounded-xl border border-[var(--ink-soft)]/10 bg-[var(--mist)]/55 px-4 py-3 text-sm text-[var(--ink-soft)]">
        <span className="font-medium text-[var(--ink)]">
          {tx(copy.planEstimate)} ${plan.estimatedUsd}
        </span>
        <span className="mx-2 text-[var(--ink-soft)]/40">·</span>
        {plan.source === "gemini" ? tx(copy.planSourceGemini) : tx(copy.planSourceSample)}
      </p>

      <p className="flex items-start gap-2 text-sm text-[var(--ink-soft)]">
        <UtensilsCrossed className="mt-0.5 size-4 shrink-0 text-[var(--lantern)]" aria-hidden />
        <span>{tx(copy.planFoodHint)}</span>
      </p>

      <ItineraryTimeline days={days} />

      {showBookCta ? (
        <Link
          href={bookingHref}
          className="inline-flex h-11 items-center justify-center rounded-full bg-[var(--jade)] px-5 text-sm font-medium text-white transition hover:bg-[var(--jade-deep)]"
        >
          {tx(copy.planBookCta)}
        </Link>
      ) : null}
    </div>
  );
}
