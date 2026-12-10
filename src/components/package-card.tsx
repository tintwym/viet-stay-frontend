"use client";

import Image from "next/image";
import Link from "next/link";
import { useFormatPrice } from "@/components/currency-provider";
import { useLocale } from "@/components/locale-provider";
import { SaveButton } from "@/components/save-button";
import type { TravelPackage } from "@/lib/types";

export function PackageCard({ pkg }: { pkg: TravelPackage }) {
  const { copy, tx } = useLocale();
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
          <div className="absolute inset-0 bg-gradient-to-t from-[var(--jade-deep)]/92 via-[var(--jade-deep)]/38 to-transparent" />
          <div className="absolute left-4 top-4 rounded-full border border-white/35 bg-white/15 px-2.5 py-0.5 text-[10px] font-semibold tracking-[0.14em] text-white uppercase backdrop-blur">
            {tx(copy.packageCombo)}
          </div>
          <div className="absolute inset-x-0 bottom-0 p-4 text-white">
            <p className="text-xs tracking-wide text-[color-mix(in_oklab,var(--lagoon)_55%,white)] uppercase drop-shadow">
              {tx(pkg.region)}
              <span className="text-white/75">
                {" "}
                · {pkg.daysHint} {tx(copy.days)} · {pkg.nightsHint} {tx(copy.nights)}
              </span>
            </p>
            <h3 className="mt-1 font-[family-name:var(--font-display),family-name:var(--font-myanmar)] text-2xl leading-tight">
              {tx(pkg.title)}
            </h3>
            <p className="mt-2 line-clamp-2 text-sm text-white/85">{tx(pkg.summary)}</p>
            <p className="mt-3 text-sm font-medium text-[var(--lantern)]">
              {tx(copy.from)} {formatPrice(pkg.priceFromUsd)}
              <span className="text-white/85">{tx(copy.perPerson)}</span>
            </p>
          </div>
        </div>
      </Link>
      <SaveButton
        itemKey={`package:${pkg.slug}`}
        label={tx(pkg.title)}
        className="absolute top-3 right-3"
      />
    </div>
  );
}