"use client";

import { useEffect, useRef, useState } from "react";
import Image from "@/components/catalog-image";
import { Dialog } from "@base-ui/react/dialog";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useLocale } from "@/components/locale-provider";

export function PhotoGalleryDialog({
  photos,
  alt,
  open,
  startIndex,
  onOpenChange,
}: {
  photos: string[];
  alt: string;
  open: boolean;
  startIndex: number;
  onOpenChange: (open: boolean) => void;
}) {
  const { copy, tx } = useLocale();
  const trackRef = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(startIndex);
  const [wasOpen, setWasOpen] = useState(open);

  if (open !== wasOpen) {
    setWasOpen(open);
    if (open) setIndex(startIndex);
  }

  useEffect(() => {
    if (!open) return;
    const frame = requestAnimationFrame(() => {
      const track = trackRef.current;
      if (track) track.scrollTo({ left: startIndex * track.clientWidth });
    });
    return () => cancelAnimationFrame(frame);
  }, [open, startIndex]);

  function go(next: number) {
    const track = trackRef.current;
    if (!track) return;
    const clamped = Math.max(0, Math.min(photos.length - 1, next));
    track.scrollTo({ left: clamped * track.clientWidth, behavior: "smooth" });
  }

  const navClass =
    "absolute top-1/2 hidden size-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-[var(--ink)] shadow-md transition hover:bg-white disabled:opacity-0 md:flex";

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-50 bg-black transition-opacity duration-300 data-[ending-style]:opacity-0 data-[starting-style]:opacity-0" />
        <Dialog.Popup
          className="fixed inset-0 z-50 flex flex-col outline-none transition-opacity duration-300 data-[ending-style]:opacity-0 data-[starting-style]:opacity-0"
          onKeyDown={(event) => {
            if (event.key === "ArrowRight") go(index + 1);
            if (event.key === "ArrowLeft") go(index - 1);
          }}
        >
          <div className="flex items-center justify-between px-4 pt-[max(0.75rem,env(safe-area-inset-top))] pb-3 text-white">
            <Dialog.Title className="flex items-center gap-3 text-sm tabular-nums">
              <span className="rounded-full bg-white px-3 py-1 font-semibold text-[var(--ink)]">
                {photos.length} {tx(copy.photosTotal)}
              </span>
              <span className="text-white">
                {index + 1} / {photos.length}
              </span>
            </Dialog.Title>
            <Dialog.Close
              className="flex size-11 items-center justify-center rounded-full hover:bg-white/10"
              aria-label={tx(copy.close)}
            >
              <X className="size-6" aria-hidden />
            </Dialog.Close>
          </div>
          <div className="relative min-h-0 flex-1">
            <div
              ref={trackRef}
              className="animate-gallery-fade-in flex h-full snap-x snap-mandatory overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
              onScroll={(event) => {
                const track = event.currentTarget;
                setIndex(Math.round(track.scrollLeft / track.clientWidth));
              }}
            >
              {photos.map((photo, i) => (
                <div
                  key={`${photo}-${i}`}
                  className="relative h-full w-full shrink-0 snap-center transition-opacity duration-300"
                  style={{ opacity: i === index ? 1 : 0.55 }}
                >
                  <Image
                    src={photo}
                    alt={alt}
                    fill
                    sizes="100vw"
                    className="object-contain"
                    priority={i === startIndex}
                  />
                </div>
              ))}
            </div>
            <button
              type="button"
              className={`${navClass} left-4`}
              onClick={() => go(index - 1)}
              disabled={index === 0}
              aria-label={tx(copy.prevPhoto)}
            >
              <ChevronLeft className="size-5" aria-hidden />
            </button>
            <button
              type="button"
              className={`${navClass} right-4`}
              onClick={() => go(index + 1)}
              disabled={index === photos.length - 1}
              aria-label={tx(copy.nextPhoto)}
            >
              <ChevronRight className="size-5" aria-hidden />
            </button>
          </div>
          <div className="h-[max(1.5rem,env(safe-area-inset-bottom))]" />
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
