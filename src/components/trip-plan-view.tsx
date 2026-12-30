"use client";

import { useState } from "react";
import Link from "next/link";
import { Download, MapPinned, Share2, Sparkles, UtensilsCrossed } from "lucide-react";
import { ItineraryTimeline } from "@/components/itinerary-timeline";
import { useLocale } from "@/components/locale-provider";
import { foodTipFor, stripDayPrefix } from "@/lib/itinerary-visuals";
import { bookingHrefFromQuote } from "@/lib/booking-query";
import { savePlanInquiry } from "@/lib/plan-inquiry";
import type { LocalizedString, TripPlan, TripPlanDay } from "@/lib/types";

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
            vi: block.detail?.vi ? `${block.detail.vi} 🍜 ${tip.vi}`.trim() : `🍜 ${tip.vi}`,
          },
        };
      }),
    };
  });
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/** Opens the browser print dialog for a clean itinerary page (Save as PDF). */
function printItinerary(title: string, body: string, lang: string) {
  document.getElementById("trip-plan-print")?.remove();
  const frame = document.createElement("iframe");
  frame.id = "trip-plan-print";
  frame.setAttribute("aria-hidden", "true");
  frame.style.cssText = "position:fixed;right:0;bottom:0;width:0;height:0;border:0;";
  document.body.appendChild(frame);
  const doc = frame.contentDocument;
  const win = frame.contentWindow;
  if (!doc || !win) {
    frame.remove();
    return;
  }
  doc.open();
  doc.write(`<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><title>${escapeHtml(title)}</title>
<style>body{font-family:system-ui,sans-serif;color:#1c2b27;margin:32px;line-height:1.5}h1{font-size:22px;margin:0 0 8px}h2{font-size:16px;margin:20px 0 6px;color:#1f5a4b}section{break-inside:avoid}p{margin:4px 0;font-size:13px}.meta{color:#5b6b66}</style>
</head><body>${body}</body></html>`);
  doc.close();
  win.focus();
  win.print();
}

export function TripPlanView({
  plan,
  showBookCta = true,
  onShareLink,
}: {
  plan: TripPlan;
  showBookCta?: boolean;
  /** When provided, Share uses a link instead of the itinerary text. */
  onShareLink?: () => Promise<void>;
}) {
  const { locale, copy, tx, txTitle } = useLocale();
  const [shareNote, setShareNote] = useState<string | null>(null);
  const days = withFoodTips(plan.days);

  const tourSlug = plan.days.find((d) => d.suggestedTourSlug)?.suggestedTourSlug;
  const staySlug = plan.days.find((d) => d.suggestedHomestaySlug)?.suggestedHomestaySlug;
  const baseHref = bookingHrefFromQuote({
    selection: tourSlug ? `tour:${tourSlug}` : staySlug ? `homestay:${staySlug}` : null,
    checkIn: plan.checkIn,
    checkOut: plan.checkOut,
    guests: plan.guests,
  });
  const bookingHref = `${baseHref}${baseHref.includes("?") ? "&" : "?"}interest=both&plan=${encodeURIComponent(plan.id)}`;

  const text = (value: LocalizedString | undefined) => (value ? tx(value) : "");
  const heading = (value: LocalizedString | undefined) => (value ? txTitle(value) : "");
  const dayLabel = (day: TripPlanDay) => `${tx(copy.planDayShort)} ${day.day}: ${heading(day.title)}`;
  const meta = [
    plan.checkIn && plan.checkOut ? `${plan.checkIn} → ${plan.checkOut}` : "",
    plan.guests ? `${plan.guests} ${tx(plan.guests === 1 ? copy.guestOne : copy.guestMany)}` : "",
    `${tx(copy.planEstimate)} $${plan.estimatedUsd}`,
  ]
    .filter(Boolean)
    .join(" · ");

  function inquiryNotes() {
    const lines = [`${tx(copy.planInquiryIntro)}: ${text(plan.summary)}`, ...days.map(dayLabel)];
    if (plan.notes) lines.push(plan.notes);
    return lines.join("\n");
  }

  function onDownload() {
    const body = [
      `<h1>${escapeHtml(text(plan.summary))}</h1>`,
      `<p class="meta">${escapeHtml(meta)}</p>`,
      ...days.map(
        (day) =>
          `<section><h2>${escapeHtml(dayLabel(day))}</h2>${(day.blocks ?? [])
            .map(
              (block) =>
                `<p><strong>${escapeHtml(tx(copy[block.part] ?? copy.morning))} · ${escapeHtml(heading(block.title))}</strong> — ${escapeHtml(text(block.detail))}</p>`,
            )
            .join("")}</section>`,
      ),
    ].join("");
    printItinerary(text(plan.summary), body, locale);
  }

  async function onShare() {
    setShareNote(null);
    if (onShareLink) {
      await onShareLink();
      return;
    }
    const content = [
      text(plan.summary),
      meta,
      ...days.map((day) =>
        [
          dayLabel(day),
          ...(day.blocks ?? []).map((block) => `• ${heading(block.title)} — ${text(block.detail)}`),
        ].join("\n"),
      ),
    ].join("\n\n");
    try {
      if (navigator.share) {
        try {
          await navigator.share({ title: text(plan.summary), text: content });
          return;
        } catch (error) {
          if (error instanceof DOMException && error.name === "AbortError") return;
        }
      }
      await navigator.clipboard.writeText(content);
      setShareNote(tx(copy.planCopied));
    } catch (error) {
      if (error instanceof DOMException && error.name === "AbortError") return;
      setShareNote(tx(copy.planShareFailed));
    }
  }

  const secondaryAction =
    "inline-flex h-11 items-center justify-center gap-2 rounded-full border border-[var(--jade)]/35 px-5 text-sm font-medium text-[var(--jade-deep)] transition hover:bg-[var(--mist)]";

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
              {plan.guests ? ` · ${plan.guests} ${tx(plan.guests === 1 ? copy.guestOne : copy.guestMany)}` : ""}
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

      <div className="flex flex-wrap gap-3">
        {showBookCta ? (
          <Link
            href={bookingHref}
            onClick={() => savePlanInquiry(plan.id, inquiryNotes())}
            className="inline-flex h-11 items-center justify-center rounded-full bg-[var(--jade)] px-5 text-sm font-medium text-white transition hover:bg-[var(--jade-deep)]"
          >
            {tx(copy.planBookCta)}
          </Link>
        ) : null}
        <button type="button" onClick={onDownload} className={secondaryAction}>
          <Download className="size-4" aria-hidden />
          {tx(copy.planDownload)}
        </button>
        <button type="button" onClick={() => void onShare()} className={secondaryAction}>
          <Share2 className="size-4" aria-hidden />
          {tx(onShareLink ? copy.accountSharePlan : copy.planShare)}
        </button>
      </div>
      {shareNote ? (
        <p role="status" className="text-xs text-[var(--ink-soft)]">
          {shareNote}
        </p>
      ) : null}
    </div>
  );
}
