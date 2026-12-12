"use client";

import { NotFoundBlock } from "@/components/loading-block";
import { useLocale } from "@/components/locale-provider";
import { avPageClass } from "@/components/page-container";
import { cn } from "@/lib/utils";

export function SiteNotFound() {
  const { copy, tx } = useLocale();
  return (
    <div className={cn(avPageClass, "pt-28 pb-16")}>
      <NotFoundBlock backHref="/" backLabel={tx(copy.navHome)} />
    </div>
  );
}
