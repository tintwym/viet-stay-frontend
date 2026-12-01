"use client";

import { Heart } from "lucide-react";
import { useLocale } from "@/components/locale-provider";
import { useSaved, type SavedKey } from "@/lib/saved";
import { cn } from "@/lib/utils";

/** `overlay` sits on top of a photo; `inline` sits next to a page title. */
export function SaveButton({
  itemKey,
  label,
  variant = "overlay",
  className,
}: {
  itemKey: SavedKey;
  label: string;
  variant?: "overlay" | "inline";
  className?: string;
}) {
  const { copy, tx } = useLocale();
  const { isSaved, toggle } = useSaved();
  const active = isSaved(itemKey);

  return (
    <button
      type="button"
      aria-pressed={active}
      aria-label={`${active ? tx(copy.saved) : tx(copy.save)} · ${label}`}
      onClick={(event) => {
        event.preventDefault();
        event.stopPropagation();
        toggle(itemKey);
      }}
      className={cn(
        "inline-flex items-center justify-center gap-2 transition active:scale-90 outline-none focus-visible:ring-4 focus-visible:ring-[var(--jade)]/30",
        variant === "overlay"
          ? "size-10 rounded-full bg-white/85 text-[var(--ink)] shadow-sm backdrop-blur hover:bg-white"
          : "h-10 rounded-full border border-[var(--ink-soft)]/15 bg-white px-4 text-sm font-medium text-[var(--ink)] hover:bg-[var(--mist)]",
        className,
      )}
    >
      <Heart
        className={cn(
          "size-[1.15rem] transition-colors",
          active ? "fill-[#e0475b] text-[#e0475b]" : "text-current",
        )}
        aria-hidden
      />
      {variant === "inline" ? <span>{active ? tx(copy.saved) : tx(copy.save)}</span> : null}
    </button>
  );
}
