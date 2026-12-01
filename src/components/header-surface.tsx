"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

type HeaderSurface = {
  /** True while a page with a dark full-bleed hero is mounted. */
  darkHero: boolean;
  setDarkHero: (value: boolean) => void;
};

const HeaderSurfaceContext = createContext<HeaderSurface | null>(null);

export function HeaderSurfaceProvider({ children }: { children: ReactNode }) {
  const [darkHero, setDarkHero] = useState(false);
  const value = useMemo(() => ({ darkHero, setDarkHero }), [darkHero]);
  return (
    <HeaderSurfaceContext.Provider value={value}>
      {children}
    </HeaderSurfaceContext.Provider>
  );
}

export function useHeaderSurface() {
  const ctx = useContext(HeaderSurfaceContext);
  if (!ctx) {
    throw new Error("useHeaderSurface must be used within HeaderSurfaceProvider");
  }
  return ctx;
}

/** Opt a dark-hero page into the transparent header while it is mounted. */
export function useDarkHeroHeader(active = true) {
  const { setDarkHero } = useHeaderSurface();
  useEffect(() => {
    if (!active) return;
    setDarkHero(true);
    return () => setDarkHero(false);
  }, [active, setDarkHero]);
}
