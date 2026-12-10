"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

const SPLASH_KEY = "anviet-splash-seen";

export function BrandSplash() {
  const [visible, setVisible] = useState(true);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    const seen = sessionStorage.getItem(SPLASH_KEY);
    const minMs = seen ? 280 : 520;
    const hardCapMs = 1_100;

    const finish = () => {
      setLeaving(true);
      window.setTimeout(() => {
        setVisible(false);
        sessionStorage.setItem(SPLASH_KEY, "1");
      }, 260);
    };

    const start = performance.now();
    const timer = window.setInterval(() => {
      if (performance.now() - start >= minMs) {
        window.clearInterval(timer);
        finish();
      }
    }, 40);

    const max = window.setTimeout(() => {
      window.clearInterval(timer);
      finish();
    }, hardCapMs);

    return () => {
      window.clearInterval(timer);
      window.clearTimeout(max);
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      className={cn(
        "fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[var(--jade-deep)] transition-opacity duration-300",
        leaving ? "pointer-events-none opacity-0" : "opacity-100",
      )}
      role="status"
      aria-live="polite"
      aria-label="Loading An Việt"
    >
      <Image
        src="/brand/mark-on-dark.png"
        alt=""
        width={96}
        height={96}
        priority
        className="animate-brand-pulse object-contain"
      />
      <p className="mt-5 font-[family-name:var(--font-display)] text-3xl tracking-tight text-[var(--mist)]">
        An Việt
      </p>
      <p className="mt-2 text-sm text-white/55">Discover Vietnam. Stay like home.</p>
    </div>
  );
}