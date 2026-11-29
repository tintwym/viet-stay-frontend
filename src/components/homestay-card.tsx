"use client";

import Image from "next/image";
import Link from "next/link";
import { useLocale } from "@/components/locale-provider";
import type { Homestay } from "@/lib/types";

export function HomestayCard({ stay }: { stay: Homestay }) {
  const { copy, tx } = useLocale();

  return (
    <Link
      href={`/homestays/${stay.slug}`}
      className="group block overflow-hidden rounded-2xl outline-none transition-transform duration-200 hover:-translate-y-0.5 focus-visible:ring-2 focus-visible:ring-[var(--jade)] motion-reduce:transition-none motion-reduce:hover:translate-y-0"
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={stay.image}
          alt={tx(stay.imageAlt)}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-[400ms] group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[var(--ink)]/90 via-[var(--ink)]/40 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 p-4 text-white">
          <p className="text-xs tracking-wide text-white/90 uppercase drop-shadow">
            {tx(stay.region)} · {stay.maxGuests} {tx(copy.guests)}
          </p>
          <h3 className="mt-1 font-[family-name:var(--font-display)] text-2xl leading-tight">
            {tx(stay.title)}
          </h3>
          <p className="mt-2 line-clamp-2 text-sm text-white/85">
            {tx(stay.summary)}
          </p>
          <p className="mt-3 text-sm font-medium text-[var(--lantern)]">
            {tx(copy.from)} ${stay.priceFromUsd}
            <span className="text-white/85">{tx(copy.perNight)}</span>
          </p>
        </div>
      </div>
    </Link>
  );
}
