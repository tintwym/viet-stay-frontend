"use client";

import { useCallback, useEffect, useState, useSyncExternalStore } from "react";
import {
  fetchMe,
  guestLogin,
  guestLogout,
  guestRegister,
  putSavedRemote,
  type GuestProfile,
} from "@/lib/api";
import type { SavedKey } from "@/lib/saved";

const TOKEN_KEY = "anviet-guest-token";
const listeners = new Set<() => void>();

export function getGuestToken() {
  if (typeof window === "undefined") return null;
  return window.localStorage.getItem(TOKEN_KEY);
}

export function setGuestToken(token: string | null) {
  if (typeof window === "undefined") return;
  if (token) window.localStorage.setItem(TOKEN_KEY, token);
  else window.localStorage.removeItem(TOKEN_KEY);
  listeners.forEach((listener) => listener());
}

export function subscribeGuestToken(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function useGuestSession() {
  const token = useSyncExternalStore(subscribeGuestToken, getGuestToken, () => null);
  const [user, setUser] = useState<GuestProfile | null>(null);
  const [loading, setLoading] = useState(Boolean(token));

  const refresh = useCallback(async () => {
    const current = getGuestToken();
    if (!current) {
      setUser(null);
      setLoading(false);
      return null;
    }
    setLoading(true);
    try {
      const profile = await fetchMe();
      setUser(profile);
      return profile;
    } catch {
      setGuestToken(null);
      setUser(null);
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void refresh();
  }, [token, refresh]);

  const login = useCallback(async (email: string, password: string) => {
    const result = await guestLogin({ email, password });
    setGuestToken(result.token);
    setUser(result.user);
    return result.user;
  }, []);

  const register = useCallback(
    async (name: string, email: string, password: string, phone?: string) => {
      const result = await guestRegister({
        name,
        email,
        password,
        phone: phone || undefined,
      });
      setGuestToken(result.token);
      setUser(result.user);
      return result.user;
    },
    [],
  );

  const logout = useCallback(async () => {
    try {
      await guestLogout();
    } catch {
      /* ignore */
    }
    setGuestToken(null);
    setUser(null);
  }, []);

  const syncSaved = useCallback(async (keys: SavedKey[]) => {
    if (!getGuestToken()) return;
    const items = keys.map((key) => {
      const colon = key.indexOf(":");
      const kind = key.slice(0, colon);
      const slug = key.slice(colon + 1);
      return { kind, slug };
    });
    await putSavedRemote(items);
  }, []);

  return { token, user, loading, login, register, logout, refresh, syncSaved };
}
