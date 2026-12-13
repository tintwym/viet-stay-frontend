"use client";

import Link from "next/link";
import { useLocale } from "@/components/locale-provider";
import { whatsappHref, type WhatsAppInquiry } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

type InquiryTrustProps = WhatsAppInquiry & {
  variant?: "panel" | "inline";
  showWhatsApp?: boolean;
  align?: "start" | "center";
};

export function InquiryTrust({
  variant = "panel",
  showWhatsApp = true,
  align = "start",
  ...inquiry
}: InquiryTrustProps) {
  const { copy, tx, locale } = useLocale();
  const panel = variant === "panel";
  const centered = align === "center";

  return (
    <aside
      className={cn(
        panel
          ? "rounded-2xl border border-[var(--jade)]/18 bg-[var(--mist)]/80 px-4 py-4 sm:px-5"
          : "border-t border-[var(--ink-soft)]/10 pt-4",
        centered && "text-center",
      )}
      aria-label={tx(copy.trustAria)}
    >
      <p className="text-xs font-semibold tracking-[0.14em] text-[var(--lantern)] uppercase">
        {tx(copy.trustKicker)}
      </p>
      <ul
        className={cn(
          "mt-3 space-y-2 text-sm leading-relaxed text-[var(--ink-soft)]",
          centered && "mx-auto inline-block text-left",
        )}
      >
        <li>{tx(copy.trustReplyTime)}</li>
        <li>{tx(copy.trustNoCharge)}</li>
        <li>{tx(copy.trustHumanHost)}</li>
      </ul>
      {showWhatsApp ? (
        <Link
          href={whatsappHref({ ...inquiry, locale })}
          target="_blank"
          rel="noreferrer"
          className={cn(
            "mt-4 inline-flex text-sm font-medium text-[var(--jade-deep)] underline underline-offset-4 hover:text-[var(--jade)]",
            centered && "justify-center",
          )}
        >
          {tx(copy.trustWhatsApp)}
        </Link>
      ) : null}
    </aside>
  );
}
