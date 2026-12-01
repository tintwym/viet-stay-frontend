"use client";

import "leaflet/dist/leaflet.css";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Star, X } from "lucide-react";
import type { Map as LeafletMap, Marker } from "leaflet";
import { useLocale } from "@/components/locale-provider";
import type { Homestay } from "@/lib/types";

const DA_NANG: [number, number] = [16.0544, 108.2022];

function pinHtml(price: number, active: boolean) {
  return `<span class="stay-pin${active ? " stay-pin--active" : ""}">$${price}</span>`;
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
  const { copy, tx } = useLocale();
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<LeafletMap | null>(null);
  const markersRef = useRef<Map<string, Marker>>(new Map());
  const leafletRef = useRef<typeof import("leaflet") | null>(null);
  const [ready, setReady] = useState(false);
  const [selected, setSelected] = useState<string | null>(null);
  const [staysKey, setStaysKey] = useState(() => stays.map((s) => s.slug).join(","));
  const nextStaysKey = stays.map((s) => s.slug).join(",");
  if (nextStaysKey !== staysKey) {
    setStaysKey(nextStaysKey);
    if (selected && !stays.some((stay) => stay.slug === selected)) {
      setSelected(null);
    }
  }

  useEffect(() => {
    let cancelled = false;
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
      L.tileLayer("https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png", {
        maxZoom: 19,
        subdomains: "abcd",
        attribution:
          '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/attributions">CARTO</a>',
      }).addTo(map);
      map.on("click", () => setSelected(null));
      mapRef.current = map;
      setReady(true);
    });
    const markers = markersRef.current;
    return () => {
      cancelled = true;
      mapRef.current?.remove();
      mapRef.current = null;
      markers.clear();
    };
  }, []);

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
          html: pinHtml(stay.priceFromUsd, false),
          iconSize: [56, 30],
          iconAnchor: [28, 15],
        }),
        keyboard: true,
        title: tx(stay.title),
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
  }, [ready, stays, tx]);

  useEffect(() => {
    const L = leafletRef.current;
    if (!ready || !L) return;
    markersRef.current.forEach((marker, slug) => {
      const stay = stays.find((item) => item.slug === slug);
      if (!stay) return;
      marker.setIcon(
        L.divIcon({
          className: "stay-pin-wrap",
          html: pinHtml(stay.priceFromUsd, slug === selected),
          iconSize: [56, 30],
          iconAnchor: [28, 15],
        }),
      );
      marker.setZIndexOffset(slug === selected ? 1000 : 0);
    });
  }, [ready, selected, stays]);

  const active = stays.find((stay) => stay.slug === selected) ?? null;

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
                  {tx(active.title)}
                </span>
                <span className="mt-1 flex items-center gap-1 text-xs text-[var(--ink)]">
                  <Star className="size-3 fill-[var(--lantern)] text-[var(--lantern)]" aria-hidden />
                  {active.rating.toFixed(2)}
                  <span className="text-[var(--ink-soft)]">({active.reviewCount})</span>
                </span>
                <span className="mt-1 block text-sm text-[var(--ink)]">
                  <span className="font-semibold">${active.priceFromUsd}</span>
                  <span className="text-[var(--ink-soft)]"> {tx(copy.perNight)}</span>
                  {nights > 0 ? (
                    <span className="text-[var(--ink-soft)]">
                      {" "}
                      · ${active.priceFromUsd * nights}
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
