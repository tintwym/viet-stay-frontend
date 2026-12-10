"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useLocale } from "@/components/locale-provider";
import { Button } from "@/components/ui/button";

export function LoadingBlock({ wakingAfterMs = 3_500 }: { wakingAfterMs?: number }) {
  const { copy, tx } = useLocale();
  const [waking, setWaking] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setWaking(true), wakingAfterMs);
    return () => window.clearTimeout(timer);
  }, [wakingAfterMs]);

  return (
    <div className="mt-8" role="status" aria-live="polite" aria-busy="true">
      <div className="mb-6 flex flex-col items-center justify-center gap-3 py-6">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/brand/mark.png"
          alt=""
          width={48}
          height={48}
          className="animate-brand-pulse object-contain opacity-90"
        />
        <p className="text-sm text-[var(--ink-soft)]">
          {waking ? tx(copy.loadStatusWaking) : tx(copy.loadStatus)}
        </p>
      </div>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3" aria-hidden>
        {Array.from({ length: 3 }).map((_, index) => (
          <div
            key={index}
            className="overflow-hidden rounded-2xl border border-[var(--ink-soft)]/8 bg-white/80"
          >
            <div className="aspect-[4/3] animate-pulse bg-[var(--jade)]/10" />
          </div>
        ))}
      </div>
    </div>
  );
}

export function ErrorBlock({
  onRetry,
}: {
  message?: string;
  onRetry?: () => void;
}) {
  const { copy, tx } = useLocale();
  return (
    <div className="mx-auto mt-8 max-w-md rounded-3xl border border-[var(--ink-soft)]/10 bg-white/85 px-6 py-10 text-center shadow-sm">
      <p className="font-[family-name:var(--font-display),family-name:var(--font-myanmar)] text-xl text-[var(--ink)]">
        {tx(copy.loadErrorTitle)}
      </p>
      <p className="mt-2 text-sm text-[var(--ink-soft)]">
        {tx(copy.loadErrorHint)}
      </p>
      {onRetry ? (
        <Button
          type="button"
          variant="marketing"
          size="pill"
          className="mt-5"
          onClick={onRetry}
        >
          {tx(copy.retry)}
        </Button>
      ) : null}
    </div>
  );
}

export function NotFoundBlock({
  backHref,
  backLabel,
}: {
  backHref: string;
  backLabel: string;
}) {
  const { copy, tx } = useLocale();
  return (
    <div className="mx-auto mt-8 max-w-md rounded-3xl border border-[var(--ink-soft)]/10 bg-white/85 px-6 py-10 text-center shadow-sm">
      <p className="text-xs font-semibold tracking-[0.2em] text-[var(--lantern)] uppercase">
        404
      </p>
      <h1 className="mt-2 font-[family-name:var(--font-display),family-name:var(--font-myanmar)] text-2xl text-[var(--ink)]">
        {tx(copy.notFound)}
      </h1>
      <p className="mt-2 text-sm text-[var(--ink-soft)]">
        {tx(copy.notFoundBody)}
      </p>
      <Link
        href={backHref}
        className="mt-5 inline-flex h-11 items-center rounded-full bg-[var(--jade)] px-6 text-sm font-medium text-white shadow-[0_12px_28px_-18px_rgba(18,63,54,0.55)] hover:bg-[var(--jade-deep)]"
      >
        ← {backLabel}
      </Link>
    </div>
  );
}
