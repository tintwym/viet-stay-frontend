"use client";

import { Bell } from "lucide-react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useLocale } from "@/components/locale-provider";
import { fetchAlerts } from "@/lib/api";
import type { AppAlert } from "@/lib/types";
import { cn } from "@/lib/utils";

const READ_KEY = "anviet-alert-reads";

function loadReadIds(): Set<string> {
  if (typeof window === "undefined") return new Set();
  try {
    const raw = window.localStorage.getItem(READ_KEY);
    if (!raw) return new Set();
    const parsed = JSON.parse(raw) as unknown;
    return Array.isArray(parsed)
      ? new Set(parsed.filter((id): id is string => typeof id === "string"))
      : new Set();
  } catch {
    return new Set();
  }
}

function saveReadIds(ids: Set<string>) {
  window.localStorage.setItem(READ_KEY, JSON.stringify([...ids]));
}

function kindLabel(
  kind: string,
  copy: ReturnType<typeof useLocale>["copy"],
  tx: ReturnType<typeof useLocale>["tx"],
) {
  if (kind === "holiday") return tx(copy.alertKindHoliday);
  if (kind === "travel") return tx(copy.alertKindTravel);
  return tx(copy.alertKindOps);
}

function formatRange(start: string, end: string) {
  if (start === end) return start;
  return `${start} → ${end}`;
}

export function AlertsBell({
  tone = "light",
}: {
  tone?: "light" | "hero";
}) {
  const { copy, tx } = useLocale();
  const [open, setOpen] = useState(false);
  const [alerts, setAlerts] = useState<AppAlert[]>([]);
  const [readIds, setReadIds] = useState<Set<string>>(() => new Set());
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setReadIds(loadReadIds());
    let active = true;
    fetchAlerts()
      .then((rows) => {
        if (active) setAlerts(rows);
      })
      .catch(() => {
        if (active) setAlerts([]);
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    function onPointer(event: MouseEvent) {
      if (!rootRef.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    }
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    document.addEventListener("mousedown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const unread = useMemo(
    () => alerts.filter((alert) => !readIds.has(alert.id)).length,
    [alerts, readIds],
  );

  const markAllRead = useCallback(() => {
    const next = new Set(readIds);
    alerts.forEach((alert) => next.add(alert.id));
    setReadIds(next);
    saveReadIds(next);
  }, [alerts, readIds]);

  const markOne = useCallback(
    (id: string) => {
      if (readIds.has(id)) return;
      const next = new Set(readIds);
      next.add(id);
      setReadIds(next);
      saveReadIds(next);
    },
    [readIds],
  );

  const hero = tone === "hero";

  return (
    <div ref={rootRef} className="relative">
      <button
        type="button"
        aria-label={tx(copy.alertsAria)}
        aria-expanded={open}
        aria-haspopup="dialog"
        onClick={() => setOpen((value) => !value)}
        className={cn(
          "relative flex size-9 items-center justify-center rounded-full transition-colors",
          hero
            ? "text-white/85 hover:bg-white/10 hover:text-white"
            : "text-[var(--ink-soft)] hover:bg-[var(--jade)]/10 hover:text-[var(--jade-deep)]",
        )}
      >
        <Bell className="size-[1.1rem]" aria-hidden />
        {unread > 0 ? (
          <span className="absolute -top-0.5 -right-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[var(--lantern)] px-1 text-[10px] font-semibold text-white tabular-nums shadow-sm">
            {unread > 9 ? "9+" : unread}
          </span>
        ) : null}
      </button>

      {open ? (
        <div
          role="dialog"
          aria-label={tx(copy.alertsTitle)}
          className="absolute top-11 right-0 z-50 w-[min(22rem,calc(100vw-1.5rem))] overflow-hidden rounded-2xl border border-[var(--ink-soft)]/12 bg-[var(--mist)] shadow-[0_24px_60px_-28px_rgba(18,63,54,0.45)]"
        >
          <div className="flex items-center justify-between gap-3 border-b border-[var(--ink-soft)]/10 px-4 py-3">
            <p className="font-[family-name:var(--font-display),family-name:var(--font-myanmar)] text-lg text-[var(--jade-deep)]">
              {tx(copy.alertsTitle)}
            </p>
            {unread > 0 ? (
              <button
                type="button"
                onClick={markAllRead}
                className="text-xs font-medium text-[var(--jade-deep)] underline underline-offset-2"
              >
                {tx(copy.alertsMarkRead)}
              </button>
            ) : null}
          </div>
          <ul className="max-h-[min(24rem,60vh)] overflow-y-auto">
            {alerts.length === 0 ? (
              <li className="px-4 py-8 text-center text-sm text-[var(--ink-soft)]">
                {tx(copy.alertsEmpty)}
              </li>
            ) : (
              alerts.map((alert) => {
                const unreadRow = !readIds.has(alert.id);
                return (
                  <li key={alert.id} className="border-b border-[var(--ink-soft)]/8 last:border-0">
                    <button
                      type="button"
                      onClick={() => markOne(alert.id)}
                      className={cn(
                        "w-full px-4 py-3 text-left transition-colors hover:bg-[var(--jade)]/6",
                        unreadRow && "bg-[var(--jade)]/4",
                      )}
                    >
                      <div className="flex items-center gap-2">
                        <span
                          className={cn(
                            "rounded-full px-2 py-0.5 text-[10px] font-semibold tracking-wide uppercase",
                            alert.severity === "warn"
                              ? "bg-[var(--lantern)]/15 text-[var(--lantern)]"
                              : "bg-[var(--jade)]/12 text-[var(--jade-deep)]",
                          )}
                        >
                          {kindLabel(alert.kind, copy, tx)}
                        </span>
                        {unreadRow ? (
                          <span className="size-1.5 rounded-full bg-[var(--lantern)]" aria-hidden />
                        ) : null}
                      </div>
                      <p className="mt-1.5 text-sm font-medium text-[var(--ink)]">
                        {tx(alert.title)}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-[var(--ink-soft)]">
                        {tx(alert.body)}
                      </p>
                      <p className="mt-2 text-[11px] tabular-nums text-[var(--ink-soft)]/80">
                        {formatRange(alert.startDate, alert.endDate)}
                      </p>
                    </button>
                  </li>
                );
              })
            )}
          </ul>
        </div>
      ) : null}
    </div>
  );
}
