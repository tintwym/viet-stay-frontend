"use client";

import { useMemo, useState, useTransition } from "react";
import { ErrorBlock, LoadingBlock } from "@/components/loading-block";
import { FadeIn } from "@/components/fade-in";
import { HomestayCard } from "@/components/homestay-card";
import { useLocale } from "@/components/locale-provider";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { fetchHomestays } from "@/lib/api";
import type { Homestay } from "@/lib/types";
import { cn } from "@/lib/utils";

const FILTER_TAGS = [
  { value: "", labelKey: "filterAll" as const },
  { value: "beach", labelKey: "filterBeach" as const },
  { value: "city-center", labelKey: "filterCityCenter" as const },
  { value: "near-airport", labelKey: "filterAirport" as const },
  { value: "family", labelKey: "filterFamily" as const },
  { value: "wifi", labelKey: "filterWifi" as const },
  { value: "ac", labelKey: "filterAc" as const },
];

const NEIGHBORHOODS = [
  "",
  "My Khe",
  "My An",
  "Hai Chau",
  "Son Tra",
  "Hoa Vang",
  "Ngu Hanh Son",
];

export function StaySearch({ initialStays }: { initialStays: Homestay[] }) {
  const { copy, tx } = useLocale();
  const [pending, startTransition] = useTransition();
  const [stays, setStays] = useState(initialStays);
  const [error, setError] = useState<string | null>(null);
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState("2");
  const [neighborhood, setNeighborhood] = useState("");
  const [tag, setTag] = useState("");
  const [q, setQ] = useState("");

  const resultLabel = useMemo(() => {
    return `${stays.length} ${tx(copy.staysFound)}`;
  }, [copy.staysFound, stays.length, tx]);

  function runSearch(nextTag = tag) {
    setError(null);
    startTransition(async () => {
      try {
        const data = await fetchHomestays({
          guests: Number(guests) || undefined,
          neighborhood: neighborhood || undefined,
          tag: nextTag || undefined,
          q: q.trim() || undefined,
        });
        setStays(data);
      } catch {
        setError("load");
      }
    });
  }

  return (
    <div className="space-y-8">
      <form
        className="rounded-[1.75rem] border border-[var(--ink-soft)]/10 bg-white p-4 shadow-[0_18px_50px_-28px_rgba(18,63,54,0.35)] sm:p-5"
        onSubmit={(event) => {
          event.preventDefault();
          runSearch();
        }}
      >
        <div className="grid gap-3 md:grid-cols-[1.2fr_1fr_1fr_0.8fr_auto]">
          <div className="space-y-1.5">
            <Label htmlFor="stay-q">{tx(copy.searchStay)}</Label>
            <Input
              id="stay-q"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder={tx(copy.searchStayPlaceholder)}
              className="shadow-none"
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="stay-checkIn">{tx(copy.formCheckIn)}</Label>
            <Input
              id="stay-checkIn"
              type="date"
              value={checkIn}
              onChange={(e) => setCheckIn(e.target.value)}
              className="shadow-none"
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="stay-checkOut">{tx(copy.formCheckOut)}</Label>
            <Input
              id="stay-checkOut"
              type="date"
              value={checkOut}
              onChange={(e) => setCheckOut(e.target.value)}
              className="shadow-none"
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="stay-guests">{tx(copy.formGuests)}</Label>
            <Input
              id="stay-guests"
              type="number"
              min={1}
              max={20}
              value={guests}
              onChange={(e) => setGuests(e.target.value)}
              className="shadow-none"
            />
          </div>
          <div className="flex items-end">
            <Button
              type="submit"
              disabled={pending}
              className="h-11 w-full rounded-full bg-[var(--jade)] px-5 text-white hover:bg-[var(--jade-deep)]"
            >
              {pending ? tx(copy.searching) : tx(copy.searchCta)}
            </Button>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          <label className="sr-only" htmlFor="stay-neighborhood">
            {tx(copy.neighborhood)}
          </label>
          <select
            id="stay-neighborhood"
            value={neighborhood}
            onChange={(e) => setNeighborhood(e.target.value)}
            className="h-10 rounded-full border border-[var(--ink-soft)]/18 bg-white px-3 text-sm text-[var(--ink)] outline-none focus:border-[var(--jade)]/45"
          >
            <option value="">{tx(copy.anyNeighborhood)}</option>
            {NEIGHBORHOODS.filter(Boolean).map((name) => (
              <option key={name} value={name}>
                {name}
              </option>
            ))}
          </select>
        </div>
      </form>

      <div className="flex flex-wrap gap-2">
        {FILTER_TAGS.map((item) => {
          const active = tag === item.value;
          return (
            <button
              key={item.value || "all"}
              type="button"
              onClick={() => {
                setTag(item.value);
                runSearch(item.value);
              }}
              className={cn(
                "rounded-full border px-3 py-1.5 text-xs font-medium transition-colors",
                active
                  ? "border-[var(--jade)] bg-[var(--jade)] text-white"
                  : "border-[var(--ink-soft)]/20 bg-white text-[var(--ink-soft)] hover:border-[var(--jade)]/40",
              )}
            >
              {tx(copy[item.labelKey])}
            </button>
          );
        })}
      </div>

      <div className="flex items-end justify-between gap-3">
        <div>
          <p className="text-xs font-semibold tracking-[0.16em] text-[var(--lantern)] uppercase">
            Da Nang
          </p>
          <p className="mt-1 text-sm text-[var(--ink-soft)]">{resultLabel}</p>
        </div>
      </div>

      {error ? <ErrorBlock onRetry={() => runSearch()} /> : null}
      {pending ? <LoadingBlock /> : null}
      {!pending && !error && stays.length === 0 ? (
        <p className="rounded-3xl border border-[var(--ink-soft)]/10 bg-white/80 px-5 py-10 text-center text-sm text-[var(--ink-soft)]">
          {tx(copy.emptyHomestays)}
        </p>
      ) : null}
      {!pending && !error && stays.length > 0 ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {stays.map((stay, i) => (
            <FadeIn key={stay.slug} delayMs={Math.min(i, 5) * 35}>
              <HomestayCard stay={stay} />
            </FadeIn>
          ))}
        </div>
      ) : null}
    </div>
  );
}
