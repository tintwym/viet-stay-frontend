"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import {
  clearLegacyGuestToken,
  fetchMe,
  guestLogin,
  guestLogout,
  guestRegister,
  putSavedRemote,
  type GuestProfile,
} from "@/lib/api";
import type { SavedKey } from "@/lib/saved";

const TOKEN_KEY = "anviet-guest-token";

function readStoredToken() {
  if (typeof window === "undefined") return null;
  return window.localStorage.getItem(TOKEN_KEY);
}

function writeStoredToken(token: string | null) {
  if (typeof window === "undefined") return;
  if (token) window.localStorage.setItem(TOKEN_KEY, token);
  else window.localStorage.removeItem(TOKEN_KEY);
}

/** @deprecated Prefer useGuestSession — kept for any leftover imports. */
export function getGuestToken() {
  return readStoredToken();
}

/** @deprecated Prefer GuestSessionProvider login/register. */
export function setGuestToken(token: string | null) {
  writeStoredToken(token);
}

type GuestSessionValue = {
  token: string | null;
  user: GuestProfile | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<GuestProfile>;
  register: (
    name: string,
    email: string,
    password: string,
    phone?: string,
  ) => Promise<GuestProfile>;
  logout: () => Promise<void>;
  refresh: () => Promise<GuestProfile | null>;
  syncSaved: (keys: SavedKey[]) => Promise<void>;
};

const GuestSessionContext = createContext<GuestSessionValue | null>(null);

export function GuestSessionProvider({ children }: { children: ReactNode }) {
  const [token, setToken] = useState<string | null>(null);
  const [user, setUser] = useState<GuestProfile | null>(null);
  const [loading, setLoading] = useState(true);

  const loadSession = useCallback(async () => {
    try {
      const profile = await fetchMe();
      setUser(profile);
      return profile;
    } catch {
      writeStoredToken(null);
      clearLegacyGuestToken();
      setToken(null);
      setUser(null);
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  const refresh = useCallback(() => {
    setLoading(true);
    return loadSession();
  }, [loadSession]);

  useEffect(() => {
    // The token lives in browser storage, so it can only be read after hydration.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setToken(readStoredToken());
    void loadSession();
  }, [loadSession]);

  const login = useCallback(async (email: string, password: string) => {
    const result = await guestLogin({ email, password });
    // Keep Bearer + HttpOnly cookie so cross-origin (Vercel→Render) still works.
    writeStoredToken(result.token);
    setToken(result.token);
    setUser(result.user);
    setLoading(false);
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
      writeStoredToken(result.token);
      setToken(result.token);
      setUser(result.user);
      setLoading(false);
      return result.user;
    },
    [],
  );

  const logout = useCallback(async () => {
    try {
      await guestLogout();
    } catch {
      /* ignore network errors — clear local session anyway */
    }
    writeStoredToken(null);
    clearLegacyGuestToken();
    setToken(null);
    setUser(null);
  }, []);

  const syncSaved = useCallback(
    async (keys: SavedKey[]) => {
      if (!user) return;
      const items = keys.map((key) => {
        const colon = key.indexOf(":");
        const kind = key.slice(0, colon);
        const slug = key.slice(colon + 1);
        return { kind, slug };
      });
      await putSavedRemote(items);
    },
    [user],
  );

  const value = useMemo(
    () => ({
      token,
      user,
      loading,
      login,
      register,
      logout,
      refresh,
      syncSaved,
    }),
    [token, user, loading, login, register, logout, refresh, syncSaved],
  );

  return (
    <GuestSessionContext.Provider value={value}>{children}</GuestSessionContext.Provider>
  );
}

export function useGuestSession() {
  const ctx = useContext(GuestSessionContext);
  if (!ctx) {
    throw new Error("useGuestSession must be used within GuestSessionProvider");
  }
  return ctx;
}
