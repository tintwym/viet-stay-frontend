"use client";

import { useMemo, useState } from "react";
import { useApiData } from "@/hooks/use-api-data";
import { fetchUpcomingTourDepartures } from "@/lib/api";
import { FadeIn } from "@/components/fade-in";
import { useLocale } from "@/components/locale-provider";
import { TourCard } from "@/components/tour-card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { LocalizedString, UiKey } from "@/lib/i18n";
import type { Tour, TourUpcomingDeparture } from "@/lib/types";
import { cn } from "@/lib/utils";

const LENGTHS = [
  { key: "any", label: "tourAnyLength", test: () => true },
  { key: "short", label: "tourShort", test: (days: number) => days <= 3 },
  { key: "medium", label: "tourMedium", test: (days: number) => days >= 4 && days <= 5 },
  { key: "long", label: "tourLong", test: (days: number) => days >= 6 },
] as const;

const SORTS = [
  { key: "recommended", label: "tourSortPopular" },
  { key: "price-asc", label: "tourSortPriceLow" },
  { key: "price-desc", label: "tourSortPriceHigh" },
  { key: "days-asc", label: "tourSortShortest" },
] as const;

type LengthKey = (typeof LENGTHS)[number]["key"];
type SortKey = (typeof SORTS)[number]["key"];
type BaseCityFilter = "all" | "da-nang" | "north" | "mekong" | "central";

const HUB_FILTERS: { key: BaseCityFilter; label: UiKey }[] = [
  { key: "all", label: "filterAll" },
  { key: "da-nang", label: "tourFromDaNang" },
  { key: "north", label: "tourHubNorth" },
  { key: "mekong", label: "tourHubMekong" },
  { key: "central", label: "tourHubCentral" },
];

function Chip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={cn(
        "h-9 shrink-0 rounded-full border px-4 text-sm font-medium transition-colors md:h-8 md:px-3 md:text-xs",
        active
          ? "border-[var(--jade)] bg-[var(--jade)] text-white"
          : "border-[var(--ink-soft)]/20 bg-white text-[var(--ink-soft)] hover:border-[var(--jade)]/40",
      )}
    >
      {children}
    </button>
  );
}

