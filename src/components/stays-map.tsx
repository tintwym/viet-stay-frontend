"use client";

import "leaflet/dist/leaflet.css";
import { useEffect, useMemo, useRef, useState } from "react";
import Image from "@/components/catalog-image";
import Link from "next/link";
import { MapPin, X } from "lucide-react";
import type { Map as LeafletMap, Marker, TileLayer } from "leaflet";
import { useFormatPrice } from "@/components/currency-provider";
import { useLocale } from "@/components/locale-provider";
import { estimateStayPrice } from "@/lib/stay-pricing";
import { resolveMapTiles } from "@/lib/map-tiles";
import type { Homestay } from "@/lib/types";

const DA_NANG: [number, number] = [16.0544, 108.2022];
const tileConfig = resolveMapTiles();

function pinHtml(priceLabel: string, active: boolean) {
  return `<span class="stay-pin${active ? " stay-pin--active" : ""}">${priceLabel}</span>`;
}

function MapFallback({
  stays,
  query,
  reason,
}: {
  stays: Homestay[];
  query?: string;
  reason: "no-tiles" | "tile-error";
}) {
  const { copy, tx, txTitle, locale } = useLocale();
  const formatPrice = useFormatPrice();
  return (
    <div className="relative isolate h-[62svh] min-h-[22rem] overflow-hidden rounded-[1.75rem] border border-[var(--ink-soft)]/10 bg-[var(--mist)] md:h-[34rem]">
      <Image
        src="/images/stays/da-nang-hero.jpg"
        alt={
          locale === "vi"
            ? "Bờ biển Đà Nẵng trong nắng"
            : locale === "my"
              ? "နေရောင်အောက် ဒါနန်း ကမ်းရိုးတန်း"
              : "Sunlit Da Nang coastline"
        }
        fill
        className="object-cover opacity-90"
        sizes="(max-width: 768px) 100vw, 70vw"
      />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,color-mix(in_oklab,var(--jade-deep)_55%,transparent)_0%,color-mix(in_oklab,var(--mist)_92%,white)_78%)]" />
      <div className="relative flex h-full flex-col justify-end p-4 md:p-6">
        <p className="inline-flex w-fit items-center gap-2 rounded-full bg-white/90 px-3 py-1.5 text-xs font-medium text-[var(--jade-deep)] shadow-sm">
          <MapPin className="size-3.5" aria-hidden />
          {reason === "tile-error" ? tx(copy.mapUnavailable) : tx(copy.mapUnavailableConfig)}
        </p>
        <ul className="mt-4 max-h-[46%] space-y-2 overflow-y-auto rounded-2xl bg-white/92 p-3 shadow-[0_18px_50px_-28px_rgba(18,63,54,0.45)] backdrop-blur-sm">
          {stays.map((stay) => (
            <li key={stay.slug}>
              <Link
                href={`/homestays/${stay.slug}${query ? `?${query}` : ""}`}
                className="flex items-center justify-between gap-3 rounded-xl px-2 py-2 text-sm hover:bg-[var(--mist)]"
              >
                <span className="min-w-0">
                  <span className="block truncate font-medium text-[var(--ink)]">
                    {txTitle(stay.title)}
                  </span>
                  <span className="block truncate text-xs text-[var(--ink-soft)]">
                    {tx(stay.neighborhood)}
                  </span>
                </span>
                <span className="shrink-0 font-semibold text-[var(--jade-deep)]">
                  {formatPrice(stay.priceFromUsd)}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export function StaysMap({
  stays,
  query,
  nights = 0,
}: {
  stays: Homestay[];
  query?: string;
  nights?: number;
}) {
  const { copy, tx, txTitle } = useLocale();
  const formatPrice = useFormatPrice();
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<LeafletMap | null>(null);
  const tileLayerRef = useRef<TileLayer | null>(null);
  const markersRef = useRef<Map<string, Marker>>(new Map());
  const leafletRef = useRef<typeof import("leaflet") | null>(null);
  const [ready, setReady] = useState(false);
  const [tileFailed, setTileFailed] = useState(false);
  const [selected, setSelected] = useState<string | null>(null);
  const [staysKey, setStaysKey] = useState(() => stays.map((s) => s.slug).join(","));
  const nextStaysKey = stays.map((s) => s.slug).join(",");
  if (nextStaysKey !== staysKey) {
    setStaysKey(nextStaysKey);
    if (selected && !stays.some((stay) => stay.slug === selected)) {
      setSelected(null);
    }
  }

  const useInteractiveMap = tileConfig.kind === "layer" && !tileFailed;

  useEffect(() => {
    if (!useInteractiveMap) return;

    let cancelled = false;
    let tileErrors = 0;
    import("leaflet").then((L) => {
      if (cancelled || !containerRef.current || mapRef.current) return;
      leafletRef.current = L;
      const map = L.map(containerRef.current, {
        center: DA_NANG,
        zoom: 12,
        zoomControl: false,
        attributionControl: true,
      });
      L.control.zoom({ position: "topright" }).addTo(map);

      const { layer } = tileConfig;
      const tiles = L.tileLayer(layer.url, {
        maxZoom: layer.mapbox ? 18 : 19,
        ...(layer.subdomains ? { subdomains: layer.subdomains } : {}),
        ...(layer.mapbox ? { tileSize: 512, zoomOffset: -1 } : {}),
        attribution: layer.attribution,
      });
      tiles.on("tileerror", () => {
        tileErrors += 1;
        if (tileErrors >= 4) setTileFailed(true);
      });
      tiles.addTo(map);
      tileLayerRef.current = tiles;

      map.on("click", () => setSelected(null));
      mapRef.current = map;
      setReady(true);
    });
    const markers = markersRef.current;
    return () => {
      cancelled = true;
      tileLayerRef.current = null;
      mapRef.current?.remove();
      mapRef.current = null;
      markers.clear();
      setReady(false);
    };
  }, [useInteractiveMap]);

  useEffect(() => {
    const L = leafletRef.current;
    const map = mapRef.current;
    if (!ready || !L || !map) return;

    markersRef.current.forEach((marker) => marker.remove());
    markersRef.current.clear();

    stays.forEach((stay) => {
      const marker = L.marker([stay.lat, stay.lng], {
        icon: L.divIcon({
          className: "stay-pin-wrap",
          html: pinHtml(formatPrice(stay.priceFromUsd), false),
          iconSize: [56, 30],
          iconAnchor: [28, 15],
        }),
        keyboard: true,
        title: txTitle(stay.title),
        riseOnHover: true,
      });
      marker.on("click", (event) => {
        L.DomEvent.stopPropagation(event);
        setSelected(stay.slug);
      });
      marker.addTo(map);
      markersRef.current.set(stay.slug, marker);
    });

    if (stays.length > 1) {
      map.fitBounds(
        L.latLngBounds(stays.map((stay) => [stay.lat, stay.lng] as [number, number])),
        { padding: [48, 48], maxZoom: 14 },
      );
    } else if (stays.length === 1) {
      map.setView([stays[0].lat, stays[0].lng], 14);
    }
  }, [ready, stays, tx, formatPrice]);

  useEffect(() => {
    const L = leafletRef.current;
    if (!ready || !L) return;
    markersRef.current.forEach((marker, slug) => {
      const stay = stays.find((item) => item.slug === slug);
      if (!stay) return;
      marker.setIcon(
        L.divIcon({
          className: "stay-pin-wrap",
          html: pinHtml(formatPrice(stay.priceFromUsd), slug === selected),
          iconSize: [56, 30],
          iconAnchor: [28, 15],
        }),
      );
      marker.setZIndexOffset(slug === selected ? 1000 : 0);
    });
  }, [ready, selected, stays, formatPrice]);

  const active = useMemo(
    () => stays.find((stay) => stay.slug === selected) ?? null,
    [selected, stays],
  );

  const activeEstimate = useMemo(() => {
    if (!active || nights <= 0) return null;
    return estimateStayPrice(active.priceFromUsd, nights);
  }, [active, nights]);

  if (tileConfig.kind === "fallback" || tileFailed) {
    return (
      <MapFallback
        stays={stays}
        query={query}
        reason={tileFailed ? "tile-error" : "no-tiles"}
      />
    );
  }

  return (
    <div className="relative isolate h-[62svh] min-h-[22rem] overflow-hidden rounded-[1.75rem] border border-[var(--ink-soft)]/10 bg-[var(--mist)] md:h-[34rem]">
      <div ref={containerRef} className="absolute inset-0" />
      {!ready ? (
        <p className="absolute inset-0 flex items-center justify-center text-sm text-[var(--ink-soft)]">
          {tx(copy.mapLoading)}
        </p>
      ) : null}

      {active ? (
        <div className="absolute inset-x-3 bottom-3 z-[500] md:right-auto md:left-4 md:w-[22rem]">
          <div className="relative flex overflow-hidden rounded-2xl bg-white shadow-[0_18px_50px_-20px_rgba(18,63,54,0.55)]">
            <Link
              href={`/homestays/${active.slug}${query ? `?${query}` : ""}`}
              className="flex min-w-0 flex-1 outline-none focus-visible:ring-4 focus-visible:ring-[var(--jade)]/30"
            >
              <span className="relative w-28 shrink-0 self-stretch">
                <Image
                  src={active.image}
                  alt={tx(active.imageAlt)}
                  fill
                  sizes="112px"
                  className="object-cover"
                />
              </span>
              <span className="min-w-0 flex-1 p-3 pr-10">
                <span className="block truncate text-xs tracking-wide text-[var(--ink-soft)] uppercase">
                  {tx(active.neighborhood)}
                </span>
                <span className="mt-0.5 block truncate font-[family-name:var(--font-display),family-name:var(--font-myanmar)] text-lg leading-tight text-[var(--ink)]">
                  {txTitle(active.title)}
                </span>
                <span className="mt-1 block text-sm text-[var(--ink)]">
                  <span className="font-semibold">{formatPrice(active.priceFromUsd)}</span>
                  <span className="text-[var(--ink-soft)]"> {tx(copy.perNight)}</span>
                  {activeEstimate ? (
                    <span className="text-[var(--ink-soft)]">
                      {" "}
                      · {formatPrice(activeEstimate.totalUsd)}
                    </span>
                  ) : null}
                </span>
              </span>
            </Link>
            <button
              type="button"
              onClick={() => setSelected(null)}
              aria-label={tx(copy.close)}
              className="absolute top-2 right-2 flex size-8 items-center justify-center rounded-full bg-white/90 text-[var(--ink-soft)] hover:bg-[var(--mist)]"
            >
              <X className="size-4" aria-hidden />
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}