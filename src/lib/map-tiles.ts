export type MapTileLayerConfig = {
  url: string;
  attribution: string;
  subdomains?: string;
  /** Mapbox raster tiles (512px) need zoomOffset -1 in Leaflet. */
  mapbox?: boolean;
};

export type MapTilesResult =
  | { kind: "layer"; layer: MapTileLayerConfig }
  | { kind: "fallback" };

function trimEnv(value: string | undefined): string | undefined {
  const next = value?.trim();
  return next ? next : undefined;
}

/**
 * Resolves homestay map basemap from env. Defaults to keyless OpenStreetMap tiles.
 * Set NEXT_PUBLIC_MAP_PROVIDER=mapbox and NEXT_PUBLIC_MAPBOX_ACCESS_TOKEN (or NEXT_PUBLIC_MAP_API_KEY)
 * for Mapbox; missing token never loads Mapbox (avoids vendor "API KEY REQUIRED" watermarks).
 */
export function resolveMapTiles(): MapTilesResult {
  const provider = trimEnv(process.env.NEXT_PUBLIC_MAP_PROVIDER)?.toLowerCase();
  const token =
    trimEnv(process.env.NEXT_PUBLIC_MAPBOX_ACCESS_TOKEN) ??
    trimEnv(process.env.NEXT_PUBLIC_MAP_API_KEY);
  const customUrl = trimEnv(process.env.NEXT_PUBLIC_MAP_TILE_URL);

  if (customUrl) {
    const attribution =
      trimEnv(process.env.NEXT_PUBLIC_MAP_ATTRIBUTION) ??
      '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>';
    return {
      kind: "layer",
      layer: {
        url: customUrl,
        attribution,
        subdomains: trimEnv(process.env.NEXT_PUBLIC_MAP_TILE_SUBDOMAINS),
      },
    };
  }

  const useMapbox = provider === "mapbox" || (!provider && token);
  if (useMapbox) {
    if (!token) return { kind: "fallback" };
    return {
      kind: "layer",
      layer: {
        url: `https://api.mapbox.com/styles/v1/mapbox/streets-v12/tiles/{z}/{x}/{y}?access_token=${token}`,
        attribution:
          '&copy; <a href="https://www.mapbox.com/">Mapbox</a> &copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
        mapbox: true,
      },
    };
  }

  if (provider === "carto") {
    return {
      kind: "layer",
      layer: {
        url: "https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png",
        attribution:
          '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/attributions">CARTO</a>',
        subdomains: "abcd",
      },
    };
  }

  return {
    kind: "layer",
    layer: {
      url: "https://tile.openstreetmap.org/{z}/{x}/{y}.png",
      attribution:
        '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
    },
  };
}