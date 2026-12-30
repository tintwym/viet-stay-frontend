"use client";
/* eslint-disable @next/next/no-img-element */

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import Link from "next/link";
import { Check, ExternalLink, Star, Tag, X } from "lucide-react";
import { useFormatPrice } from "@/components/currency-provider";
import { useLocale } from "@/components/locale-provider";
import { avPageClass, PageContainer } from "@/components/page-container";
import { fetchInbox, fetchListingExtras, type InboxMessage, type ListingExtras, type SiteConfig } from "@/lib/api";
import { localeAlt } from "@/lib/locale-alt";
import { cn } from "@/lib/utils";

const SiteConfigContext = createContext<SiteConfig>({});
export const useSiteConfig = () => useContext(SiteConfigContext);

export function useTr() {
  const { locale } = useLocale();
  return (en: string, my: string, vi: string) => localeAlt(locale, en, my, vi);
}

const safeLink = (v?: string) => (v && /^(\/(?!\/)|https:\/\/)/.test(v) ? v : "");
const safeImg = (v?: string) => (v && /^(\/(?!\/)|https:\/\/)/.test(v) ? v : "");
const arr = <T,>(v: unknown): T[] => (Array.isArray(v) ? (v as T[]) : []);
const n = (v: unknown) => Number(v) || 0;
const heading = "font-[family-name:var(--font-display),family-name:var(--font-myanmar)] text-[var(--ink)]";

export function SiteConfigProvider({ config, children }: { config: SiteConfig; children: ReactNode }) {
  return <SiteConfigContext.Provider value={config}>{children}</SiteConfigContext.Provider>;
}

export function MaintenanceGate({ children }: { children: ReactNode }) {
  return useSiteConfig().maintenanceMode ? <Maintenance /> : <>{children}</>;
}

function Maintenance() {
  const c = useSiteConfig();
  const tr = useTr();
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-4 px-6 py-24 text-center">
      <img src={safeImg(c.logo) || "/brand/mark.png"} alt="" className="size-20 object-contain" />
      <p className="text-sm font-semibold tracking-wide text-[var(--jade)]">{c.siteName || "An Việt"}</p>
      <h1 className={cn(heading, "text-4xl")}>{tr("We'll be right back", "မကြာခင် ပြန်လာပါမယ်", "Chúng tôi sẽ sớm quay lại")}</h1>
      <p className="max-w-md whitespace-pre-line text-[var(--ink-soft)]">
        {c.maintenanceMessage || tr("The website is under maintenance. Please try again later.", "ဝက်ဘ်ဆိုက်ကို ပြုပြင်နေပါသည်။ ခဏအကြာ ပြန်ကြိုးစားပါ။", "Trang web đang bảo trì. Vui lòng quay lại sau.")}
      </p>
      {c.contactEmail ? <a className="text-sm text-[var(--jade)] underline" href={`mailto:${c.contactEmail}`}>{c.contactEmail}</a> : null}
    </main>
  );
}

function Cta({ href, children, className }: { href: string; children: ReactNode; className?: string }) {
  return href.startsWith("/") ? <Link href={href} className={className}>{children}</Link> : <a href={href} target="_blank" rel="noreferrer" className={className}>{children}</a>;
}

