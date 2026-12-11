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
        compact
          ? "min-h-[34vh] md:min-h-[42vh] xl:min-h-[40vh]"
          : "min-h-[40vh] md:min-h-[48vh] xl:min-h-[46vh]",
      )}
    >
      <Image
        src={image}
        alt={imageAlt}
        fill
        priority={!compact}
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,color-mix(in_oklab,var(--jade-deep)_72%,transparent)_0%,color-mix(in_oklab,var(--jade-deep)_42%,transparent)_42%,color-mix(in_oklab,var(--mist)_62%,transparent)_78%,var(--mist)_100%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_55%_at_50%_0%,transparent_35%,color-mix(in_oklab,var(--jade-deep)_28%,transparent)_100%)]" />
      <div
        className={cn(
          "relative mx-auto flex max-w-6xl flex-col justify-end px-4 pt-28 md:px-6 xl:max-w-7xl",
          compact
            ? "min-h-[34vh] pb-9 md:min-h-[42vh] md:pb-12 xl:min-h-[40vh]"
            : "min-h-[40vh] pb-11 md:min-h-[48vh] md:pb-14 xl:min-h-[46vh]",
        )}
      >
        <FadeIn>
          <p className="mb-2 text-xs font-semibold tracking-[0.18em] text-[var(--lantern)] uppercase md:mb-3">
            An Việt
          </p>
          <h1 className="max-w-2xl font-[family-name:var(--font-display),family-name:var(--font-myanmar)] text-[2rem] leading-[1.28] text-white [overflow-wrap:anywhere] [text-shadow:0_1px_12px_rgba(12,40,34,0.35)] md:max-w-3xl md:text-5xl md:leading-[1.1] xl:text-[3.25rem]">
            {title}
          </h1>
          <p className="mt-2.5 max-w-md text-sm leading-relaxed text-white/95 [text-shadow:0_1px_8px_rgba(12,40,34,0.28)] md:mt-3 md:max-w-xl md:text-lg">
            {support}
          </p>
        </FadeIn>
      </div>
    </section>
  );
}
