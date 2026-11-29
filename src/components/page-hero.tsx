"use client";

import Image from "next/image";
import { FadeIn } from "@/components/fade-in";

export function PageHero({
  title,
  support,
  image,
  imageAlt,
}: {
  title: string;
  support: string;
  image: string;
  imageAlt: string;
}) {
  return (
    <section className="relative min-h-[48vh] overflow-hidden sm:min-h-[52vh]">
      <Image
        src={image}
        alt={imageAlt}
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[var(--jade-deep)]/55 via-[var(--jade-deep)]/35 to-[var(--mist)]" />
      <div className="relative mx-auto flex min-h-[48vh] max-w-6xl flex-col justify-end px-4 pb-12 pt-28 sm:min-h-[52vh] sm:px-6 sm:pb-16">
        <FadeIn>
          <h1 className="max-w-2xl font-[family-name:var(--font-display)] text-4xl leading-[1.1] text-white sm:text-5xl">
            {title}
          </h1>
          <p className="mt-3 max-w-xl text-base text-white/85 sm:text-lg">
            {support}
          </p>
        </FadeIn>
      </div>
    </section>
  );
}
