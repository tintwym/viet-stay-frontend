"use client";

import { useCallback, useEffect, useState } from "react";
import { ApiError } from "@/lib/api";

type State<T> =
  | { status: "loading"; data: null; error: null; notFound: false }
  | { status: "error"; data: null; error: string; notFound: boolean }
  | { status: "success"; data: T; error: null; notFound: false };

const LOADING = {
  status: "loading",
  data: null,
  error: null,
  notFound: false,
} as const;

export function useApiData<T>(loader: () => Promise<T>, deps: unknown[] = []) {
  const [state, setState] = useState<State<T>>(LOADING);
  const [tick, setTick] = useState(0);
  const key = JSON.stringify([...deps, tick]);
  const [loadedKey, setLoadedKey] = useState(key);

  if (loadedKey !== key) {
    setLoadedKey(key);
    setState(LOADING);
  }

  const reload = useCallback(() => {
    setTick((value) => value + 1);
  }, []);

  useEffect(() => {
    let active = true;

    loader()
      .then((data) => {
        if (!active) return;
        setState({ status: "success", data, error: null, notFound: false });
      })
      .catch((error: unknown) => {
        if (!active) return;
        setState({
          status: "error",
          data: null,
          error: error instanceof Error ? error.message : "Request failed",
          notFound: error instanceof ApiError && error.status === 404,
        });
      });

    return () => {
      active = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  return { ...state, reload };
}
