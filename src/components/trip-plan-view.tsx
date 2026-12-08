"use client";

import Link from "next/link";
import { ItineraryTimeline } from "@/components/itinerary-timeline";
import { useLocale } from "@/components/locale-provider";
import type { TripPlan } from "@/lib/types";

export function TripPlanView({
  plan,
  showBookCta = true,
}: {
  plan: TripPlan;
  showBookCta?: boolean;
}) {
  const { copy, tx } = useLocale();

  const bookingHref = `/booking?for=${
    plan.days.find((d) => d.suggestedTourSlug)?.suggestedTourSlug
      ? `tour:${plan.days.find((d) => d.suggestedTourSlug)?.suggestedTourSlug}`
      : plan.days.find((d) => d.suggestedHomestaySlug)?.suggestedHomestaySlug
        ? `homestay:${plan.days.find((d) => d.suggestedHomestaySlug)?.suggestedHomestaySlug}`
        : ""
  }`;

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-semibold tracking-[0.14em] text-[var(--jade)] uppercase">
          {tx(copy.planResult)}
        </p>
        <h2 className="mt-1 font-[family-name:var(--font-display),family-name:var(--font-myanmar)] text-2xl text-[var(--ink)] sm:text-3xl">
          {tx(plan.summary)}
        </h2>
        {plan.checkIn && plan.checkOut ? (
          <p className="mt-2 text-sm text-[var(--ink-soft)]">
            {plan.checkIn} → {plan.checkOut}
            {plan.guests ? ` · ${plan.guests} ${tx(copy.formGuests).toLowerCase()}` : ""}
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

      <ItineraryTimeline days={plan.days} />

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