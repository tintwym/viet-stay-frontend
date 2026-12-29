"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { useLocale } from "@/components/locale-provider";
import { cn } from "@/lib/utils";

const SPLASH_KEY = "anviet-splash-seen";

export function BrandSplash() {
  const { locale } = useLocale();
  const [visible, setVisible] = useState(true);
  const [leaving, setLeaving] = useState(false);
  const tagline =
    locale === "vi"
      ? "Khám phá Việt Nam. Ở như ở nhà."
      : locale === "my"
        ? "ဗီယက်နမ်ကို လေ့လာပါ။ အိမ်လို တည်းခိုပါ။"
        : "Discover Vietnam. Stay like home.";
  const loadingLabel =
    locale === "vi" ? "Đang tải An Việt" : locale === "my" ? "An Việt ဖွင့်နေသည်" : "Loading An Việt";

  useEffect(() => {
    const seen = sessionStorage.getItem(SPLASH_KEY);
    // Keep first paint brief — friends reviewing should not wait on branding.
    const minMs = seen ? 180 : 360;
    const hardCapMs = 720;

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
      aria-label={loadingLabel}
    >
      <Image
        src="/brand/mark-on-dark.png"
        alt=""
        width={96}
        height={96}
        priority
        className="animate-brand-pulse object-contain"
      />
      <p className="mt-5 font-[family-name:var(--font-display)] text-3xl tracking-tight text-white">
        An Việt
      </p>
      <p className="mt-2 text-sm text-[color-mix(in_oklab,var(--mist)_72%,transparent)]">
        {tagline}
      </p>
    </div>
  );
}