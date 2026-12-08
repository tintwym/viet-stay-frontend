"use client";

import Link from "next/link";
import { MessageCircle } from "lucide-react";
import { useLocale } from "@/components/locale-provider";
import { whatsappHref, type WhatsAppInquiry } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

type WhatsAppCtaProps = WhatsAppInquiry & {
  className?: string;
  variant?: "link" | "button";
};

export function WhatsAppCta({
  className,
  variant = "link",
  ...inquiry
}: WhatsAppCtaProps) {
  const { copy, tx, locale } = useLocale();
  const href = whatsappHref({ ...inquiry, locale });

  if (variant === "button") {
    return (
      <Link
        href={href}
        target="_blank"
        rel="noreferrer"
        className={cn(
          "inline-flex h-11 items-center justify-center gap-2 rounded-full border border-[var(--jade)]/22 bg-white/80 px-5 text-sm font-medium text-[var(--jade-deep)] transition hover:border-[var(--jade)]/45 hover:bg-[var(--jade)]/5",
          className,
        )}
      >
        <MessageCircle className="size-4 text-[var(--jade)]" aria-hidden />
        {tx(copy.whatsappCta)}
      </Link>
    );
  }

  return (
    <Link
      href={href}
      target="_blank"
      rel="noreferrer"
      className={cn(
        "inline-flex items-center gap-1.5 text-sm font-medium text-[var(--jade-deep)] underline-offset-4 hover:text-[var(--jade)] hover:underline",
        className,
      )}
    >
      <MessageCircle className="size-4 shrink-0" aria-hidden />
      {tx(copy.whatsappCta)}
    </Link>
  );
}