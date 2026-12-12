"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useAuthModal } from "@/components/auth-modal";
import { useLocale } from "@/components/locale-provider";
import { useGuestSession } from "@/lib/auth";
import { fetchHomestays, fetchPackages, fetchRecommendations, fetchTours } from "@/lib/api";
import type { Homestay, Recommendation, Tour, TravelPackage } from "@/lib/types";

export function RecommendationsRail() {
  const { copy, tx, locale } = useLocale();
  const { user } = useGuestSession();
  const { openAuth } = useAuthModal();
  const [items, setItems] = useState<Recommendation[]>([]);
  const [stays, setStays] = useState<Homestay[]>([]);
  const [tours, setTours] = useState<Tour[]>([]);
  const [packages, setPackages] = useState<TravelPackage[]>([]);

  useEffect(() => {
    if (!user) {
      setItems([]);
      return;
    }
    void Promise.all([
      fetchRecommendations().catch(() => ({ items: [] as Recommendation[] })),
      fetchHomestays().catch(() => [] as Homestay[]),
      fetchTours().catch(() => [] as Tour[]),
      fetchPackages().catch(() => [] as TravelPackage[]),
    ]).then(([recs, nextStays, nextTours, nextPackages]) => {
      setItems(recs.items.slice(0, 6));
      setStays(nextStays);
      setTours(nextTours);
      setPackages(nextPackages);
    });
  }, [user]);

  if (!user) {
    return (
      <section className="mx-auto max-w-5xl px-4 py-12 text-center">
        <h2 className="font-[family-name:var(--font-display)] text-2xl text-[var(--jade-deep)]">
          {tx(copy.recommendationsTitle)}
        </h2>
        <p className="mt-2 text-sm text-[var(--ink-soft)]">{tx(copy.recommendationsSignIn)}</p>
        <button
          type="button"
          className="mt-4 text-sm font-medium text-[var(--jade-deep)] underline-offset-2 hover:underline"
          onClick={() => openAuth("login")}
        >
          {tx(copy.navSignIn)}
        </button>
      </section>
    );
  }

  if (items.length === 0) return null;

  function label(kind: string, slug: string) {
    if (kind === "homestay") {
      const stay = stays.find((item) => item.slug === slug);
      return stay ? tx(stay.title) : slug;
    }
    if (kind === "tour") {
      const tour = tours.find((item) => item.slug === slug);
      return tour ? tx(tour.title) : slug;
    }
    const pkg = packages.find((item) => item.slug === slug);
    return pkg ? (locale === "my" && pkg.title.my ? pkg.title.my : pkg.title.en) : slug;
  }

  function href(kind: string, slug: string) {
    if (kind === "homestay") return `/homestays/${slug}`;
    if (kind === "tour") return `/tours/${slug}`;
    return `/packages/${slug}`;
  }

  return (
    <section className="mx-auto max-w-5xl px-4 py-12">
      <h2 className="font-[family-name:var(--font-display)] text-2xl text-[var(--jade-deep)]">
        {tx(copy.recommendationsTitle)}
      </h2>
      <p className="mt-1 text-sm text-[var(--ink-soft)]">{tx(copy.recommendationsSupport)}</p>
      <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
          <li key={`${item.kind}:${item.slug}`}>
            <Link
              href={href(item.kind, item.slug)}
              className="block rounded-2xl border border-[var(--ink-soft)]/10 bg-white/70 p-4 transition hover:border-[var(--jade)]/30"
            >
              <p className="text-xs font-semibold tracking-wide text-[var(--lantern)] uppercase">
                {item.kind}
              </p>
              <p className="mt-1 font-medium text-[var(--jade-deep)]">
                {label(item.kind, item.slug)}
              </p>
              <p className="mt-1 text-sm text-[var(--ink-soft)]">{item.reason}</p>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
