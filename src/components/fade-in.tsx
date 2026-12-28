"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

export function FadeIn({
  children,
  className,
  delayMs = 0,
}: {
  children: ReactNode;
  className?: string;
  delayMs?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        // Tall sections can never reach a 12% ratio, so also accept a visible slice of the viewport.
        const viewport = entry.rootBounds?.height ?? window.innerHeight;
        if (entry.intersectionRatio >= 0.12 || entry.intersectionRect.height >= viewport * 0.12) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: [0, 0.02, 0.05, 0.08, 0.12] },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={cn(
        // translate-none keeps fixed children (e.g. mobile submit bars) anchored to the viewport.
        "translate-y-3 opacity-0 transition-[opacity,translate] duration-[450ms] ease-out motion-reduce:translate-none motion-reduce:opacity-100 motion-reduce:transition-none",
        visible && "translate-none opacity-100",
        className,
      )}
      style={{ transitionDelay: visible ? `${delayMs}ms` : undefined }}
    >
      {children}
    </div>
  );
}