export function TourBrowser({ tours }: { tours: Tour[] }) {
  const { copy, tx } = useLocale();
  const upcomingState = useApiData(fetchUpcomingTourDepartures, []);
  const upcomingBySlug = useMemo(() => {
    const map = new Map<string, TourUpcomingDeparture>();
    (upcomingState.data ?? []).forEach((row) => map.set(row.tourSlug, row));
    return map;
  }, [upcomingState.data]);
  const [region, setRegion] = useState("");
  const [baseHub, setBaseHub] = useState<BaseCityFilter>("all");
  const [length, setLength] = useState<LengthKey>("any");
  const [sort, setSort] = useState<SortKey>("recommended");

  const regions = useMemo(() => {
    const seen = new Map<string, Tour["region"]>();
    tours.forEach((tour) => seen.set(tour.region.en, tour.region));
    return [...seen.values()];
  }, [tours]);

  const visible = useMemo(() => {
    const lengthTest = LENGTHS.find((item) => item.key === length)?.test ?? (() => true);
    const list = tours.filter((tour) => {
      const regionOk = !region || tour.region.en === region;
      const hubOk =
        baseHub === "all" ||
        (tour.baseCity != null && tour.baseCity === baseHub);
      return regionOk && hubOk && lengthTest(tour.days);
    });
    if (sort === "price-asc") return [...list].sort((a, b) => a.priceFromUsd - b.priceFromUsd);
    if (sort === "price-desc") return [...list].sort((a, b) => b.priceFromUsd - a.priceFromUsd);
    if (sort === "days-asc") return [...list].sort((a, b) => a.days - b.days);
    return list;
  }, [tours, region, baseHub, length, sort]);

  const filtered = region !== "" || baseHub !== "all" || length !== "any";

  return (
    <div className="space-y-6">
      <div className="space-y-3">
        <div className="-mx-4 px-4 md:mx-0 md:px-0">
          <div
            role="group"
            aria-label={tx(copy.tourFromDaNang)}
            className="flex gap-2 overflow-x-auto pb-1 [mask-image:linear-gradient(to_right,#000_calc(100%-2.5rem),transparent)] [scrollbar-width:none] md:flex-wrap md:[mask-image:none] [&::-webkit-scrollbar]:hidden"
          >
            {HUB_FILTERS.map((item) => (
              <Chip
                key={item.key}
                active={baseHub === item.key}
                onClick={() => setBaseHub(item.key)}
              >
                {tx(copy[item.label] as LocalizedString)}
              </Chip>
            ))}
            <span className="w-6 shrink-0 md:hidden" aria-hidden />
          </div>
        </div>
        <div className="-mx-4 px-4 md:mx-0 md:px-0">
          <div
            role="group"
            aria-label={tx(copy.tourRegion)}
            className="flex gap-2 overflow-x-auto pb-1 [mask-image:linear-gradient(to_right,#000_calc(100%-2.5rem),transparent)] [scrollbar-width:none] md:flex-wrap md:[mask-image:none] [&::-webkit-scrollbar]:hidden"
          >
            <Chip active={region === ""} onClick={() => setRegion("")}>
              {tx(copy.tourAllRegions)}
            </Chip>
            {regions.map((item) => (
              <Chip
                key={item.en}
                active={region === item.en}
                onClick={() => setRegion(item.en)}
              >
                {tx(item)}
              </Chip>
            ))}
            <span className="w-6 shrink-0 md:hidden" aria-hidden />
          </div>
        </div>
        <div className="-mx-4 px-4 md:mx-0 md:px-0">
          <div
            role="group"
            aria-label={tx(copy.tourLength)}
            className="flex gap-2 overflow-x-auto pb-1 [mask-image:linear-gradient(to_right,#000_calc(100%-2.5rem),transparent)] [scrollbar-width:none] md:flex-wrap md:[mask-image:none] [&::-webkit-scrollbar]:hidden"
          >
            {LENGTHS.map((item) => (
              <Chip
                key={item.key}
                active={length === item.key}
                onClick={() => setLength(item.key)}
              >
                {tx(copy[item.label])}
              </Chip>
            ))}
            <span className="w-6 shrink-0 md:hidden" aria-hidden />
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-[var(--ink-soft)]" aria-live="polite">
          {visible.length} {tx(copy.toursFound)}
        </p>
        <div className="flex items-center gap-2">
          <label htmlFor="tour-sort" className="text-sm text-[var(--ink-soft)]">
            {tx(copy.tourSort)}
          </label>
          <Select
            items={SORTS.map((item) => ({ value: item.key, label: tx(copy[item.label]) }))}
            value={sort}
            onValueChange={(value) => value && setSort(value as SortKey)}
          >
            <SelectTrigger id="tour-sort" className="h-9 w-auto min-w-[11rem] rounded-full shadow-none">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {SORTS.map((item) => (
                <SelectItem key={item.key} value={item.key}>
                  {tx(copy[item.label])}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {visible.length === 0 ? (
        <div className="rounded-3xl border border-[var(--ink-soft)]/10 bg-white/80 px-5 py-10 text-center text-sm text-[var(--ink-soft)]">
          <p>{tx(copy.emptyTours)}</p>
          {filtered ? (
            <button
              type="button"
              onClick={() => {
                setRegion("");
                setBaseHub("all");
                setLength("any");
              }}
              className="mt-3 font-medium text-[var(--jade-deep)] underline underline-offset-4"
            >
              {tx(copy.resetFilters)}
            </button>
          ) : null}
        </div>
      ) : (
        <div className="grid gap-5 md:grid-cols-2 md:gap-6 xl:grid-cols-3">
          {visible.map((tour, i) => (
            <FadeIn key={tour.slug} delayMs={Math.min(i, 4) * 40}>
              <TourCard tour={tour} upcoming={upcomingBySlug.get(tour.slug)} />
            </FadeIn>
          ))}
        </div>
      )}
    </div>
  );
}
