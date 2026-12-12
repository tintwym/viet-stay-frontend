"use client";

import Link from "next/link";
import { avPageClass } from "@/components/page-container";
import { cn } from "@/lib/utils";

type Props = {
  title: string;
  meta?: string;
  href: string;
  ctaLabel: string;
  className?: string;
};

/** Single primary mobile sticky bar — pairs with tab-bar hide on detail routes. */
export function MobileStickyCta({ title, meta, href, ctaLabel, className }: Props) {
  return (
    <>
      <div
        className="h-[calc(4.25rem+env(safe-area-inset-bottom))] shrink-0 md:hidden"
        aria-hidden
      />
      <div
        className={cn(
          "fixed inset-x-0 bottom-0 z-30 border-t border-[var(--ink-soft)]/15 bg-white py-3 shadow-[0_-12px_40px_-20px_rgba(18,63,54,0.28)] md:hidden pb-[max(0.75rem,env(safe-area-inset-bottom))]",
          className,
        )}
      >
        <div className={cn(avPageClass, "flex items-center gap-3")}>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-semibold leading-snug text-[var(--ink)] [overflow-wrap:anywhere]">
              {title}
            </p>
            {meta ? (
              <p className="truncate text-xs leading-relaxed text-[var(--ink-soft)]">{meta}</p>
            ) : null}
          </div>
          <Link
            href={href}
            className="inline-flex h-11 shrink-0 items-center justify-center rounded-full bg-[var(--jade)] px-4 text-sm font-medium text-white transition hover:bg-[var(--jade-deep)] sm:px-5"
          >
            {ctaLabel}
          </Link>
        </div>
      </div>
    </>
  );
}
