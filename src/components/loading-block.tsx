"use client";

import { useLocale } from "@/components/locale-provider";
import { Button } from "@/components/ui/button";

export function LoadingBlock() {
  const { locale } = useLocale();
  return (
    <p className="py-16 text-center text-sm text-[var(--ink-soft)]">
      {locale === "my" ? "ဖတ်နေသည်…" : "Loading…"}
    </p>
  );
}

export function ErrorBlock({
  message,
  onRetry,
}: {
  message: string;
  onRetry?: () => void;
}) {
  const { locale } = useLocale();
  return (
    <div className="mx-auto max-w-lg py-16 text-center">
      <p className="text-sm font-medium text-red-700">
        {locale === "my" ? "ဒေတာ မရရှိပါ" : "Could not load data"}
      </p>
      <p className="mt-2 text-xs text-[var(--ink-soft)]">{message}</p>
      <p className="mt-2 text-xs text-[var(--ink-soft)]">
        {locale === "my"
          ? "Backend API (port 4851) ဖွင့်ထားကြောင်း စစ်ပါ။"
          : "Check that the backend API is running on port 4851."}
      </p>
      {onRetry ? (
        <Button
          type="button"
          variant="outline"
          className="mt-4 rounded-full"
          onClick={onRetry}
        >
          {locale === "my" ? "ပြန်ကြိုးစားရန်" : "Retry"}
        </Button>
      ) : null}
    </div>
  );
}

export function SampleDataNote() {
  const { locale } = useLocale();
  return (
    <p className="rounded-full border border-[var(--jade)]/20 bg-[var(--jade)]/8 px-3 py-1 text-xs text-[var(--jade-deep)]">
      {locale === "my"
        ? "နမူနာဒေတာ · database မချိတ်ရသေး"
        : "Sample data · no database yet"}
    </p>
  );
}
