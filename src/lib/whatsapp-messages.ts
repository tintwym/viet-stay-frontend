import type { Locale } from "@/lib/i18n";
import { formatDateRange } from "@/lib/dates";
import type { WhatsAppInquiry } from "@/lib/whatsapp";

const lines: Record<
  Locale,
  {
    open: string;
    selection: (v: string) => string;
    type: (v: string) => string;
    dates: (v: string) => string;
    guests: (n: number) => string;
  }
> = {
  en: {
    open: "Hi An Việt — I'd like to inquire about a trip.",
    selection: (v) => `Selection: ${v}`,
    type: (v) => `Type: ${v}`,
    dates: (v) => `Dates: ${v}`,
    guests: (n) => `Guests: ${n}`,
  },
  my: {
    open: "မင်္ဂလာပါ An Việt — ခရီးစဉ်/တည်းခိုမှု မေးမြန်းချင်ပါတယ်။",
    selection: (v) => `ရွေးချယ်မှု: ${v}`,
    type: (v) => `အမျိုးအစား: ${v}`,
    dates: (v) => `ရက်များ: ${v}`,
    guests: (n) => `ဧည့်သည်: ${n}`,
  },
  vi: {
    open: "Chào An Việt — tôi muốn hỏi về chuyến đi.",
    selection: (v) => `Lựa chọn: ${v}`,
    type: (v) => `Loại: ${v}`,
    dates: (v) => `Ngày: ${v}`,
    guests: (n) => `Khách: ${n}`,
  },
};

export function buildWhatsAppMessage(params: WhatsAppInquiry = {}): string {
  const locale: Locale = params.locale ?? "en";
  const t = lines[locale];
  const out: string[] = [t.open];

  if (params.selectionLabel?.trim()) {
    out.push(t.selection(params.selectionLabel.trim()));
  } else if (params.selection?.trim()) {
    out.push(t.selection(params.selection.trim()));
  }
  if (params.interest?.trim()) {
    out.push(t.type(params.interest.trim()));
  }
  if (params.checkIn && params.checkOut) {
    out.push(t.dates(formatDateRange(params.checkIn, params.checkOut, locale)));
  }
  if (params.guests != null && params.guests > 0) {
    out.push(t.guests(params.guests));
  }

  return out.join("\n");
}