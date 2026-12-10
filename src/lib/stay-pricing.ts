export type StayPriceEstimate = {
  nightlyUsd: number;
  nights: number;
  lodgingUsd: number;
  cleaningFeeUsd: number;
  serviceFeeUsd: number;
  taxUsd: number;
  totalUsd: number;
};

const CLEANING_FEE_USD = 25;
const SERVICE_FEE_RATE = 0.12;
const TAX_RATE = 0.08;

/** Indicative inquiry estimate — not a checkout total. */
export function estimateStayPrice(
  nightlyUsd: number,
  nights: number,
): StayPriceEstimate | null {
  if (nights <= 0 || nightlyUsd <= 0) return null;
  const lodgingUsd = nightlyUsd * nights;
  const cleaningFeeUsd = CLEANING_FEE_USD;
  const serviceFeeUsd = Math.round(lodgingUsd * SERVICE_FEE_RATE);
  const subtotal = lodgingUsd + cleaningFeeUsd + serviceFeeUsd;
  const taxUsd = Math.round(subtotal * TAX_RATE);
  const totalUsd = subtotal + taxUsd;
  return {
    nightlyUsd,
    nights,
    lodgingUsd,
    cleaningFeeUsd,
    serviceFeeUsd,
    taxUsd,
    totalUsd,
  };
}