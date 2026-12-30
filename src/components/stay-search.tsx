"use client";

import { useEffect, useMemo, useState, useTransition } from "react";
import dynamic from "next/dynamic";
import { Dialog } from "@base-ui/react/dialog";
import {
  Building2,
  Home,
  Hotel,
  LayoutGrid,
  Map as MapIcon,
  MapPin,
  Plane,
  Search,
  SlidersHorizontal,
  Snowflake,
  Umbrella,
  Users,
  Wifi,
  X,
} from "lucide-react";
import { DateRangeFields } from "@/components/date-range-fields";
import { ErrorBlock, LoadingBlock } from "@/components/loading-block";
import { FadeIn } from "@/components/fade-in";
import { HomestayCard } from "@/components/homestay-card";
import { useLocale } from "@/components/locale-provider";
import { Button } from "@/components/ui/button";
import { GuestStepper } from "@/components/ui/guest-stepper";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { fetchHomestays, interpretCatalogSearch } from "@/lib/api";
import { formatDateRange, nightsBetween } from "@/lib/dates";
import type { Homestay, LocalizedString } from "@/lib/types";
import { cn } from "@/lib/utils";

const StaysMap = dynamic(
  () => import("@/components/stays-map").then((mod) => mod.StaysMap),
  {
    ssr: false,
    loading: () => (
      <div className="h-[62svh] min-h-[22rem] animate-pulse rounded-[1.75rem] bg-[var(--jade)]/5 md:h-[34rem]" />
    ),
  },
);

export const STAY_TYPES = [
  { value: "", labelKey: "stayTypeAll" as const, Icon: Building2 },
  { value: "homestay", labelKey: "stayTypeHomestay" as const, Icon: Home },
  { value: "hotel", labelKey: "stayTypeHotel" as const, Icon: Hotel },
] as const;

export const FILTER_TAGS = [
  { value: "", labelKey: "filterAll" as const, Icon: null },
  { value: "beach", labelKey: "filterBeach" as const, Icon: Umbrella },
  { value: "city-center", labelKey: "filterCityCenter" as const, Icon: Building2 },
  { value: "near-airport", labelKey: "filterAirport" as const, Icon: Plane },
  { value: "family", labelKey: "filterFamily" as const, Icon: Users },
  { value: "wifi", labelKey: "filterWifi" as const, Icon: Wifi },
  { value: "ac", labelKey: "filterAc" as const, Icon: Snowflake },
];

const NEIGHBORHOODS = [
  { value: "My Khe", label: { en: "My Khe", my: "မီခေ", vi: "Mỹ Khê" } },
  { value: "My An", label: { en: "My An", my: "မီအန်", vi: "Mỹ An" } },
  { value: "Hai Chau", label: { en: "Hai Chau", my: "ဟိုင်ချောင်", vi: "Hải Châu" } },
  { value: "Son Tra", label: { en: "Son Tra", my: "ဆွန်ထရာ", vi: "Sơn Trà" } },
  { value: "Hoa Vang", label: { en: "Hoa Vang", my: "ဟွာဗန်း", vi: "Hòa Vang" } },
  { value: "Ngu Hanh Son", label: { en: "Ngu Hanh Son", my: "ငူဟန်ဆွန်", vi: "Ngũ Hành Sơn" } },
];