/** Announcements, banners, and featured promotions managed in the admin panel. */
export function HomeContent() {
  const c = useSiteConfig();
  const tr = useTr();
  const price = useFormatPrice();
  const content = arr<NonNullable<SiteConfig["content"]>[number]>(c.content);
  const notes = content.filter((x) => x.kind === "announcement");
  const banners = content.filter((x) => x.kind === "banner");
  const promos = arr<NonNullable<SiteConfig["promotions"]>[number]>(c.promotions);
  const [copied, setCopied] = useState("");
  if (!notes.length && !banners.length && !promos.length) return null;
  const more = tr("Learn more", "ပိုမိုကြည့်ရန်", "Xem thêm");
  return (
    <section className={cn(avPageClass, "mb-8 space-y-5")}>
      {notes.map((x) => (
        <div key={x.id} className="rounded-2xl border border-[var(--jade)]/20 bg-[var(--jade)]/6 px-4 py-3 text-sm">
          <b className="text-[var(--jade-deep)]">{x.title}</b> <span className="text-[var(--ink-soft)]">{x.body}</span>{" "}
          {safeLink(x.link) ? <Cta href={safeLink(x.link)} className="font-semibold text-[var(--jade)] underline">{x.linkLabel || more}</Cta> : null}
        </div>
      ))}
      {banners.length ? (
        <div className={cn("grid gap-4", banners.length > 1 && "md:grid-cols-2")}>
          {banners.map((x) => (
            <div key={x.id} className="relative flex min-h-52 items-end overflow-hidden rounded-3xl bg-[var(--jade-deep)]">
              {safeImg(x.image) ? <img src={safeImg(x.image)} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover" /> : null}
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/30 to-transparent" />
              <div className="relative p-6 text-white">
                <h2 className="font-[family-name:var(--font-display),family-name:var(--font-myanmar)] text-3xl">{x.title}</h2>
                {x.body ? <p className="mt-1 max-w-xl text-sm whitespace-pre-line text-white/90">{x.body}</p> : null}
                {safeLink(x.link) ? <Cta href={safeLink(x.link)} className="mt-4 inline-flex h-10 items-center rounded-full bg-white px-5 text-sm font-semibold text-[var(--jade-deep)]">{x.linkLabel || more}</Cta> : null}
              </div>
            </div>
          ))}
        </div>
      ) : null}
      {promos.length ? (
        <div>
          <h2 className={cn(heading, "text-2xl md:text-[1.75rem]")}>{tr("Special offers", "အထူးလျှော့စျေးများ", "Ưu đãi đặc biệt")}</h2>
          <div className="mt-4 grid gap-4 md:grid-cols-3">
            {promos.map((p) => (
              <div key={p.code} className="overflow-hidden rounded-2xl border border-[var(--lantern)]/30 bg-white">
                {safeImg(p.image) ? <img src={safeImg(p.image)} alt="" loading="lazy" className="h-32 w-full object-cover" /> : null}
                <div className="p-4">
                  <p className="flex items-center gap-1.5 text-sm font-bold text-[var(--jade)]"><Tag className="size-4" aria-hidden />−{p.type === "percent" ? `${p.percent}%` : price(p.discountUsd)}</p>
                  <h3 className="mt-1 font-semibold text-[var(--ink)]">{p.name || p.code}</h3>
                  {p.description ? <p className="mt-1 text-sm text-[var(--ink-soft)]">{p.description}</p> : null}
                  <button type="button" onClick={() => { void navigator.clipboard?.writeText(p.code); setCopied(p.code); }} className="mt-3 rounded-lg border border-dashed border-[var(--jade)] px-3 py-1.5 font-mono text-sm font-semibold text-[var(--jade-deep)]">
                    {p.code} · <span className="font-sans text-xs">{copied === p.code ? tr("Copied", "ကူးယူပြီး", "Đã sao chép") : tr("Copy", "ကူးယူရန်", "Sao chép")}</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : null}
    </section>
  );
}

export function CustomPolicy({ text }: { text: string }) {
  return (
    <article className="rounded-[1.75rem] border border-[var(--ink-soft)]/10 bg-white p-6 text-sm leading-relaxed whitespace-pre-line text-[var(--ink-soft)] shadow-[0_18px_50px_-28px_rgba(18,63,54,0.45)] sm:p-8 md:p-10 md:text-[0.9375rem]">
      {text}
    </article>
  );
}

export function ContentPage({ id }: { id: string }) {
  const c = useSiteConfig();
  const tr = useTr();
  const page = arr<NonNullable<SiteConfig["content"]>[number]>(c.content).find((x) => x.id === id && x.kind === "page");
  return (
    <PageContainer as="section" padTop>
      <div className="mx-auto max-w-3xl space-y-6">
        <h1 className={cn(heading, "text-4xl")}>{page ? page.title : tr("Page not found", "စာမျက်နှာ မတွေ့ပါ", "Không tìm thấy trang")}</h1>
        {page?.summary ? <p className="text-[var(--ink-soft)]">{page.summary}</p> : null}
        {safeImg(page?.image) ? <img src={safeImg(page?.image)} alt="" className="max-h-96 w-full rounded-3xl object-cover" /> : null}
        {page?.body ? <CustomPolicy text={page.body} /> : null}
      </div>
    </PageContainer>
  );
}

function Block({ title, children }: { title: string; children: ReactNode }) {
  return <section><h2 className={cn(heading, "mb-4 text-3xl")}>{title}</h2>{children}</section>;
}

/** Extra details and reviews managed in the admin panel. */
export function ListingExtrasSection({ kind, slug, className }: { kind: "homestay" | "tour" | "package"; slug: string; className?: string }) {
  const tr = useTr();
  const price = useFormatPrice();
  const [data, setData] = useState<{ key: string; x: ListingExtras } | null>(null);
  useEffect(() => {
    let on = true;
    fetchListingExtras(kind, slug).then((x) => on && setData({ key: slug, x })).catch(() => {});
    return () => { on = false; };
  }, [kind, slug]);
  if (!data || data.key !== slug) return null;
  const x = data.x;
  const facts: [string, string][] = [];
  const rules: string[] = [];
  if (kind === "homestay") {
    if (x.checkInTime) facts.push([tr("Check-in", "ဝင်ရောက်ချိန်", "Nhận phòng"), x.checkInTime]);
    if (x.checkOutTime) facts.push([tr("Check-out", "ထွက်ခွာချိန်", "Trả phòng"), x.checkOutTime]);
    if (x.checkInTime || x.checkOutTime || x.houseRules || x.smokingAllowed !== undefined || x.petsAllowed !== undefined) {
      rules.push(x.smokingAllowed ? tr("Smoking allowed", "ဆေးလိပ်သောက်ခွင့်ရှိ", "Được hút thuốc") : tr("No smoking", "ဆေးလိပ်မသောက်ရ", "Không hút thuốc"));
      rules.push(x.petsAllowed ? tr("Pets allowed", "အိမ်မွေးတိရစ္ဆာန် ခေါ်ခွင့်ရှိ", "Cho phép thú cưng") : tr("No pets", "အိမ်မွေးတိရစ္ဆာန် ခေါ်ခွင့်မရှိ", "Không cho phép thú cưng"));
    }
  } else {
    if (x.category) facts.push([tr("Category", "အမျိုးအစား", "Loại hình"), x.category]);
    if (x.meetingPoint) facts.push([tr("Meeting point", "ဆုံရပ်", "Điểm hẹn"), x.meetingPoint]);
    if (n(x.minParticipants) || n(x.maxParticipants)) facts.push([tr("Group size", "အဖွဲ့ဝင်ဦးရေ", "Quy mô nhóm"), n(x.maxParticipants) ? `${n(x.minParticipants) || 1}–${n(x.maxParticipants)}` : `${n(x.minParticipants)}+`]);
    if (n(x.childPrice)) facts.push([tr("Child price", "ကလေးစျေး", "Giá trẻ em"), price(n(x.childPrice))]);
    if (n(x.groupPrice)) facts.push([`${tr("Group price", "အဖွဲ့လိုက်စျေး", "Giá nhóm")} (${n(x.groupSize) || 2}+)`, price(n(x.groupPrice))]);
  }
  const lists: [string, string[], boolean][] = [
    [tr("Highlights", "ထူးခြားချက်များ", "Điểm nổi bật"), arr<string>(x.highlights), true],
    [tr("Included", "ပါဝင်သည်များ", "Bao gồm"), arr<string>(x.inclusions), true],
    [tr("Not included", "မပါဝင်သည်များ", "Không bao gồm"), arr<string>(x.exclusions), false],
  ];
  const days = arr<{ title?: string; detail?: string }>(x.itinerary).filter((d) => d.title || d.detail);
  const images = arr<string>(x.images).filter(safeImg);
  const videos = arr<string>(x.videos).filter(safeImg);
  // Homestay reviews render in StayReviews.
  const reviews = kind === "homestay" ? [] : arr<NonNullable<ListingExtras["reviews"]>[number]>(x.reviews);
  const blocks = facts.length || rules.length || days.length || images.length || videos.length || reviews.length || x.cancellationPolicy || lists.some((l) => l[1].length);
  if (!blocks) return null;
  return (
    <div className={cn("space-y-10", className)}>
      {facts.length || rules.length ? (
        <Block title={kind === "homestay" ? tr("House rules", "စည်းကမ်းချက်များ", "Nội quy") : tr("Trip details", "ခရီးစဉ်အသေးစိတ်", "Thông tin chuyến đi")}>
          <dl className="grid gap-4 sm:grid-cols-2">
            {facts.map(([k, v]) => <div key={k}><dt className="text-xs font-medium tracking-wide text-[var(--ink-soft)] uppercase">{k}</dt><dd className="mt-0.5 text-[var(--ink)]">{v}</dd></div>)}
          </dl>
          {rules.length ? <p className="mt-4 text-sm text-[var(--ink)]">{rules.join(" · ")}</p> : null}
          {x.houseRules ? <p className="mt-2 text-sm leading-relaxed whitespace-pre-line text-[var(--ink-soft)]">{x.houseRules}</p> : null}
        </Block>
      ) : null}
      {lists.map(([title, items, ok]) => items.length ? (
        <Block key={title} title={title}>
          <ul className="grid gap-2 sm:grid-cols-2">
            {items.map((i) => <li key={i} className="flex items-start gap-2 text-sm text-[var(--ink)]">{ok ? <Check className="mt-0.5 size-4 shrink-0 text-[var(--jade)]" aria-hidden /> : <X className="mt-0.5 size-4 shrink-0 text-[var(--ink-soft)]" aria-hidden />}{i}</li>)}
          </ul>
        </Block>
      ) : null)}
      {days.length ? (
        <Block title={tr("Itinerary", "ခရီးစဉ်အစီအစဉ်", "Lịch trình")}>
          <ol className="space-y-4 border-l-2 border-[var(--jade)]/20 pl-5">
            {days.map((d, i) => <li key={i}><p className="font-semibold text-[var(--ink)]">{tr("Day", "နေ့", "Ngày")} {i + 1}{d.title ? ` · ${d.title}` : ""}</p>{d.detail ? <p className="mt-1 text-sm whitespace-pre-line text-[var(--ink-soft)]">{d.detail}</p> : null}</li>)}
          </ol>
        </Block>
      ) : null}
      {images.length || videos.length ? (
        <Block title={tr("Gallery", "ဓာတ်ပုံနှင့် ဗီဒီယို", "Thư viện ảnh")}>
          <div className="grid gap-3 sm:grid-cols-2">
            {images.map((src) => <img key={src} src={src} alt="" loading="lazy" className="aspect-[4/3] w-full rounded-2xl object-cover" />)}
            {videos.map((src) => src.startsWith("/") || /\.mp4($|\?)/.test(src)
              ? <video key={src} src={src} controls preload="metadata" className="aspect-video w-full rounded-2xl bg-black" />
              : <a key={src} href={src} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--jade)] underline"><ExternalLink className="size-4" aria-hidden />{tr("Watch video", "ဗီဒီယိုကြည့်ရန်", "Xem video")}</a>)}
          </div>
        </Block>
      ) : null}
      {x.cancellationPolicy ? <Block title={tr("Cancellation policy", "ပယ်ဖျက်ခြင်းမူဝါဒ", "Chính sách hủy")}><p className="text-sm leading-relaxed whitespace-pre-line text-[var(--ink-soft)]">{x.cancellationPolicy}</p></Block> : null}
      {reviews.length ? (
        <Block title={tr("Guest reviews", "ဧည့်သည်သုံးသပ်ချက်များ", "Đánh giá của khách")}>
          <ul className="space-y-4">
            {reviews.map((r, i) => (
              <li key={i} className="rounded-2xl border border-[var(--ink-soft)]/10 bg-white p-4">
                <div className="flex items-center justify-between gap-2 text-sm"><b>{r.customerName}</b><span className="inline-flex items-center gap-1 font-semibold"><Star className="size-4 fill-amber-400 text-amber-400" aria-hidden />{r.rating}</span></div>
                <p className="mt-2 text-sm whitespace-pre-line text-[var(--ink-soft)]">{r.comment}</p>
                {r.response ? <p className="mt-3 rounded-xl bg-[var(--mist)] p-3 text-sm"><b>{tr("Our reply", "ကျွန်ုပ်တို့၏ အကြောင်းပြန်ချက်", "Phản hồi của chúng tôi")}:</b> {r.response}</p> : null}
              </li>
            ))}
          </ul>
        </Block>
      ) : null}
    </div>
  );
}

export function AccountInbox() {
  const tr = useTr();
  const [rows, setRows] = useState<InboxMessage[]>([]);
  useEffect(() => {
    let on = true;
    fetchInbox().then((r) => on && setRows(arr(r))).catch(() => {});
    return () => { on = false; };
  }, []);
  if (!rows.length) return null;
  return (
    <div className="av-marketing-surface p-6 sm:p-8">
      <h2 className="font-[family-name:var(--font-display),family-name:var(--font-myanmar)] text-xl text-[var(--jade-deep)]">{tr("Messages from our team", "ကျွန်ုပ်တို့အဖွဲ့မှ စာများ", "Tin nhắn từ đội ngũ")}</h2>
      <ul className="mt-4 divide-y divide-[var(--ink-soft)]/10">
        {rows.map((r) => (
          <li key={r.id} className="py-3">
            <div className="flex flex-wrap justify-between gap-2 text-sm"><b className="text-[var(--ink)]">{r.subject}</b><span className="text-xs text-[var(--ink-soft)]">{r.createdAt.slice(0, 10)}</span></div>
            <p className="mt-1 text-sm whitespace-pre-line text-[var(--ink-soft)]">{r.body}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
