"use client";

import { useLocale } from "@/components/locale-provider";
import { Button } from "@/components/ui/button";

export function LoadingBlock() {
  return (
    <div
      className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
      aria-hidden
    >
      {Array.from({ length: 3 }).map((_, index) => (
        <div
          key={index}
          className="overflow-hidden rounded-2xl bg-white/70 shadow-sm"
        >
          <div className="aspect-[4/3] animate-pulse bg-[var(--jade)]/10" />
        </div>
      ))}
      <span className="sr-only">Loading…</span>
    </div>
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
