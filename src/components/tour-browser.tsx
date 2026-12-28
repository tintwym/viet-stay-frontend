"use client";

import { FormEvent, useMemo, useState, useTransition } from "react";
import { Dialog } from "@base-ui/react/dialog";
import {
  ArrowUpDown,
  Bridge,
  CalendarDays,
  MapPin,
  Moon,
  Mountain,
  Sailboat,
  Search,
  SlidersHorizontal,
  Sparkles,
  Sun,
  Timer,
  Umbrella,
  X,
} from "lucide-react";
import { useApiData } from "@/hooks/use-api-data";
import { fetchUpcomingTourDepartures, interpretCatalogSearch } from "@/lib/api";
import { FadeIn } from "@/components/fade-in";
import { useLocale } from "@/components/locale-provider";
import { TourCard } from "@/components/tour-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { LocalizedString, UiKey } from "@/lib/i18n";
import type { LocalizedString as Loc, Tour, TourUpcomingDeparture } from "@/lib/types";
import { cn } from "@/lib/utils";

/** One-day tours that start in the afternoon and run into the evening. */
function isNightTour(tour: Tour) {
  if (tour.days !== 1) return false;
  const parts = (tour.itinerary ?? []).flatMap((day) => (day.blocks ?? []).map((block) => block.part));
  return parts.includes("evening") && !parts.includes("morning");
}

function regionKey(region: Loc) {
  return region.en.trim().toLowerCase();
}

function toggle<T>(list: T[], value: T) {
  return list.includes(value) ? list.filter((item) => item !== value) : [...list, value];
}

const FORMATS = [
  { key: "any", label: "filterAll" as const, test: () => true },
  { key: "day", label: "tourFormatDay" as const, test: (tour: Tour) => tour.days === 1 },
  { key: "night", label: "tourFormatNight" as const, test: isNightTour },
  { key: "multi", label: "tourFormatMulti" as const, test: (tour: Tour) => tour.days > 1 },
] as const;

const SORTS = [
  { key: "recommended", label: "tourSortPopular" },
  { key: "price-asc", label: "tourSortPriceLow" },
  { key: "price-desc", label: "tourSortPriceHigh" },
  { key: "days-asc", label: "tourSortShortest" },
  { key: "soonest", label: "tourSortSoonest" },
] as const;

type FormatKey = (typeof FORMATS)[number]["key"];
type SortKey = (typeof SORTS)[number]["key"];
type BaseCityFilter = "all" | "da-nang" | "north" | "mekong" | "central";

const HUB_FILTERS: {
  key: BaseCityFilter;
  label: UiKey;
  Icon: typeof MapPin;
}[] = [
  { key: "all", label: "filterAll", Icon: MapPin },
  { key: "central", label: "tourHubCentral", Icon: Umbrella },
  { key: "north", label: "tourHubNorth", Icon: Mountain },
  { key: "mekong", label: "tourHubMekong", Icon: Sailboat },
  { key: "da-nang", label: "tourFromDaNang", Icon: Bridge },
];

const FORMAT_ICONS = {
  any: CalendarDays,
  day: Sun,
  night: Moon,
  multi: CalendarDays,
} as const;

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
        "inline-flex h-9 shrink-0 items-center gap-1.5 rounded-full border px-4 text-sm font-medium transition-colors md:h-8 md:px-3 md:text-xs",
        active
          ? "border-[var(--jade-deep)] bg-[var(--jade-deep)] text-white"
          : "border-[var(--ink)]/25 bg-white text-[var(--ink)] hover:border-[var(--jade)]/40",
      )}
    >
      {children}
    </button>
  );
}

function matchesKeyword(tour: Tour, keyword: string, locale: string) {
  const needle = keyword.trim().toLowerCase();
  if (!needle) return true;
  const pick = (value: Loc) => {
    if (locale === "my") return value.my;
    if (locale === "vi") return value.vi ?? value.en;
    return value.en;
  };
  return (
    pick(tour.title).toLowerCase().includes(needle) ||
    pick(tour.summary).toLowerCase().includes(needle) ||
    pick(tour.region).toLowerCase().includes(needle) ||
    tour.title.en.toLowerCase().includes(needle) ||
    tour.summary.en.toLowerCase().includes(needle)
  );
}

