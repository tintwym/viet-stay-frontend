import { CONTACT } from "@/lib/contact";
import { buildWhatsAppMessage } from "@/lib/whatsapp-messages";

export type WhatsAppInquiry = {
  interest?: string;
  selection?: string;
  selectionLabel?: string;
  checkIn?: string;
  checkOut?: string;
  guests?: number;
  locale?: "en" | "my" | "vi";
};

export function whatsappNumber() {
  const fromEnv = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.replace(/\D/g, "");
  return fromEnv && fromEnv.length > 0 ? fromEnv : CONTACT.whatsapp;
}

export { buildWhatsAppMessage } from "@/lib/whatsapp-messages";

export function whatsappHref(params: WhatsAppInquiry = {}): string {
  const text = encodeURIComponent(buildWhatsAppMessage(params));
  return `https://wa.me/${whatsappNumber()}?text=${text}`;
}