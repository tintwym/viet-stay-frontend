"use client";

import { useCallback, useSyncExternalStore } from "react";

export type SavedKey = `homestay:${string}` | `tour:${string}` | `package:${string}`;

const STORAGE_KEY = "anviet-saved";
const EMPTY: SavedKey[] = [];
const listeners = new Set<() => void>();
let cache: { raw: string | null; value: SavedKey[] } = { raw: null, value: EMPTY };

function read(): SavedKey[] {
  const raw = window.localStorage.getItem(STORAGE_KEY);
  if (raw === cache.raw) return cache.value;
  let value: SavedKey[] = EMPTY;
  try {
    const parsed: unknown = raw ? JSON.parse(raw) : [];
    if (Array.isArray(parsed)) {
      value = parsed.filter(
        (item): item is SavedKey =>
          typeof item === "string" && /^(homestay|tour|package):[\w-]+$/.test(item),
      );
    }
  } catch {
    value = EMPTY;
  }
  cache = { raw, value };
  return value;
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  const onStorage = (event: StorageEvent) => {
    if (event.key === STORAGE_KEY) listener();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

function write(next: SavedKey[]) {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  listeners.forEach((listener) => listener());
}

export function useSaved() {
  const saved = useSyncExternalStore(subscribe, read, () => EMPTY);

  const toggle = useCallback((key: SavedKey) => {
    const current = read();
    write(current.includes(key) ? current.filter((item) => item !== key) : [key, ...current]);
  }, []);

  const prune = useCallback((keep: SavedKey[]) => {
    const allowed = new Set(keep);
    const current = read();
    const next = current.filter((key) => allowed.has(key));
    if (next.length !== current.length) write(next);
  }, []);

  const replaceAll = useCallback((next: SavedKey[]) => {
    write(next);
  }, []);

  const isSaved = useCallback((key: SavedKey) => saved.includes(key), [saved]);

  return { saved, toggle, prune, replaceAll, isSaved };
}
