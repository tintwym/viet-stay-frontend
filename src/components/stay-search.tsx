"use client";

import { useMemo, useState, useTransition } from "react";
import { ErrorBlock, LoadingBlock } from "@/components/loading-block";
import { FadeIn } from "@/components/fade-in";
import { HomestayCard } from "@/components/homestay-card";
import { useLocale } from "@/components/locale-provider";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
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
  { value: "My Khe", label: { en: "My Khe", my: "မီခေ" } },
  { value: "My An", label: { en: "My An", my: "မီအန်" } },
  { value: "Hai Chau", label: { en: "Hai Chau", my: "ဟိုင်ချောင်" } },
  { value: "Son Tra", label: { en: "Son Tra", my: "ဆွန်ထရာ" } },
  { value: "Hoa Vang", label: { en: "Hoa Vang", my: "ဟွာဗန်း" } },
  { value: "Ngu Hanh Son", label: { en: "Ngu Hanh Son", my: "ငူဟန်ဆွန်" } },
];

export function StaySearch({ initialStays }: { initialStays: Homestay[] }) {
  const { copy, tx } = useLocale();
  const [pending, startTransition] = useTransition();
  const [stays, setStays] = useState(initialStays);
  const [error, setError] = useState<string | null>(null);
  const [dateError, setDateError] = useState(false);
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState("2");
  const [neighborhood, setNeighborhood] = useState("");
  const [tag, setTag] = useState("");
  const [q, setQ] = useState("");
  const [hasSearched, setHasSearched] = useState(false);

  const resultLabel = useMemo(() => {
    return `${stays.length} ${tx(copy.staysFound)}`;
  }, [copy.staysFound, stays.length, tx]);

  function runSearch(nextTag = tag) {
    setError(null);
    setDateError(false);

    if (checkIn && checkOut && Date.parse(checkOut) <= Date.parse(checkIn)) {
      setDateError(true);
      return;
    }

    setHasSearched(true);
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
        className="rounded-[1.75rem] border border-[var(--ink-soft)]/10 bg-white p-4 shadow-[0_18px_50px_-28px_rgba(18,63,54,0.35)] md:p-5"
        onSubmit={(event) => {
          event.preventDefault();
          runSearch();
        }}
      >
        {/* Mobile: stacked full-width · Tablet: 4 filters · Desktop xl: single bar */}
        <div className="grid grid-cols-1 gap-3.5 md:grid-cols-4 md:items-end md:gap-3 xl:grid-cols-[minmax(0,1.35fr)_repeat(4,minmax(0,0.95fr))_auto]">
          <div className="flex flex-col gap-1.5 md:col-span-4 xl:col-span-1">
            <Label htmlFor="stay-q">{tx(copy.searchStay)}</Label>
            <Input
              id="stay-q"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder={tx(copy.searchStayPlaceholder)}
              className="shadow-none"
            />
          </div>
          <div className="grid grid-cols-1 gap-3.5 md:contents">
            <div className="flex min-w-0 flex-col gap-1.5">
              <Label htmlFor="stay-checkIn">{tx(copy.formCheckIn)}</Label>
              <Input
                id="stay-checkIn"
                type="date"
                value={checkIn}
                onChange={(e) => {
                  setDateError(false);
                  setCheckIn(e.target.value);
                }}
                className="shadow-none"
              />
            </div>
            <div className="flex min-w-0 flex-col gap-1.5">
              <Label htmlFor="stay-checkOut">{tx(copy.formCheckOut)}</Label>
              <Input
                id="stay-checkOut"
                type="date"
                value={checkOut}
                onChange={(e) => {
                  setDateError(false);
                  setCheckOut(e.target.value);
                }}
                className="shadow-none"
              />
            </div>
            <div className="flex min-w-0 flex-col gap-1.5">
              <Label htmlFor="stay-guests">{tx(copy.formGuests)}</Label>
              <Input
                id="stay-guests"
                type="number"
                min={1}
                max={20}
                inputMode="numeric"
                value={guests}
                onChange={(e) => setGuests(e.target.value)}
                className="shadow-none"
              />
            </div>
            <div className="flex min-w-0 flex-col gap-1.5">
              <Label htmlFor="stay-neighborhood">{tx(copy.neighborhood)}</Label>
              <Select
                value={neighborhood || "any"}
                onValueChange={(value) =>
                  setNeighborhood(!value || value === "any" ? "" : value)
                }
              >
                <SelectTrigger
                  id="stay-neighborhood"
                  className="shadow-none"
                >
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="any">{tx(copy.anyNeighborhood)}</SelectItem>
                  {NEIGHBORHOODS.map((item) => (
                    <SelectItem key={item.value} value={item.value}>
                      {tx(item.label)}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
          <div className="flex md:col-span-4 md:justify-end xl:col-span-1 xl:justify-stretch">
            <Button
              type="submit"
              disabled={pending}
              className="h-11 w-full rounded-full bg-[var(--jade)] px-5 text-white hover:bg-[var(--jade-deep)] md:w-auto md:min-w-[10rem] xl:w-full xl:min-w-[7.5rem]"
            >
              {pending ? tx(copy.searching) : tx(copy.searchCta)}
            </Button>
          </div>
        </div>

        {dateError ? (
          <p className="mt-3 text-sm text-red-700" role="alert">
            {tx(copy.formDateError)}
          </p>
        ) : null}
      </form>

      <div className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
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
                "shrink-0 rounded-full border px-3 py-1.5 text-xs font-medium transition-colors",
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

      {!error && !hasSearched && pending ? <LoadingBlock /> : null}

      {!error && stays.length === 0 && !pending ? (
        <p className="rounded-3xl border border-[var(--ink-soft)]/10 bg-white/80 px-5 py-10 text-center text-sm text-[var(--ink-soft)]">
          {tx(copy.emptyHomestays)}
        </p>
      ) : null}

      {!error && stays.length > 0 ? (
        <div
          className={cn(
            "grid gap-5 md:grid-cols-2 md:gap-6 xl:grid-cols-3",
            pending && "opacity-60 transition-opacity",
          )}
          aria-busy={pending}
        >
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
