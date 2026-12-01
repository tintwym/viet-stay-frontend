"use client";

import { NotFoundBlock } from "@/components/loading-block";
import { useLocale } from "@/components/locale-provider";

export function SiteNotFound() {
  const { copy, tx } = useLocale();
  return (
    <div className="px-4 pt-28 pb-16">
      <NotFoundBlock backHref="/" backLabel={tx(copy.navHome)} />
    </div>
  );
}
