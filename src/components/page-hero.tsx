"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { FadeIn } from "@/components/fade-in";
import { useLocale } from "@/components/locale-provider";
import { avPageClass } from "@/components/page-container";
import { cn } from "@/lib/utils";

export function PageHero({
  title,
  support,
  image,
  imageAlt,
  compact = false,
  homeHref = "/",
  homeLabel,
}: {
  title: string;
  support: string;
  image: string;
  imageAlt: string;
  compact?: boolean;
  /** Back-to-home control in the hero (default: Home). Pass null to hide. */
  homeHref?: string | null;
  homeLabel?: string;
}) {
  const { copy, tx } = useLocale();
  const label = homeLabel ?? tx(copy.backToHome);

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
        className="animate-hero-kenburns object-cover"
      />
      <div className="av-hero-scrim absolute inset-0" />
      <div className="av-hero-scrim-edge absolute inset-0" />
      <div
        className={cn(
          avPageClass,
          "relative flex flex-col justify-end pt-36 md:pt-40",
          compact
            ? "min-h-[34vh] pb-12 md:min-h-[42vh] md:pb-14 xl:min-h-[40vh]"
            : "min-h-[42vh] pb-14 md:min-h-[50vh] md:pb-16 xl:min-h-[48vh]",
        )}
      >
        <FadeIn>
          {homeHref ? (
            <Link
              href={homeHref}
              className="av-hero-support mb-3 inline-flex items-center gap-1.5 text-sm font-medium text-white/90 underline-offset-4 hover:text-white hover:underline"
            >
              <ArrowLeft className="size-4" aria-hidden />
              {label}
            </Link>
          ) : null}
          <h1 className="av-hero-title max-w-2xl font-[family-name:var(--font-display),family-name:var(--font-myanmar)] text-[2rem] leading-[1.28] [overflow-wrap:anywhere] md:max-w-3xl md:text-5xl md:leading-[1.1] xl:text-[3.25rem]">
            {title}
          </h1>
          <p className="av-hero-support mt-2.5 max-w-md text-sm leading-relaxed md:mt-3 md:max-w-xl md:text-lg">
            {support}
          </p>
        </FadeIn>
      </div>
    </section>
  );
}
