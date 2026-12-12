import type { ElementType, ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Shared horizontal shell — same max-width + padding as header/footer/heroes. */
export const avPageClass =
  "mx-auto w-full max-w-6xl px-4 md:px-6 xl:max-w-7xl";

/**
 * Soft rise after a photo PageHero — slight overlap, then real top air so
 * titles/content never sit under the fixed header or hero scrim band.
 */
export const avPagePullClass =
  "relative z-10 -mt-4 pt-8 pb-16 md:-mt-6 md:pt-10 md:pb-20";

/**
 * Clear the fixed header on pages without a photo hero.
 * Header is h-14 / md:h-[3.75rem]; keep ~2.5–3rem breathing room below it.
 */
export const avPagePadTopClass = "pt-32 pb-16 sm:pt-36 md:pt-40 md:pb-20";

/** First section under a full-bleed home hero (no PageHero pull). */
export const avPageAfterHeroClass = "pt-10 pb-8 md:pt-12 md:pb-10";

/**
 * Shared horizontal shell — same max-width + padding as header/footer/heroes.
 * Use `pull` after a photo PageHero; `padTop` on pages without a photo hero.
 */
export function PageContainer({
  children,
  className,
  as: Comp = "div",
  pull = false,
  padTop = false,
}: {
  children: ReactNode;
  className?: string;
  as?: ElementType;
  /** Overlap a photo hero with consistent negative margin + bottom padding */
  pull?: boolean;
  /** Clear the fixed header on non-hero pages */
  padTop?: boolean;
}) {
  return (
    <Comp
      className={cn(
        avPageClass,
        pull && avPagePullClass,
        padTop && avPagePadTopClass,
        className,
      )}
    >
      {children}
    </Comp>
  );
}
