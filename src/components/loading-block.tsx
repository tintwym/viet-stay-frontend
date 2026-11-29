"use client";

import { useLocale } from "@/components/locale-provider";

export function LoadingBlock() {
  const { locale } = useLocale();
  return (
    <p className="py-16 text-center text-sm text-[var(--ink-soft)]">
      {locale === "my" ? "ဖတ်နေသည်…" : "Loading…"}
    </p>
  );
}

export function ErrorBlock({ message }: { message: string }) {
  const { locale } = useLocale();
  return (
    <div className="mx-auto max-w-lg py-16 text-center">
      <p className="text-sm font-medium text-red-700">
        {locale === "my" ? "ဒေတာ မရရှိပါ" : "Could not load data"}
      </p>
      <p className="mt-2 text-xs text-[var(--ink-soft)]">{message}</p>
    </div>
  );
}
