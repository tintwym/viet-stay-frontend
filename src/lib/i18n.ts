export type Locale = "en" | "my";

export type LocalizedString = {
  en: string;
  my: string;
};

export function t(value: LocalizedString, locale: Locale): string {
  return value[locale];
}

export const ui = {
  brand: { en: "An Việt", my: "အန်ဗီယက်" },
  brandMark: "An Việt",
  navHome: { en: "Home", my: "ပင်မ" },
  navTours: { en: "Tours", my: "ခရီးစဉ်များ" },
  navHomestays: { en: "Homestays", my: "နေအိမ်တည်းခို" },
  navBooking: { en: "Book inquiry", my: "ကြိုတင်မေးမြန်း" },
  navPlan: { en: "AI plan", my: "AI အစီအစဉ်" },
  language: { en: "Language", my: "ဘာသာစကား" },
  planTitle: { en: "AI trip planner", my: "AI ခရီးစဉ် စီစဉ်မှု" },
  planSupport: {
    en: "Tell us dates, budget, and interests — get a day-by-day Vietnam itinerary.",
    my: "ရက်၊ ဘတ်ဂျက်နှင့် စိတ်ဝင်စားမှု ပေးပါ — နေ့စဉ် ဗီယက်နမ် အစီအစဉ် ရယူပါ။",
  },
  planBudget: { en: "Budget (USD)", my: "ဘတ်ဂျက် (USD)" },
  planInterests: { en: "Interests", my: "စိတ်ဝင်စားမှုများ" },
  planNotes: { en: "Extra notes", my: "အပိုမှတ်ချက်" },
  planNotesPlaceholder: {
    en: "Slow pace, vegetarian meals, skip nightlife…",
    my: "ဖြည်းဖြည်းသွား၊ သက်သတ်လွတ်၊ ညဘက်ပျော်ပွဲ မလို…",
  },
  planGenerate: { en: "Generate itinerary", my: "အစီအစဉ် ထုတ်ရန်" },
  planGenerating: { en: "Planning…", my: "စီစဉ်နေသည်…" },
  planResult: { en: "Your itinerary", my: "သင့်အစီအစဉ်" },
  planEstimate: { en: "Estimated from", my: "ခန့်မှန်းကုန်ကျ" },
  planBookCta: { en: "Continue to booking inquiry", my: "ကြိုတင်မေးမြန်းသို့ ဆက်ရန်" },
  planViewTour: { en: "View tour", my: "ခရီးကြည့်ရန်" },
  planViewStay: { en: "View homestay", my: "နေအိမ်ကြည့်ရန်" },
  planInterestNature: { en: "Nature", my: "သဘာဝ" },
  planInterestFood: { en: "Food", my: "အစားအသောက်" },
  planInterestHeritage: { en: "Heritage", my: "အမွေအနှစ်" },
  planInterestBeach: { en: "Beach", my: "ကမ်းခြေ" },
  planInterestFamily: { en: "Family", my: "မိသားစု" },
  planEmpty: {
    en: "Choose your dates and interests — your day-by-day plan will appear here.",
    my: "ရက်နှင့် စိတ်ဝင်စားမှု ရွေးပါ — နေ့စဉ်အစီအစဉ် ဒီမှာ ပေါ်လာမည်။",
  },
  planEmptyTitle: {
    en: "Your itinerary awaits",
    my: "သင့်အစီအစဉ် အဆင်သင့်",
  },
  planError: {
    en: "We couldn’t create a plan right now. Please try again in a moment.",
    my: "အခု အစီအစဉ် မထုတ်နိုင်သေးပါ။ ခဏနေမှ ပြန်ကြိုးစားပါ။",
  },
  heroCtaPlan: { en: "Plan with AI", my: "AI ဖြင့် စီစဉ်ရန်" },
  heroHeadline: {
    en: "Plan Vietnam like a clear itinerary.",
    my: "ဗီယက်နမ်ခရီးကို အစီအစဉ်ရှင်းရှင်းနဲ့ စီစဉ်ပါ။",
  },
  heroSupport: {
    en: "Day-by-day tours and warm family homestays — from Ha Long mist to Hoi An lantern streets.",
    my: "နေ့စဉ်အစီအစဉ်ပါ ခရီးစဉ်များနှင့် မိသားစု နေအိမ်တည်းခို — ဟာလောင်မှ ဟွိုင်အန်အထိ။",
  },
  heroCtaTours: { en: "Browse tours", my: "ခရီးစဉ်များကြည့်ရန်" },
  heroCtaHomestays: { en: "Find a homestay", my: "နေအိမ်ရှာရန်" },
  featuredLabel: { en: "Routes", my: "လမ်းကြောင်းများ" },
  stayLabel: { en: "Stay", my: "တည်းခို" },
  featuredTours: { en: "Featured tours", my: "အထူးခရီးစဉ်များ" },
  featuredToursSupport: {
    en: "Clear day schedules you can follow without guesswork.",
    my: "နေ့အလိုက် ရှင်းလင်းသော အစီအစဉ်ဖြင့် လိုက်ပါနိုင်သည်။",
  },
  featuredHomestays: { en: "Homestay stays", my: "နေအိမ်တည်းခိုများ" },
  featuredHomestaysSupport: {
    en: "Sleep in real homes — gardens, kitchens, and hosts who know the neighborhood.",
    my: "တကယ့်နေအိမ်များတွင် တည်းခိုပါ — ဥယျာဉ်၊ မီးဖိုချောင်နှင့် ဒေသသိသော အိမ်ရှင်များ။",
  },
  viewAll: { en: "View all", my: "အားလုံးကြည့်ရန်" },
  days: { en: "days", my: "ရက်" },
  nights: { en: "nights", my: "ည" },
  from: { en: "From", my: "စတင်ဈေး" },
  perPerson: { en: "/ person", my: "/ တစ်ဦး" },
  perNight: { en: "/ night", my: "/ တစ်ည" },
  guests: { en: "guests", my: "ဧည့်သည်" },
  itinerary: { en: "Itinerary", my: "နေ့စဉ်အစီအစဉ်" },
  itinerarySupport: {
    en: "One timeline for the whole trip — morning to evening.",
    my: "ခရီးတစ်ခုလုံးအတွက် နေ့စဉ် အချိန်ဇယား တစ်ခုတည်း။",
  },
  inclusions: { en: "What’s included", my: "ပါဝင်သည်များ" },
  bookThisTour: { en: "Inquire about this tour", my: "ဤခရီးကို မေးမြန်းရန်" },
  bookThisStay: { en: "Inquire about this stay", my: "ဤနေအိမ်ကို မေးမြန်းရန်" },
  amenities: { en: "Amenities", my: "အဆောက်အအုံ / အဆင်ပြေမှုများ" },
  hostNotes: { en: "Host notes", my: "အိမ်ရှင်မှတ်ချက်" },
  toursTitle: { en: "Vietnam tours", my: "ဗီယက်နမ် ခရီးစဉ်များ" },
  toursSupport: {
    en: "Guided routes with a planner-clean day schedule.",
    my: "လမ်းညွှန်ပါ ခရီးလမ်းကြောင်းများနှင့် ရှင်းလင်းသော နေ့စဉ်အစီအစဉ်။",
  },
  homestaysTitle: { en: "Homestays", my: "နေအိမ်တည်းခိုများ" },
  homestaysSupport: {
    en: "Stay with local families across the north, coast, and delta.",
    my: "မြောက်ပိုင်း၊ ကမ်းရိုးတန်းနှင့် မြစ်ဝကျွန်းပေါ်ရှိ ဒေသခံမိသားစုများနှင့် တည်းခိုပါ။",
  },
  bookingTitle: { en: "Booking inquiry", my: "ကြိုတင်မေးမြန်းခြင်း" },
  bookingSupport: {
    en: "Tell us dates and guests. We reply with availability — no payment yet.",
    my: "ရက်နှင့် ဧည့်သည်အရေအတွက် ပေးပါ။ ရရှိနိုင်မှုကို ပြန်လည်အကြောင်းကြားပါမည် — ငွေချေရန် မလိုသေးပါ။",
  },
  formName: { en: "Full name", my: "အမည်အပြည့်အစုံ" },
  formNamePlaceholder: { en: "Your name", my: "သင့်အမည်" },
  formEmail: { en: "Email", my: "အီးမေးလ်" },
  formEmailPlaceholder: { en: "you@email.com", my: "you@email.com" },
  formPhone: { en: "Phone (optional)", my: "ဖုန်း (ရွေးချယ်နိုင်)" },
  formPhonePlaceholder: { en: "+95 …", my: "+95 …" },
  formType: { en: "Interest", my: "စိတ်ဝင်စားမှု" },
  formTypeTour: { en: "Tour", my: "ခရီးစဉ်" },
  formTypeHomestay: { en: "Homestay", my: "နေအိမ်တည်းခို" },
  formTypeBoth: { en: "Tour + homestay", my: "ခရီး + နေအိမ်" },
  formSelection: { en: "Tour or stay", my: "ခရီး သို့မဟုတ် နေအိမ်" },
  formSelectionPlaceholder: { en: "Choose an option", my: "ရွေးချယ်ပါ" },
  formCheckIn: { en: "Check-in / start", my: "စတင်ရက် / ဝင်ရက်" },
  formCheckOut: { en: "Check-out / end", my: "ထွက်ရက် / ပြီးဆုံးရက်" },
  formGuests: { en: "Number of guests", my: "ဧည့်သည်အရေအတွက်" },
  formMessage: { en: "Notes", my: "မှတ်ချက်" },
  formMessagePlaceholder: {
    en: "Dietary needs, pace, cities you care about…",
    my: "အစားအသောက်၊ ခရီးနှုန်း၊ သွားချင်သော မြို့များ…",
  },
  formSubmit: { en: "Send inquiry", my: "မေးမြန်းချက် ပို့ရန်" },
  formSending: { en: "Sending…", my: "ပို့နေသည်…" },
  formSuccess: {
    en: "Inquiry received. We’ll reply by email with options and next steps.",
    my: "မေးမြန်းချက် ရရှိပါပြီ။ ရွေးချယ်စရာများနှင့် နောက်အဆင့်ကို အီးမေးလ်ဖြင့် ပြန်ကြားပါမည်။",
  },
  formError: {
    en: "Please fill in name, email, dates, and guests.",
    my: "အမည်၊ အီးမေးလ်၊ ရက်များနှင့် ဧည့်သည်အရေအတွက် ဖြည့်ပါ။",
  },
  formDateError: {
    en: "Check-out must be after check-in.",
    my: "ထွက်ရက်သည် ဝင်ရက်ထက် နောက်ကျရမည်။",
  },
  retry: { en: "Try again", my: "ပြန်ကြိုးစားရန်" },
  loadErrorTitle: {
    en: "Something went wrong",
    my: "တစ်ခုခု မှားယွင်းနေသည်",
  },
  loadErrorHint: {
    en: "We couldn’t load this right now. Please try again.",
    my: "အခု ဒေတာ မရရှိနိုင်ပါ။ ပြန်ကြိုးစားပါ။",
  },
  formApiError: {
    en: "We couldn’t send your inquiry. Please try again.",
    my: "မေးမြန်းချက် မပို့နိုင်ပါ။ ပြန်ကြိုးစားပါ။",
  },
  notFoundBody: {
    en: "This page is missing or no longer available.",
    my: "ဤစာမျက်နှာ မရှိပါ သို့မဟုတ် မရရှိနိုင်တော့ပါ။",
  },

  emptyTours: { en: "No tours match yet.", my: "ခရီးစဉ် မတွေ့သေးပါ။" },
  emptyHomestays: { en: "No homestays match yet.", my: "နေအိမ် မတွေ့သေးပါ။" },
  notFound: { en: "Not found", my: "မတွေ့ပါ" },
  backToTours: { en: "Back to tours", my: "ခရီးစဉ်များသို့" },
  backToHomestays: { en: "Back to homestays", my: "နေအိမ်များသို့" },
  morning: { en: "Morning", my: "နံနက်" },
  afternoon: { en: "Afternoon", my: "နေ့လည်" },
  evening: { en: "Evening", my: "ညနေ" },
  footerTagline: {
    en: "An Việt — Vietnam tours & homestays planned with a clear schedule.",
    my: "အန်ဗီယက် — ရှင်းလင်းသော အစီအစဉ်ဖြင့် ဗီယက်နမ် ခရီးနှင့် နေအိမ်တည်းခို။",
  },
  howItWorks: { en: "How it works", my: "ဘယ်လိုအလုပ်လုပ်သလဲ" },
  step1Title: { en: "Pick a route or home", my: "လမ်းကြောင်း သို့မဟုတ် အိမ်ရွေးပါ" },
  step1Body: {
    en: "Browse day plans and family stays with prices shown upfront.",
    my: "နေ့စဉ်အစီအစဉ်နှင့် မိသားစုနေအိမ်များကို ဈေးနှုန်းနှင့်အတူ ကြည့်ပါ။",
  },
  step2Title: { en: "Send an inquiry", my: "မေးမြန်းချက် ပို့ပါ" },
  step2Body: {
    en: "Share dates and guest count. We confirm what is free.",
    my: "ရက်နှင့် ဧည့်သည်အရေအတွက် ပေးပါ။ ရရှိနိုင်မှုကို အတည်ပြုပေးပါမည်။",
  },
  step3Title: { en: "Travel on a clear plan", my: "အစီအစဉ်ရှင်းရှင်းနဲ့ သွားပါ" },
  step3Body: {
    en: "Follow one timeline — transfers, meals, and free hours included.",
    my: "အချိန်ဇယား တစ်ခုတည်းကို လိုက်ပါ — ယာဉ်၊ အစားစာနှင့် အားလပ်ချိန်များ ပါဝင်သည်။",
  },
} as const;

export type UiKey = keyof typeof ui;
