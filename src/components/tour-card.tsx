"use client";

import Image from "next/image";
import Link from "next/link";
import { useLocale } from "@/components/locale-provider";
import type { Tour } from "@/lib/types";

export function TourCard({ tour }: { tour: Tour }) {
  const { copy, tx } = useLocale();

  return (
    <Link
      href={`/tours/${tour.slug}`}
      className="group block overflow-hidden rounded-2xl outline-none transition-transform duration-300 hover:-translate-y-1 focus-visible:ring-2 focus-visible:ring-[var(--jade)]"
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={tour.image}
          alt={tx(tour.imageAlt)}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[var(--jade-deep)]/90 via-[var(--jade-deep)]/35 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 p-4 text-white">
          <p className="text-xs tracking-wide text-white/90 uppercase drop-shadow">
            {tx(tour.region)} · {tour.days} {tx(copy.days)}
          </p>
          <h3 className="mt-1 font-[family-name:var(--font-display)] text-2xl leading-tight">
            {tx(tour.title)}
          </h3>
          <p className="mt-2 line-clamp-2 text-sm text-white/85">
            {tx(tour.summary)}
          </p>
          <p className="mt-3 text-sm font-medium">
            {tx(copy.from)} ${tour.priceFromUsd}
            {tx(copy.perPerson)}
          </p>
        </div>
      </div>
    </Link>
  );
}
