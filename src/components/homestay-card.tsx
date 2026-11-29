"use client";

import Image from "next/image";
import Link from "next/link";
import { Star } from "lucide-react";
import { useLocale } from "@/components/locale-provider";
import type { Homestay } from "@/lib/types";

export function HomestayCard({ stay }: { stay: Homestay }) {
  const { copy, tx } = useLocale();

  return (
    <Link
      href={`/homestays/${stay.slug}`}
      className="group block overflow-hidden rounded-2xl outline-none transition-transform duration-200 hover:-translate-y-0.5 focus-visible:ring-2 focus-visible:ring-[var(--jade)] motion-reduce:transition-none motion-reduce:hover:translate-y-0"
    >
      <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
        <Image
          src={stay.image}
          alt={tx(stay.imageAlt)}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-[400ms] group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
        />
      </div>
      <div className="mt-3 space-y-1 px-0.5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-xs tracking-wide text-[var(--ink-soft)] uppercase">
              {tx(stay.neighborhood)} · {tx(stay.city)}
            </p>
            <h3 className="mt-1 font-[family-name:var(--font-display),family-name:var(--font-myanmar)] text-xl leading-tight text-[var(--ink)]">
              {tx(stay.title)}
            </h3>
          </div>
          <p className="inline-flex shrink-0 items-center gap-1 text-sm font-medium text-[var(--ink)]">
            <Star className="size-3.5 fill-[var(--lantern)] text-[var(--lantern)]" />
            {stay.rating.toFixed(2)}
          </p>
        </div>
        <p className="text-sm text-[var(--ink-soft)]">
          {stay.bedrooms} {tx(copy.bedrooms)} · {stay.beds} {tx(copy.beds)} ·{" "}
          {stay.maxGuests} {tx(copy.guests)}
        </p>
        <p className="pt-1 text-sm text-[var(--ink)]">
          <span className="font-semibold text-[var(--lantern)]">
            ${stay.priceFromUsd}
          </span>
          <span className="text-[var(--ink-soft)]">{tx(copy.perNight)}</span>
          <span className="text-[var(--ink-soft)]">
            {" "}
            · {stay.reviewCount} {tx(copy.reviews)}
          </span>
        </p>
      </div>
    </Link>
  );
}
