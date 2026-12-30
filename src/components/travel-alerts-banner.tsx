"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { CalendarDays, Info, Plane } from "lucide-react";
import { useLocale } from "@/components/locale-provider";
import { avPageClass } from "@/components/page-container";
import { fetchAlerts } from "@/lib/api";
import type { AppAlert } from "@/lib/types";
import { cn } from "@/lib/utils";

const READ_KEY = "anviet-alert-reads";
const DISMISS_KEY = "anviet-alert-dismissed";

function loadIdSet(key: string): Set<string> {
  if (typeof window === "undefined") return new Set();
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return new Set();
    const parsed = JSON.parse(raw) as unknown;
    return Array.isArray(parsed)
      ? new Set(parsed.filter((id): id is string => typeof id === "string"))
      : new Set();
  } catch {
    return new Set();
  }
}

function saveIdSet(key: string, ids: Set<string>) {
  window.localStorage.setItem(key, JSON.stringify([...ids]));
}

function formatRange(start: string, end: string) {
  return start === end ? start : `${start} → ${end}`;
}

/** Inline holiday / travel notices — no bell icon. */
export function TravelAlertsBanner({ limit = 2 }: { limit?: number }) {
  const { copy, tx } = useLocale();
  const [alerts, setAlerts] = useState<AppAlert[]>([]);
  const [dismissed, setDismissed] = useState<Set<string>>(() => new Set());
  const [readIds, setReadIds] = useState<Set<string>>(() => new Set());

  useEffect(() => {
    let active = true;
    fetchAlerts()
      .then((rows) => {
        if (!active) return;
        setDismissed(loadIdSet(DISMISS_KEY));
        setReadIds(loadIdSet(READ_KEY));
        setAlerts(rows);
      })
      .catch(() => {
        if (active) setAlerts([]);
      });
    return () => {
      active = false;
    };
  }, []);

  const visible = useMemo(
    () => alerts.filter((alert) => !dismissed.has(alert.id)).slice(0, limit),
    [alerts, dismissed, limit],
  );

  const dismiss = useCallback(
    (id: string) => {
      const nextDismissed = new Set(dismissed);
      nextDismissed.add(id);
      setDismissed(nextDismissed);
      saveIdSet(DISMISS_KEY, nextDismissed);
      if (!readIds.has(id)) {
        const nextRead = new Set(readIds);
        nextRead.add(id);
        setReadIds(nextRead);
        saveIdSet(READ_KEY, nextRead);
      }
    },
    [dismissed, readIds],
  );

  if (visible.length === 0) return null;

  return (
    <section aria-label={tx(copy.alertsTitle)} className={cn(avPageClass, "pb-2")}>
      <h2 className="font-[family-name:var(--font-display),family-name:var(--font-myanmar)] text-2xl text-[var(--jade-deep)] md:text-[1.75rem]">
        {tx(copy.alertsTitle)}
      </h2>
      <ul className="mt-4 grid w-full gap-3 md:grid-cols-2">
        {visible.map((alert) => {
          const kind =
            alert.kind === "holiday"
              ? tx(copy.alertKindHoliday)
              : alert.kind === "travel"
                ? tx(copy.alertKindTravel)
                : tx(copy.alertKindOps);
          return (
            <li
              key={alert.id}
              className={cn(
                "rounded-2xl border px-4 py-3.5",
                alert.severity === "warn"
                  ? "border-[var(--lantern)]/25 bg-[var(--lantern)]/8"
                  : "border-[var(--jade)]/20 bg-[var(--jade)]/6",
              )}
            >
              <div className="flex items-start justify-between gap-3">
                <span
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-[10px] font-semibold tracking-wide uppercase",
                    alert.severity === "warn"
                      ? "bg-[var(--lantern)]/15 text-[var(--lantern)]"
                      : "bg-[var(--jade)]/12 text-[var(--jade-deep)]",
                  )}
                >
                  {alert.kind === "holiday" ? (
                    <CalendarDays className="size-3" aria-hidden />
                  ) : alert.kind === "travel" ? (
                    <Plane className="size-3" aria-hidden />
                  ) : (
                    <Info className="size-3" aria-hidden />
                  )}
                  {kind}
                </span>
                <button
                  type="button"
                  onClick={() => dismiss(alert.id)}
                  className="shrink-0 text-xs font-medium text-[var(--ink-soft)] underline-offset-2 hover:underline"
                >
                  {tx(copy.alertsDismiss)}
                </button>
              </div>
              <p className="mt-2 text-sm font-medium text-[var(--ink)]">{tx(alert.title)}</p>
              <p className="mt-1 text-sm leading-relaxed text-[var(--ink-soft)]">
                {tx(alert.body)}
              </p>
              <p className="mt-2 text-[11px] tabular-nums text-[var(--ink-soft)]/80">
                {formatRange(alert.startDate, alert.endDate)}
              </p>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