export function TourBrowser({ tours }: { tours: Tour[] }) {
  const { locale, copy, tx, txTitle } = useLocale();
  const upcomingState = useApiData(fetchUpcomingTourDepartures, []);
  const upcomingBySlug = useMemo(() => {
    const map = new Map<string, TourUpcomingDeparture>();
    (upcomingState.data ?? []).forEach((row) => map.set(row.tourSlug, row));
    return map;
  }, [upcomingState.data]);
  const [selectedRegions, setSelectedRegions] = useState<string[]>([]);
  const [baseHubs, setBaseHubs] = useState<BaseCityFilter[]>([]);
  const [format, setFormat] = useState<FormatKey>("any");
  const [sort, setSort] = useState<SortKey>("recommended");
  const [sheetOpen, setSheetOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [keyword, setKeyword] = useState("");
  const [understood, setUnderstood] = useState<Loc | null>(null);
  const [aiPending, startAi] = useTransition();

  const regions = useMemo(() => {
    const seen = new Map<string, Tour["region"]>();
    tours.forEach((tour) => seen.set(regionKey(tour.region), tour.region));
    return [...seen.values()];
  }, [tours]);

  const visible = useMemo(() => {
    const formatTest = FORMATS.find((item) => item.key === format)?.test ?? (() => true);
    const list = tours.filter((tour) => {
      const regionOk =
        selectedRegions.length === 0 || selectedRegions.includes(regionKey(tour.region));
      const hubOk =
        baseHubs.length === 0 ||
        (tour.baseCity != null && baseHubs.includes(tour.baseCity as BaseCityFilter));
      return regionOk && hubOk && formatTest(tour) && matchesKeyword(tour, keyword, locale);
    });
    if (sort === "price-asc") return [...list].sort((a, b) => a.priceFromUsd - b.priceFromUsd);
    if (sort === "price-desc") return [...list].sort((a, b) => b.priceFromUsd - a.priceFromUsd);
    if (sort === "days-asc") return [...list].sort((a, b) => a.days - b.days);
    if (sort === "soonest") {
      const next = (tour: Tour) => upcomingBySlug.get(tour.slug)?.departureDate ?? "9999-12-31";
      return [...list].sort((a, b) => next(a).localeCompare(next(b)));
    }
    return list;
  }, [tours, selectedRegions, baseHubs, format, sort, keyword, locale, upcomingBySlug]);

  const sorts = SORTS.filter(
    (item) => item.key !== "soonest" || upcomingBySlug.size > 0 || sort === "soonest",
  );

  const filtered =
    selectedRegions.length > 0 || baseHubs.length > 0 || format !== "any" || keyword.trim() !== "";
  const activeFilterCount =
    baseHubs.length + selectedRegions.length + (format !== "any" ? 1 : 0);

  function resetFilters() {
    setSelectedRegions([]);
    setBaseHubs([]);
    setFormat("any");
    setKeyword("");
    setQuery("");
    setUnderstood(null);
  }

  function runAiSearch(event?: FormEvent) {
    event?.preventDefault();
    const text = query.trim();
    if (!text) {
      setKeyword("");
      setUnderstood(null);
      return;
    }
    startAi(async () => {
      try {
        const interpreted = await interpretCatalogSearch(text, "tours");
        const filters = interpreted.tours;
        if (filters) {
          const hub = (filters.baseHub ?? "all") as BaseCityFilter;
          setBaseHubs(hub !== "all" && HUB_FILTERS.some((item) => item.key === hub) ? [hub] : []);
          const match = filters.region
            ? regions.find((item) => regionKey(item) === filters.region!.trim().toLowerCase())
            : undefined;
          setSelectedRegions(match ? [regionKey(match)] : []);
          const nextFormat = (filters.format ?? "any") as FormatKey;
          setFormat(FORMATS.some((item) => item.key === nextFormat) ? nextFormat : "any");
          setKeyword(filters.q?.trim() ?? "");
        }
        setUnderstood(interpreted.source === "gemini" ? interpreted.understood : null);
      } catch {
        setKeyword(text);
        setUnderstood(null);
      }
    });
  }

  function renderHubChips() {
    return (
      <div role="group" aria-label={tx(copy.tourRegion)} className="flex flex-wrap gap-2">
        {HUB_FILTERS.filter((item) => item.key !== "all").map((item) => {
          const Icon = item.Icon;
          return (
            <Chip
              key={item.key}
              active={baseHubs.includes(item.key)}
              onClick={() => setBaseHubs((prev) => toggle(prev, item.key))}
            >
              <Icon className="size-3.5" aria-hidden />
              {tx(copy[item.label] as LocalizedString)}
            </Chip>
          );
        })}
      </div>
    );
  }

  function renderRegionChips() {
    return (
      <div role="group" aria-label={tx(copy.tourRegion)} className="flex flex-wrap gap-2">
        <Chip active={selectedRegions.length === 0} onClick={() => setSelectedRegions([])}>
          {tx(copy.tourAllRegions)}
        </Chip>
        {regions.map((item) => (
          <Chip
            key={regionKey(item)}
            active={selectedRegions.includes(regionKey(item))}
            onClick={() => setSelectedRegions((prev) => toggle(prev, regionKey(item)))}
          >
            {txTitle(item)}
          </Chip>
        ))}
      </div>
    );
  }

  function renderFormatChips() {
    return (
      <div className="flex flex-wrap items-center gap-2">
        <span className="inline-flex items-center gap-1.5 text-sm text-[var(--ink-soft)]">
          <Timer className="size-3.5" aria-hidden />
          {tx(copy.tourLength)}:
        </span>
        <div
          role="group"
          aria-label={tx(copy.tourLength)}
          className="inline-flex flex-wrap rounded-3xl border border-[var(--ink)]/20 bg-white p-0.5"
        >
          {FORMATS.map((item) => {
            const Icon = FORMAT_ICONS[item.key];
            const active = format === item.key;
            return (
              <button
                key={item.key}
                type="button"
                aria-pressed={active}
                onClick={() => setFormat(item.key)}
                className={cn(
                  "inline-flex h-8 items-center gap-1.5 rounded-full px-3 text-xs font-medium whitespace-nowrap transition-colors",
                  active
                    ? "bg-[var(--jade-deep)] text-white"
                    : "text-[var(--ink)] hover:bg-[var(--mist)]",
                )}
              >
                <Icon className="size-3.5" aria-hidden />
                {tx(copy[item.label])}
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  function renderSort(id: string) {
    return (
      <div className="flex shrink-0 items-center gap-2">
        <label
          htmlFor={id}
          className="inline-flex items-center gap-1.5 text-sm text-[var(--ink-soft)]"
        >
          <ArrowUpDown className="size-3.5" aria-hidden />
          <span className="sr-only md:not-sr-only">{tx(copy.tourSort)}:</span>
        </label>
        <Select
          items={sorts.map((item) => ({ value: item.key, label: tx(copy[item.label]) }))}
          value={sort}
          onValueChange={(value) => value && setSort(value as SortKey)}
        >
          <SelectTrigger id={id} className="h-9 w-auto min-w-[9.5rem] rounded-full shadow-none md:min-w-[12rem]">
            <SelectValue className="whitespace-nowrap" />
          </SelectTrigger>
          <SelectContent className="w-max min-w-[max(var(--anchor-width),13rem)]">
            {sorts.map((item) => (
              <SelectItem
                key={item.key}
                value={item.key}
                className="[&>div]:whitespace-nowrap"
              >
                {tx(copy[item.label])}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    );
  }

  function renderAiSearch(compact = false) {
    return (
      <form
        onSubmit={runAiSearch}
        className={cn(
          "flex items-center gap-2",
          compact ? "w-full" : "min-w-0 flex-1",
        )}
      >
        <div className="relative min-w-0 flex-1">
          <Search
            className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-[var(--ink-soft)]"
            aria-hidden
          />
          <Input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={tx(copy.aiSearchToursPlaceholder)}
            className="h-11 rounded-full border-[var(--ink)]/15 pl-9 shadow-none"
            aria-label={tx(copy.aiSearchCta)}
          />
        </div>
        <Button
          type="submit"
          disabled={aiPending || !query.trim()}
          className="h-11 shrink-0 rounded-full border border-[var(--jade)]/30 bg-[color-mix(in_oklab,var(--jade)_14%,white)] px-4 text-[var(--jade-deep)] hover:bg-[color-mix(in_oklab,var(--jade)_22%,white)]"
          aria-label={tx(copy.aiSearchCta)}
        >
          <Sparkles className="size-4" aria-hidden />
          <span className="ml-1.5">
            {aiPending ? tx(copy.aiSearchSearching) : tx(copy.aiSearchCta)}
          </span>
        </Button>
      </form>
    );
  }

  return (
    <div className="space-y-7">
      {/* Mobile: AI search + Filters sheet + Sort */}
      <div className="space-y-3 md:hidden">
        {renderAiSearch(true)}
        <div className="flex items-center gap-2">
          <Dialog.Root open={sheetOpen} onOpenChange={setSheetOpen}>
            <Dialog.Trigger className="inline-flex h-10 flex-1 items-center justify-center gap-2 rounded-full border border-[var(--ink-soft)]/15 bg-white px-4 text-sm font-medium text-[var(--jade-deep)] outline-none focus-visible:ring-4 focus-visible:ring-[color:color-mix(in_oklab,var(--jade)_18%,transparent)]">
              <span className="relative">
                <SlidersHorizontal className="size-4" aria-hidden />
                {activeFilterCount > 0 ? (
                  <span className="absolute -top-1.5 -right-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-[var(--lantern)] px-1 text-[10px] font-semibold text-white tabular-nums">
                    {activeFilterCount}
                  </span>
                ) : null}
              </span>
              {tx(copy.filters)}
            </Dialog.Trigger>
            <Dialog.Portal>
              <Dialog.Backdrop className="fixed inset-0 z-50 bg-[var(--jade-deep)]/40 transition-opacity duration-200 data-[ending-style]:opacity-0 data-[starting-style]:opacity-0 md:hidden" />
              <Dialog.Popup className="fixed inset-x-0 bottom-0 z-50 flex max-h-[90svh] flex-col rounded-t-[1.75rem] bg-white shadow-[0_-24px_60px_-30px_rgba(18,63,54,0.5)] outline-none transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] data-[ending-style]:translate-y-full data-[starting-style]:translate-y-full motion-reduce:transition-none md:hidden">
                <div className="flex items-center justify-between border-b border-[var(--ink-soft)]/10 px-5 py-3">
                  <Dialog.Title className="text-base font-semibold text-[var(--ink)]">
                    {tx(copy.filters)}
                  </Dialog.Title>
                  <Dialog.Close
                    className="-mr-2 flex size-10 items-center justify-center rounded-full text-[var(--ink-soft)] hover:bg-[var(--mist)]"
                    aria-label={tx(copy.close)}
                  >
                    <X className="size-5" aria-hidden />
                  </Dialog.Close>
                </div>
                <div className="flex-1 space-y-5 overflow-y-auto px-5 py-4">
                  <div className="space-y-2">
                    <p className="text-xs font-medium text-[var(--ink-soft)]">
                      {tx(copy.tourFromDaNang)}
                    </p>
                    {renderHubChips()}
                  </div>
                  <div className="space-y-2">
                    <p className="text-xs font-medium text-[var(--ink-soft)]">
                      {tx(copy.tourRegion)}
                    </p>
                    <p className="text-xs text-[var(--ink-soft)]/80">{tx(copy.tourRegionMultiHint)}</p>
                    {renderRegionChips()}
                  </div>
                  <div className="space-y-2">
                    <p className="text-xs font-medium text-[var(--ink-soft)]">
                      {tx(copy.tourLength)}
                    </p>
                    {renderFormatChips()}
                  </div>
                </div>
                <div className="flex items-center justify-between gap-3 border-t border-[var(--ink-soft)]/10 px-5 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
                  <button
                    type="button"
                    onClick={resetFilters}
                    className="h-11 px-1 text-sm font-medium text-[var(--ink)] underline underline-offset-4"
                  >
                    {tx(copy.resetFilters)}
                  </button>
                  <Button
                    type="button"
                    onClick={() => setSheetOpen(false)}
                    className="h-11 min-w-[9rem] rounded-full bg-[var(--jade)] px-6 text-white hover:bg-[var(--jade-deep)]"
                  >
                    {tx(copy.showTours)}
                  </Button>
                </div>
              </Dialog.Popup>
            </Dialog.Portal>
          </Dialog.Root>
          {renderSort("tour-sort-mobile")}
        </div>
      </div>

      {/* Desktop / tablet: AI search + region + duration + sort */}
      <div className="hidden space-y-4 md:block">
        <div className="rounded-2xl border border-[var(--ink-soft)]/12 bg-white p-4 shadow-[0_18px_50px_-28px_rgba(18,63,54,0.28)] md:p-5">
          <div className="flex flex-wrap items-center gap-3">{renderAiSearch()}</div>
          <div className="mt-4 flex flex-col gap-3 border-t border-[var(--ink-soft)]/10 pt-4">
            <div className="flex min-w-0 flex-wrap items-center gap-2">
              <span className="inline-flex shrink-0 items-center gap-1.5 text-sm text-[var(--ink-soft)]">
                <MapPin className="size-3.5 text-[var(--jade-deep)]" aria-hidden />
                {tx(copy.tourRegion)}:
              </span>
              <Select
                multiple
                items={[
                  { value: "all", label: tx(copy.tourAllRegions) },
                  ...regions.map((item) => ({ value: regionKey(item), label: txTitle(item) })),
                ]}
                value={selectedRegions.length > 0 ? selectedRegions : ["all"]}
                onValueChange={(value) => {
                  const next = value as string[];
                  if (selectedRegions.length > 0 && next.includes("all")) {
                    setSelectedRegions([]);
                    return;
                  }
                  setSelectedRegions(next.filter((item) => item !== "all"));
                }}
              >
                <SelectTrigger
                  aria-label={tx(copy.tourRegion)}
                  className="h-9 w-auto max-w-[18rem] min-w-[9rem] rounded-full shadow-none"
                >
                  <SelectValue className="truncate whitespace-nowrap">
                    {() => {
                      if (selectedRegions.length === 0) return tx(copy.tourAllRegions);
                      const first = regions.find((item) => regionKey(item) === selectedRegions[0]);
                      const label = first ? txTitle(first) : "";
                      return selectedRegions.length === 1
                        ? label
                        : `${label} +${selectedRegions.length - 1}`;
                    }}
                  </SelectValue>
                </SelectTrigger>
                <SelectContent className="w-max min-w-[max(var(--anchor-width),15rem)]">
                  <SelectGroup>
                    <SelectLabel>{tx(copy.tourRegionMultiHint)}</SelectLabel>
                    <SelectItem value="all">{tx(copy.tourAllRegions)}</SelectItem>
                    {regions.map((item) => (
                      <SelectItem key={regionKey(item)} value={regionKey(item)}>
                        {txTitle(item)}
                      </SelectItem>
                    ))}
                  </SelectGroup>
                </SelectContent>
              </Select>
              {renderHubChips()}
            </div>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
              {renderFormatChips()}
              {renderSort("tour-sort")}
            </div>
          </div>
        </div>
      </div>

      {understood ? (
        <p className="text-sm text-[var(--jade-deep)]" aria-live="polite">
          <span className="font-medium">{tx(copy.aiSearchUnderstood)}:</span>{" "}
          {tx(understood)}
        </p>
      ) : null}

      <p className="text-sm text-[var(--ink-soft)]" aria-live="polite">
        {visible.length} {tx(copy.toursFound)}
      </p>

      {visible.length === 0 ? (
        <div className="rounded-3xl border border-[var(--ink-soft)]/10 bg-white/80 px-5 py-10 text-center text-sm text-[var(--ink-soft)]">
          <p>{tx(copy.emptyTours)}</p>
          {filtered ? (
            <button
              type="button"
              onClick={resetFilters}
              className="mt-3 font-medium text-[var(--jade-deep)] underline underline-offset-4"
            >
              {tx(copy.resetFilters)}
            </button>
          ) : null}
        </div>
      ) : (
        <div className="grid gap-4 sm:gap-5 md:grid-cols-2 md:gap-6 xl:grid-cols-3">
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
