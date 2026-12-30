"use client";

import Image from "@/components/catalog-image";
import Link from "next/link";
import { useFormatPrice } from "@/components/currency-provider";
import { useLocale } from "@/components/locale-provider";
import { SaveButton } from "@/components/save-button";
import type { TravelPackage } from "@/lib/types";

export function PackageCard({ pkg }: { pkg: TravelPackage }) {
  const { copy, tx, txTitle } = useLocale();
  const formatPrice = useFormatPrice();

  return (
    <div className="relative">
      <Link
        href={`/packages/${pkg.slug}`}
        className="group block overflow-hidden rounded-2xl outline-none transition-transform duration-200 hover:-translate-y-0.5 focus-visible:ring-2 focus-visible:ring-[var(--jade)] motion-reduce:transition-none motion-reduce:hover:translate-y-0"
      >
        <div className="relative aspect-[4/3] overflow-hidden">
          <Image
            src={pkg.image}
            alt={tx(pkg.imageAlt)}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover transition-transform duration-[400ms] group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
          />
          <div className="av-photo-card-scrim absolute inset-0" />
          <div className="absolute top-4 left-4 z-[1] inline-flex h-7 items-center rounded-full border border-white/35 bg-[var(--jade-deep)]/70 px-3 text-[10px] font-semibold tracking-[0.16em] text-white uppercase shadow-[0_6px_16px_-8px_rgba(8,28,24,0.65)] backdrop-blur-[2px]">
            {tx(copy.packageCombo)}
          </div>
          <div className="av-photo-card-copy absolute inset-x-0 bottom-0 px-4 pt-12 pb-4">
            <p className="av-photo-card-meta text-xs font-semibold tracking-wide uppercase">
              {tx(pkg.region)}
              <span className="font-medium opacity-90">
                {" "}
                · {pkg.daysHint}{" "}
                {tx(pkg.daysHint === 1 ? copy.dayOne : copy.days)} · {pkg.nightsHint}{" "}
                {tx(pkg.nightsHint === 1 ? copy.nightOne : copy.nights)}
              </span>
            </p>
            <h3 className="mt-1 font-[family-name:var(--font-display),family-name:var(--font-myanmar)] text-2xl leading-tight [overflow-wrap:anywhere]">
              {txTitle(pkg.title)}
            </h3>
            <p className="av-photo-card-muted mt-2 line-clamp-2 text-sm leading-relaxed">
              {tx(pkg.summary)}
            </p>
            <p className="mt-3 text-sm font-semibold text-[var(--lantern-on-dark)] [text-shadow:0_1px_2px_rgba(8,28,24,0.75)]">
              {tx(copy.from)} {formatPrice(pkg.priceFromUsd)}
              <span className="av-photo-card-muted font-medium">
                {tx(copy.perPerson)}
              </span>
            </p>
          </div>
        </div>
      </Link>
      <SaveButton
        itemKey={`package:${pkg.slug}`}
        label={txTitle(pkg.title)}
        className="absolute top-3 right-3"
      />
    </div>
  );
}
