"use client";

import Image from "next/image";
import { FadeIn } from "@/components/fade-in";
import { cn } from "@/lib/utils";

export function PageHero({
  title,
  support,
  image,
  imageAlt,
  compact = false,
}: {
  title: string;
  support: string;
  image: string;
  imageAlt: string;
  compact?: boolean;
}) {
  return (
    <section
      className={cn(
        "relative overflow-hidden",
        compact ? "min-h-[36vh] sm:min-h-[40vh]" : "min-h-[42vh] sm:min-h-[46vh]",
      )}
    >
      <Image
        src={image}
        alt={imageAlt}
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,color-mix(in_oklab,var(--jade-deep)_72%,transparent)_0%,color-mix(in_oklab,var(--jade-deep)_42%,transparent)_42%,color-mix(in_oklab,var(--mist)_62%,transparent)_78%,var(--mist)_100%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_55%_at_50%_0%,transparent_35%,color-mix(in_oklab,var(--jade-deep)_28%,transparent)_100%)]" />
      <div
        className={cn(
          "relative mx-auto flex max-w-6xl flex-col justify-end px-4 pt-28 sm:px-6",
          compact
            ? "min-h-[36vh] pb-10 sm:min-h-[40vh] sm:pb-12"
            : "min-h-[42vh] pb-12 sm:min-h-[46vh] sm:pb-14",
        )}
      >
        <FadeIn>
          <p className="mb-3 text-xs font-semibold tracking-[0.18em] text-[var(--lantern)] uppercase">
            An Việt
          </p>
          <h1 className="max-w-2xl font-[family-name:var(--font-display),family-name:var(--font-myanmar)] text-4xl leading-[1.1] text-white [text-shadow:0_1px_12px_rgba(12,40,34,0.35)] sm:text-5xl">
            {title}
          </h1>
          <p className="mt-3 max-w-xl text-base text-white/95 [text-shadow:0_1px_8px_rgba(12,40,34,0.28)] sm:text-lg">
            {support}
          </p>
        </FadeIn>
      </div>
    </section>
  );
}