export function StaySearch({ initialStays }: { initialStays: Homestay[] }) {
  const { locale, copy, tx } = useLocale();
  const [pending, startTransition] = useTransition();
  const [stays, setStays] = useState(initialStays);
  const [error, setError] = useState<string | null>(null);
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState(2);
  const [neighborhood, setNeighborhood] = useState("");
  const [stayType, setStayType] = useState("");
  const [tag, setTag] = useState("");
  const [q, setQ] = useState("");
  const [hasSearched, setHasSearched] = useState(false);
  const [sheetOpen, setSheetOpen] = useState(false);
  const [view, setView] = useState<"list" | "map">("list");
  const [understood, setUnderstood] = useState<LocalizedString | null>(null);
  const [aiPending, setAiPending] = useState(false);
  const [visibleCount, setVisibleCount] = useState(9);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- syncs form state with its inputs
    if (!hasSearched) setStays(initialStays);
  }, [initialStays, hasSearched]);

  const nights = nightsBetween(checkIn, checkOut);
  const hasDates = nights > 0;

  const resultLabel = `${stays.length} ${tx(copy.staysFound)}`;

  const neighborhoodLabel = NEIGHBORHOODS.find(
    (item) => item.value === neighborhood,
  )?.label;

  const stayTypeLabel = STAY_TYPES.find((item) => item.value === stayType);
  const tagLabel = FILTER_TAGS.find((item) => item.value === tag);
  const chipFilterCount = (stayType ? 1 : 0) + (tag ? 1 : 0);

  const summary = [
    hasDates ? formatDateRange(checkIn, checkOut, locale) : tx(copy.anyDates),
    `${guests} ${tx(guests === 1 ? copy.guestOne : copy.guestMany)}`,
    neighborhoodLabel ? tx(neighborhoodLabel) : null,
    stayType && stayTypeLabel ? tx(copy[stayTypeLabel.labelKey]) : null,
    tag && tagLabel ? tx(copy[tagLabel.labelKey]) : null,
  ]
    .filter(Boolean)
    .join(" · ");

  const stayQuery = useMemo(() => {
    const params = new URLSearchParams();
    if (hasDates) {
      params.set("checkIn", checkIn);
      params.set("checkOut", checkOut);
    }
    params.set("guests", String(guests));
    return params.toString();
  }, [checkIn, checkOut, guests, hasDates]);

  function runSearch(nextTag = tag, nextStayType = stayType) {
    setError(null);
    setHasSearched(true);
    const nextCheckIn = checkIn;
    const nextCheckOut = checkOut;
    const nextHasDates = nightsBetween(nextCheckIn, nextCheckOut) > 0;
    startTransition(async () => {
      try {
        const data = await fetchHomestays({
          guests,
          neighborhood: neighborhood || undefined,
          tag: nextTag || undefined,
          stayType: nextStayType || undefined,
          q: q.trim() || undefined,
          checkIn: nextHasDates ? nextCheckIn : undefined,
          checkOut: nextHasDates ? nextCheckOut : undefined,
        });
        setStays(data);
      } catch {
        setError("load");
      }
    });
  }

  /** Submit search; when query text is present, interpret with AI first. */
  function submitSearch(options?: { closeSheet?: boolean }) {
    setError(null);
    setHasSearched(true);
    const query = q.trim();
    startTransition(async () => {
      try {
        let nextGuests = guests;
        let nextNeighborhood = neighborhood;
        let nextTag = tag;
        let nextStayType = stayType;
        let nextQ = query;
        let nextCheckIn = checkIn;
        let nextCheckOut = checkOut;

        if (query) {
          setAiPending(true);
          try {
            const interpreted = await interpretCatalogSearch(query, "stays");
            const filters = interpreted.stays;
            if (filters) {
              const fromGemini = interpreted.source === "gemini";
              if (filters.guests != null) {
                nextGuests = filters.guests;
                setGuests(filters.guests);
              }
              if (filters.neighborhood) {
                nextNeighborhood = filters.neighborhood;
                setNeighborhood(filters.neighborhood);
              } else if (fromGemini) {
                nextNeighborhood = "";
                setNeighborhood("");
              }
              if (filters.tag) {
                nextTag = filters.tag;
                setTag(filters.tag);
              } else if (fromGemini) {
                nextTag = "";
                setTag("");
              }
              if (filters.stayType) {
                nextStayType = filters.stayType;
                setStayType(filters.stayType);
              } else if (fromGemini) {
                nextStayType = "";
                setStayType("");
              }
              if (filters.q != null) {
                nextQ = filters.q;
                setQ(filters.q);
              } else if (fromGemini) {
                nextQ = "";
                setQ("");
              }
              if (filters.checkIn && filters.checkOut) {
                nextCheckIn = filters.checkIn;
                nextCheckOut = filters.checkOut;
                setCheckIn(filters.checkIn);
                setCheckOut(filters.checkOut);
              } else if (fromGemini) {
                nextCheckIn = "";
                nextCheckOut = "";
                setCheckIn("");
                setCheckOut("");
              }
            }
            setUnderstood(
              interpreted.source === "gemini" ? interpreted.understood : null,
            );
          } catch {
            setUnderstood(null);
          } finally {
            setAiPending(false);
          }
        } else {
          setUnderstood(null);
        }

        const nextHasDates = nightsBetween(nextCheckIn, nextCheckOut) > 0;
        const data = await fetchHomestays({
          guests: nextGuests,
          neighborhood: nextNeighborhood || undefined,
          tag: nextTag || undefined,
          stayType: nextStayType || undefined,
          q: nextQ || undefined,
          checkIn: nextHasDates ? nextCheckIn : undefined,
          checkOut: nextHasDates ? nextCheckOut : undefined,
        });
        setStays(data);
        setVisibleCount(9);
        if (options?.closeSheet) setSheetOpen(false);
      } catch {
        setError("load");
        setAiPending(false);
      }
    });
  }

  function clearSearch() {
    setStayType("");
    setTag("");
    setQ("");
    setCheckIn("");
    setCheckOut("");
    setGuests(2);
    setNeighborhood("");
    setUnderstood(null);
    setError(null);
    setHasSearched(false);
    startTransition(async () => {
      try {
        const data = await fetchHomestays({ guests: 2 });
        setStays(data);
      } catch {
        setError("load");
      }
    });
  }

  function renderQuery(prefix: string, className?: string, hideLabel = false) {
    return (
      <div className={cn("flex min-w-0 flex-col gap-1.5", className)}>
        <Label htmlFor={`${prefix}-q`} className={cn(hideLabel && "sr-only")}>
          {tx(copy.searchStay)}
        </Label>
        <div className="relative">
          <Search
            className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-[var(--ink-soft)]"
            aria-hidden
          />
          <Input
            id={`${prefix}-q`}
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder={tx(copy.aiSearchPlaceholder)}
            className="shadow-none pl-9"
          />
        </div>
      </div>
    );
  }

  function renderDates(prefix: string, className?: string) {
    return (
      <DateRangeFields
        idPrefix={prefix}
        className={className}
        checkIn={checkIn}
        checkOut={checkOut}
        onChange={(next) => {
          setCheckIn(next.checkIn);
          setCheckOut(next.checkOut);
        }}
      />
    );
  }

  function renderGuests(prefix: string) {
    return (
      <div className="flex min-w-0 flex-col gap-1.5">
        <Label htmlFor={`${prefix}-guests`} className="inline-flex items-center gap-1.5">
          <Users className="size-3.5 text-[var(--jade-deep)]" aria-hidden />
          {tx(copy.formGuests)}
        </Label>
        <GuestStepper id={`${prefix}-guests`} value={guests} onChange={setGuests} />
      </div>
    );
  }

  function renderNeighborhood(prefix: string) {
    return (
      <div className="flex min-w-0 flex-col gap-1.5">
        <Label
          htmlFor={`${prefix}-neighborhood`}
          className="inline-flex items-center gap-1.5"
        >
          <MapPin className="size-3.5 text-[var(--jade-deep)]" aria-hidden />
          {tx(copy.neighborhood)}
        </Label>
        <Select
          items={[
            { value: "any", label: tx(copy.anyNeighborhood) },
            ...NEIGHBORHOODS.map((item) => ({ value: item.value, label: tx(item.label) })),
          ]}
          value={neighborhood || "any"}
          onValueChange={(value) =>
            setNeighborhood(!value || value === "any" ? "" : value)
          }
        >
          <SelectTrigger id={`${prefix}-neighborhood`} className="shadow-none">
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
    );
  }

  function renderStayTypeChips(immediate: boolean, labeled = false) {
    return (
      <div className={cn(labeled && "space-y-2")}>
        {labeled ? (
          <p className="text-xs font-medium text-[var(--ink-soft)]">{tx(copy.stayTypeAll)}</p>
        ) : null}
        <div
          role="group"
          aria-label={tx(copy.stayTypeAll)}
          className="flex flex-wrap gap-2"
        >
          {STAY_TYPES.map((item) => {
            const active = stayType === item.value;
            const Icon = item.Icon;
            return (
              <button
                key={item.value || "stay-all"}
                type="button"
                aria-pressed={active}
                disabled={aiPending || pending}
                onClick={() => {
                  setStayType(item.value);
                  if (immediate) runSearch(tag, item.value);
                }}
                className={cn(
                  "inline-flex h-9 shrink-0 items-center gap-1.5 rounded-full border px-4 text-sm font-medium transition-colors md:h-8 md:px-3 md:text-xs disabled:opacity-50",
                  active
                    ? "border-[var(--jade-deep)] bg-[var(--jade-deep)] text-white"
                    : "border-[var(--ink)]/25 bg-white text-[var(--ink)] hover:border-[var(--jade)]/40",
                )}
              >
                <Icon className="size-3.5" aria-hidden />
                {tx(copy[item.labelKey])}
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  function renderTagChips(immediate: boolean, labeled = false) {
    return (
      <div className={cn(labeled && "space-y-2")}>
        {labeled ? (
          <p className="text-xs font-medium text-[var(--ink-soft)]">{tx(copy.filterAll)}</p>
        ) : null}
        <div role="group" aria-label={tx(copy.filterAll)} className="flex flex-wrap gap-2">
          {FILTER_TAGS.map((item) => {
            const active = tag === item.value;
            const Icon = item.Icon;
            return (
              <button
                key={item.value || "all"}
                type="button"
                aria-pressed={active}
                disabled={aiPending || pending}
                onClick={() => {
                  setTag(item.value);
                  if (immediate) runSearch(item.value, stayType);
                }}
                className={cn(
                  "inline-flex h-9 shrink-0 items-center gap-1.5 rounded-full border px-4 text-sm font-medium transition-colors md:h-8 md:px-3 md:text-xs disabled:opacity-50",
                  active
                    ? "border-[var(--jade-deep)] bg-[var(--jade-deep)] text-white"
                    : "border-[var(--ink)]/25 bg-white text-[var(--ink)] hover:border-[var(--jade)]/40",
                )}
              >
                {Icon ? <Icon className="size-3.5" aria-hidden /> : null}
                {tx(copy[item.labelKey])}
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 md:space-y-8">
      {/* Mobile: one summary pill that opens the filter sheet */}
      <Dialog.Root open={sheetOpen} onOpenChange={setSheetOpen}>
        <Dialog.Trigger
          className="flex w-full items-center gap-3 rounded-full border border-[var(--ink-soft)]/10 bg-white py-2 pr-2 pl-4 text-left shadow-[0_18px_50px_-28px_rgba(18,63,54,0.45)] outline-none focus-visible:ring-4 focus-visible:ring-[color:color-mix(in_oklab,var(--jade)_18%,transparent)] md:hidden"
        >
          <Search className="size-5 shrink-0 text-[var(--jade-deep)]" aria-hidden />
          <span className="min-w-0 flex-1">
            <span className="block truncate text-sm font-semibold text-[var(--ink)]">
              {q.trim() || tx(copy.searchStay)}
            </span>
            <span className="block truncate text-xs text-[var(--ink-soft)]">
              {summary}
            </span>
          </span>
          <span className="relative flex size-10 shrink-0 items-center justify-center rounded-full border border-[var(--ink-soft)]/15 text-[var(--jade-deep)]">
            <SlidersHorizontal className="size-4" aria-hidden />
            {chipFilterCount > 0 ? (
              <span className="absolute -top-0.5 -right-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[var(--lantern)] px-1 text-[10px] font-semibold text-white tabular-nums">
                {chipFilterCount}
              </span>
            ) : null}
            <span className="sr-only">{tx(copy.editSearch)}</span>
          </span>
        </Dialog.Trigger>
        <Dialog.Portal>
          <Dialog.Backdrop className="fixed inset-0 z-50 bg-[var(--jade-deep)]/40 transition-opacity duration-200 data-[ending-style]:opacity-0 data-[starting-style]:opacity-0 md:hidden" />
          <Dialog.Popup className="fixed inset-x-0 bottom-0 z-50 flex max-h-[90svh] flex-col rounded-t-[1.75rem] bg-white shadow-[0_-24px_60px_-30px_rgba(18,63,54,0.5)] outline-none transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] data-[ending-style]:translate-y-full data-[starting-style]:translate-y-full motion-reduce:transition-none md:hidden">
            <div className="flex items-center justify-between border-b border-[var(--ink-soft)]/10 px-5 py-3">
              <Dialog.Title className="text-base font-semibold text-[var(--ink)]">
                {tx(copy.searchStay)}
              </Dialog.Title>
              <Dialog.Close
                className="-mr-2 flex size-10 items-center justify-center rounded-full text-[var(--ink-soft)] hover:bg-[var(--mist)]"
                aria-label={tx(copy.close)}
              >
                <X className="size-5" aria-hidden />
              </Dialog.Close>
            </div>
            <form
              className="flex min-h-0 flex-1 flex-col"
              onSubmit={(event) => {
                event.preventDefault();
                submitSearch({ closeSheet: true });
              }}
            >
              <div className="flex-1 space-y-4 overflow-y-auto px-5 py-4">
                {renderQuery("sheet", undefined, true)}
                {renderDates("sheet")}
                {renderGuests("sheet")}
                {renderNeighborhood("sheet")}
                {renderStayTypeChips(false, true)}
                {renderTagChips(false, true)}
              </div>
              <div className="flex items-center justify-between gap-3 border-t border-[var(--ink-soft)]/10 px-5 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
                <button
                  type="button"
                  onClick={clearSearch}
                  className="h-11 px-1 text-sm font-medium text-[var(--ink)] underline underline-offset-4"
                >
                  {tx(copy.clearSearch)}
                </button>
                <Button
                  type="submit"
                  disabled={pending || aiPending}
                  className="h-11 min-w-[9rem] rounded-full bg-[var(--jade)] px-6 text-white hover:bg-[var(--jade-deep)]"
                >
                  {aiPending
                    ? tx(copy.aiSearchSearching)
                    : pending
                      ? tx(copy.searching)
                      : tx(copy.showStays)}
                </Button>
              </div>
            </form>
          </Dialog.Popup>
        </Dialog.Portal>
      </Dialog.Root>

      {/* Tablet: search + 4 filters · Desktop xl: single bar */}
      <form
        className="hidden rounded-[1.75rem] border border-[var(--ink-soft)]/10 bg-white p-5 shadow-[0_18px_50px_-28px_rgba(18,63,54,0.35)] md:block"
        onSubmit={(event) => {
          event.preventDefault();
          submitSearch();
        }}
      >
        <div className="grid grid-cols-2 items-end gap-3 xl:grid-cols-[minmax(0,1.35fr)_minmax(0,1.6fr)_repeat(2,minmax(0,0.95fr))_auto]">
          {renderQuery("inline", "col-span-2 xl:col-span-1")}
          {renderDates("inline", "col-span-2 min-w-0 xl:col-span-1")}
          {renderGuests("inline")}
          {renderNeighborhood("inline")}
          <div className="col-span-2 flex justify-end xl:col-span-1">
            <Button
              type="submit"
              disabled={pending || aiPending}
              className="inline-flex h-11 min-w-[10rem] items-center justify-center gap-2 rounded-full bg-[var(--jade-deep)] px-5 text-white hover:bg-[var(--jade)] xl:w-full xl:min-w-[7.5rem]"
            >
              <Search className="size-4" aria-hidden />
              {aiPending
                ? tx(copy.aiSearchSearching)
                : pending
                  ? tx(copy.searching)
                  : tx(copy.searchCta)}
            </Button>
          </div>
        </div>
      </form>

      {/* Desktop / tablet: stay type + amenity chips in one row */}
      <div className="hidden items-center gap-3 overflow-x-auto md:flex">
        {renderStayTypeChips(true)}
        <span className="h-7 w-px shrink-0 bg-[var(--ink-soft)]/25" aria-hidden />
        {renderTagChips(true)}
      </div>

      {understood ? (
        <p className="text-sm text-[var(--jade-deep)]" aria-live="polite">
          <span className="font-medium">{tx(copy.aiSearchUnderstood)}:</span>{" "}
          {tx(understood)}
        </p>
      ) : null}

      <div className="flex flex-wrap items-end justify-between gap-x-4 gap-y-3">
        <div>
          <p className="text-xs font-semibold tracking-[0.16em] text-[var(--lantern)] uppercase">
            {tx(copy.cityDaNang)}
          </p>
          <p className="mt-1 text-sm text-[var(--ink-soft)]">{resultLabel}</p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <p className="hidden items-center gap-1.5 rounded-full bg-[var(--jade)]/10 px-3 py-1 text-xs font-medium text-[var(--jade-deep)] sm:inline-flex">
            <span className="size-1.5 rounded-full bg-[var(--jade)]" aria-hidden />
            {tx(copy.inquiryBadge)}
          </p>
          <div
            role="group"
            aria-label={`${tx(copy.viewList)} / ${tx(copy.viewMap)}`}
            className="inline-flex rounded-full border border-[var(--ink-soft)]/15 bg-white p-1"
          >
            {(
              [
                { key: "list", label: copy.viewList, Icon: LayoutGrid },
                { key: "map", label: copy.viewMap, Icon: MapIcon },
              ] as const
            ).map(({ key, label, Icon }) => (
              <button
                key={key}
                type="button"
                aria-pressed={view === key}
                onClick={() => setView(key)}
                className={cn(
                  "inline-flex h-8 items-center gap-1.5 rounded-full px-3 text-xs font-medium transition-colors",
                  view === key
                    ? "bg-[var(--jade-deep)] text-white"
                    : "text-[var(--ink-soft)] hover:text-[var(--ink)]",
                )}
              >
                <Icon className="size-3.5" aria-hidden />
                {tx(label)}
              </button>
            ))}
          </div>
        </div>
      </div>

      {error ? <ErrorBlock onRetry={() => runSearch()} /> : null}

      {!error && !hasSearched && pending ? <LoadingBlock /> : null}

      {!error && stays.length === 0 && !pending ? (
        <p className="rounded-3xl border border-[var(--ink-soft)]/10 bg-white/80 px-5 py-10 text-center text-sm text-[var(--ink-soft)]">
          {tx(copy.emptyHomestays)}
        </p>
      ) : null}

      {!error && stays.length > 0 && view === "map" ? (
        <div className={cn(pending && "opacity-60 transition-opacity")} aria-busy={pending}>
          <StaysMap stays={stays} query={stayQuery} nights={nights} />
        </div>
      ) : null}

      {!error && stays.length > 0 && view === "list" ? (
        <div className="space-y-6">
          <div
            className={cn(
              "grid gap-4 sm:gap-5 md:grid-cols-2 md:gap-6 xl:grid-cols-3",
              pending && "opacity-60 transition-opacity",
            )}
            aria-busy={pending}
          >
            {stays.slice(0, visibleCount).map((stay, i) => (
              <FadeIn key={stay.slug} delayMs={Math.min(i, 5) * 35}>
                <HomestayCard stay={stay} query={stayQuery} nights={nights} />
              </FadeIn>
            ))}
          </div>
          {stays.length > visibleCount ? (
            <div className="flex justify-center">
              <Button
                type="button"
                variant="outline"
                className="rounded-full px-6"
                onClick={() => setVisibleCount((n) => n + 9)}
              >
                {tx(copy.showMoreStays)} ({stays.length - visibleCount})
              </Button>
            </div>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
