"use client";

import { useLocale } from "@/components/locale-provider";
import { useFormatPrice } from "@/components/currency-provider";
import type { StayPriceEstimate } from "@/lib/stay-pricing";

export function StayPriceBreakdown({
  estimate,
  compact = false,
}: {
  estimate: StayPriceEstimate;
  compact?: boolean;
}) {
  const { copy, tx } = useLocale();
  const formatPrice = useFormatPrice();
  const nightsLabel = `${estimate.nights} ${
    estimate.nights === 1 ? tx(copy.night) : tx(copy.nights)
  }`;

  const rowClass = compact
    ? "flex items-baseline justify-between gap-3 text-sm"
    : "flex items-baseline justify-between gap-3 text-sm text-[var(--ink-soft)]";

  return (
    <div className={compact ? "space-y-1.5" : "space-y-2"}>
      {!compact ? (
        <p className="text-xs text-[var(--ink-soft)]">{tx(copy.priceBreakdownHint)}</p>
      ) : null}
      <div className={rowClass}>
        <span>
          {formatPrice(estimate.nightlyUsd)} × {nightsLabel}
        </span>
        <span className="font-medium text-[var(--ink)]">
          {formatPrice(estimate.lodgingUsd)}
        </span>
      </div>
      <div className={rowClass}>
        <span>{tx(copy.priceCleaningFee)}</span>
        <span className="font-medium text-[var(--ink)]">
          {formatPrice(estimate.cleaningFeeUsd)}
        </span>
      </div>
      <div className={rowClass}>
        <span>{tx(copy.priceServiceFee)}</span>
        <span className="font-medium text-[var(--ink)]">
          {formatPrice(estimate.serviceFeeUsd)}
        </span>
      </div>
      <div className={rowClass}>
        <span>{tx(copy.priceTax)}</span>
        <span className="font-medium text-[var(--ink)]">
          {formatPrice(estimate.taxUsd)}
        </span>
      </div>
      <div
        className={
          compact
            ? "flex items-baseline justify-between gap-3 border-t border-[var(--ink-soft)]/12 pt-2 text-sm font-semibold text-[var(--ink)]"
            : "flex items-baseline justify-between gap-3 border-t border-[var(--ink-soft)]/12 pt-2 text-sm font-semibold text-[var(--ink)]"
        }
      >
        <span>{tx(copy.priceTotalInquiry)}</span>
        <span>{formatPrice(estimate.totalUsd)}</span>
      </div>
      {!compact ? (
        <p className="text-xs text-[var(--ink-soft)]">{tx(copy.fxDisclaimer)}</p>
      ) : null}
    </div>
  );
}