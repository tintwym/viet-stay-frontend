"use client";

import Link from "next/link";
import { useLocale } from "@/components/locale-provider";
import { whatsappHref, type WhatsAppInquiry } from "@/lib/whatsapp";

type InquiryTrustProps = WhatsAppInquiry & {
  variant?: "panel" | "inline";
  showWhatsApp?: boolean;
};

export function InquiryTrust({
  variant = "panel",
  showWhatsApp = true,
  ...inquiry
}: InquiryTrustProps) {
  const { copy, tx, locale } = useLocale();
  const panel = variant === "panel";

  return (
    <aside
      className={
        panel
          ? "rounded-2xl border border-[var(--jade)]/18 bg-[var(--mist)]/80 px-4 py-4 sm:px-5"
          : "border-t border-[var(--ink-soft)]/10 pt-4"
      }
      aria-label={tx(copy.trustAria)}
    >
      <p className="text-xs font-semibold tracking-[0.14em] text-[var(--lantern)] uppercase">
        {tx(copy.trustKicker)}
      </p>
      <ul className="mt-3 space-y-2 text-sm leading-relaxed text-[var(--ink-soft)]">
        <li>{tx(copy.trustReplyTime)}</li>
        <li>{tx(copy.trustNoCharge)}</li>
        <li>{tx(copy.trustHumanHost)}</li>
      </ul>
      {showWhatsApp ? (
        <Link
          href={whatsappHref({ ...inquiry, locale })}
          target="_blank"
          rel="noreferrer"
          className="mt-4 inline-flex text-sm font-medium text-[var(--jade-deep)] underline underline-offset-4 hover:text-[var(--jade)]"
        >
          {tx(copy.trustWhatsApp)}
        </Link>
      ) : null}
    </aside>
  );
}