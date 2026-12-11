import { uiVi } from "@/lib/i18n-vi";

export type Locale = "en" | "my" | "vi";

export const LOCALE_COOKIE = "anviet-locale";

export type LocalizedString = {
  en: string;
  my: string;
  vi?: string;
};

export function parseLocale(raw: string | undefined): Locale {
  if (raw === "my") return "my";
  if (raw === "vi") return "vi";
  return "en";
}

export function t(value: LocalizedString, locale: Locale): string {
  if (locale === "vi") return value.vi ?? value.en;
  return value[locale];
}

function withVi<const T extends Record<string, LocalizedString | string>>(base: T): T {
  const next = { ...base } as T;
  for (const [key, vi] of Object.entries(uiVi)) {
    if (!vi || !(key in next)) continue;
    const entry = next[key as keyof T];
    if (entry && typeof entry === "object" && "en" in entry) {
      next[key as keyof T] = { ...entry, vi } as T[keyof T];
    }
  }
  return next;
}

const uiBase = {
  brand: { en: "An Việt", my: "အန်ဗီယက်" },
  brandMark: "An Việt",
  navHome: { en: "Home", my: "ပင်မ" },
  navTours: { en: "Tours", my: "ခရီးစဉ်များ" },
  navHomestays: { en: "Stays", my: "တည်းခိုရာများ" },
  stayTypeAll: { en: "All stays", my: "တည်းခိုရာအားလုံး" },
  stayTypeHomestay: { en: "Homestays", my: "နေအိမ်တည်းခို" },
  stayTypeHotel: { en: "Hotels", my: "ဟိုတယ်များ" },
  stayTypeBadgeHomestay: { en: "Homestay", my: "နေအိမ်" },
  stayTypeBadgeHotel: { en: "Hotel", my: "ဟိုတယ်" },
  tourFormatDay: { en: "Day tours", my: "တစ်နေ့ခရီး" },
  tourFormatMulti: { en: "Multi-day", my: "ရက်ပေါင်းခရီး" },
  alertsTitle: { en: "Travel alerts", my: "ခရီးသတိပေးချက်များ" },
  alertsEmpty: {
    en: "No Vietnam holiday notices in this window.",
    my: "ဤကာလတွင် ဗီယက်နမ် ရုံးပိတ်သတိပေးချက် မရှိသေးပါ။",
  },
  alertsMarkRead: { en: "Mark all read", my: "အားလုံး ဖတ်ပြီးဟု မှတ်မည်" },
  alertsDismiss: { en: "Dismiss", my: "ပိတ်မည်" },
  alertKindHoliday: { en: "Public holiday", my: "အများပြည်သူပိတ်ရက်" },
  alertKindTravel: { en: "Travel tip", my: "ခရီးအကြံပြု" },
  alertKindOps: { en: "Notice", my: "အသိပေးချက်" },
  alertsAria: { en: "Travel alerts", my: "ခရီးသတိပေးချက်များ" },
  navPackages: { en: "Packages", my: "ပက်ကေ့ချ်များ" },
  navBooking: { en: "Book inquiry", my: "ကြိုတင်မေးမြန်း" },
  navPlan: { en: "AI plan", my: "AI အစီအစဉ်" },
  language: { en: "Language", my: "ဘာသာစကား" },
  planTitle: { en: "AI trip planner", my: "AI ခရီးစဉ် စီစဉ်ရေး" },
  planSupport: {
    en: "Tell us dates, budget, and interests — get a day-by-day Vietnam itinerary.",
    my: "ရက်များ၊ ဘတ်ဂျက်နဲ့ စိတ်ဝင်စားမှုတွေ ပြောပြပါ — နေ့စဉ် ဗီယက်နမ် အစီအစဉ် ရယူပါ။",
  },
  planBudget: { en: "Budget (USD)", my: "ဘတ်ဂျက် (USD)" },
  planInterests: { en: "Interests", my: "စိတ်ဝင်စားမှုများ" },
  planNotes: { en: "Extra notes", my: "အပိုမှတ်ချက်" },
  planNotesPlaceholder: {
    en: "Slow pace, vegetarian meals, skip nightlife…",
    my: "ဖြည်းဖြည်းသွားချင်၊ သက်သတ်လွတ်၊ ညဘက်အပျော်အပါး မလို…",
  },
  planGenerate: { en: "Generate itinerary", my: "အစီအစဉ် ထုတ်ရန်" },
  planGenerating: { en: "Planning…", my: "စီစဉ်နေပါသည်…" },
  planResult: { en: "Your itinerary", my: "သင့်အစီအစဉ်" },
  planEstimate: { en: "Estimated from", my: "ခန့်မှန်းကုန်ကျ" },
  planSourceGemini: {
    en: "Drafted with Gemini",
    my: "Gemini ဖြင့် ရေးဆွဲထားသည်",
  },
  planSourceSample: {
    en: "Sample itinerary (AI briefly unavailable)",
    my: "နမူနာ အစီအစဉ် (AI ခဏ မရသေးပါ)",
  },
  planBookCta: {
    en: "Continue to booking inquiry",
    my: "ကြိုတင်မေးမြန်းသို့ ဆက်ရန်",
  },
  planViewTour: { en: "View tour", my: "ခရီးစဉ်ကြည့်ရန်" },
  planViewStay: { en: "View stay", my: "တည်းခိုရာကြည့်ရန်" },
  planInterestNature: { en: "Nature", my: "သဘာဝ" },
  planInterestFood: { en: "Food", my: "အစားအသောက်" },
  planInterestHeritage: { en: "Heritage", my: "အမွေအနှစ်" },
  planInterestBeach: { en: "Beach", my: "ကမ်းခြေ" },
  planInterestFamily: { en: "Family", my: "မိသားစု" },
  planEmpty: {
    en: "Choose your dates and interests — your day-by-day plan will appear here.",
    my: "ရက်နဲ့ စိတ်ဝင်စားမှု ရွေးပါ — နေ့စဉ်အစီအစဉ် ဒီမှာ ပေါ်လာပါမယ်။",
  },
  planEmptyTitle: {
    en: "Your itinerary awaits",
    my: "သင့်အစီအစဉ်ကို စောင့်မျှော်နေပါတယ်",
  },
  planError: {
    en: "We couldn’t create a plan right now. Please try again in a moment.",
    my: "အခု အစီအစဉ် မထုတ်နိုင်သေးပါ။ ခဏနေမှ ပြန်ကြိုးစားပါ။",
  },
  planInterestsError: {
    en: "Choose at least one interest so we can build your itinerary.",
    my: "အစီအစဉ်ချရန် စိတ်ဝင်စားမှု အနည်းဆုံး တစ်ခု ရွေးပါ။",
  },
  heroCtaPlan: { en: "Plan with AI", my: "AI နဲ့ စီစဉ်ရန်" },
  heroHeadline: {
    en: "Vietnam, planned with quiet clarity.",
    my: "ဗီယက်နမ်ခရီးကို တိတိကျကျ၊ ရှင်းရှင်းလင်းလင်း စီစဉ်ပါ။",
  },
  heroSupport: {
    en: "Guided day routes across the country, and handpicked homes along Da Nang’s coast.",
    my: "နိုင်ငံအနှံ့ လမ်းညွှန်ပါ နေ့စဉ်ခရီးများ၊ ဒါနန်းကမ်းခြေတစ်လျှောက် ရွေးချယ်ထားသော နေအိမ်များ။",
  },
  heroCtaTours: { en: "Browse tours", my: "ခရီးစဉ်များကြည့်ရန်" },
  heroCtaHomestays: { en: "Find a Da Nang stay", my: "ဒါနန်းတည်းခိုရာ ရှာရန်" },
  featuredLabel: { en: "Routes", my: "လမ်းကြောင်းများ" },
  stayLabel: { en: "Da Nang", my: "ဒါနန်း" },
  featuredTours: { en: "Featured tours", my: "အထူးခရီးစဉ်များ" },
  featuredToursSupport: {
    en: "Clear day schedules you can follow without guesswork.",
    my: "ခန့်မှန်းစရာ မလိုဘဲ လိုက်နိုင်တဲ့ နေ့စဉ်အစီအစဉ်များ။",
  },
  featuredHomestays: { en: "Stays in Da Nang", my: "ဒါနန်းရှိ တည်းခိုရာများ" },
  featuredHomestaysSupport: {
    en: "Beach lofts, river flats, and quiet hillside houses — from My Khe to Son Tra.",
    my: "ကမ်းခြေလော့ဖ်၊ မြစ်ကမ်းတိုက်ခန်း၊ တောင်စောင်းအိမ်ငြိမ်များ — မီခေမှ ဆွန်ထရာအထိ။",
  },
  viewAll: { en: "View all", my: "အားလုံးကြည့်ရန်" },
  days: { en: "days", my: "ရက်" },
  nights: { en: "nights", my: "ည" },
  from: { en: "From", my: "စျေးစ၍" },
  perPerson: { en: "/ person", my: "/ တစ်ဦး" },
  perNight: { en: "/ night", my: "/ တစ်ည" },
  guests: { en: "guests", my: "ဧည့်သည်" },
  itinerary: { en: "Itinerary", my: "နေ့စဉ်အစီအစဉ်" },
  itinerarySupport: {
    en: "One timeline for the whole trip — morning to evening.",
    my: "ခရီးတစ်ခုလုံးအတွက် နံနက်မှ ညနေအထိ အချိန်ဇယား တစ်ခုတည်း။",
  },
  inclusions: { en: "What’s included", my: "ပါဝင်သောအရာများ" },
  bookThisTour: { en: "Inquire about this tour", my: "ဤခရီးစဉ်ကို မေးမြန်းရန်" },
  tourDeparturesTitle: {
    en: "Upcoming departures",
    my: "ရှေ့လျား ထွက်ခွာရက်များ",
  },
  tourDeparturesSupport: {
    en: "Fixed dates with seats held for this tour — pick one to pre-fill your inquiry.",
    my: "ဤခရီးစဉ်အတွက် နေရာများ ထားရှိသော ရက်များ — မေးမြန်းရန် တစ်ခု ရွေးပါ။",
  },
  tourSeatsLeftLabel: { en: "seats left", my: "နေရာ ကျန်" },
  tourDepartureFull: { en: "Fully booked", my: "ပြည့်သွားပြီ" },
  tourDepartureBookCta: { en: "Inquire for this date", my: "ဤရက်အတွက် မေးမြန်းရန်" },
  bookThisStay: { en: "Inquire about this stay", my: "ဤတည်းခိုရာကို မေးမြန်းရန်" },
  amenities: { en: "Amenities", my: "အဆင်ပြေမှုများ" },
  hostNotes: { en: "Host notes", my: "အိမ်ရှင်မှတ်ချက်" },
  bedrooms: { en: "bedrooms", my: "အိပ်ခန်း" },
  beds: { en: "beds", my: "အိပ်ရာ" },
  bathrooms: { en: "baths", my: "ရေချိုးခန်း" },
  reviews: { en: "reviews", my: "သုံးသပ်ချက်" },
  propertyApartment: { en: "apartment", my: "တိုက်ခန်း" },
  propertyHouse: { en: "house", my: "အိမ်" },
  propertyRoom: { en: "room", my: "အခန်း" },
  inquiryOnlyHint: {
    en: "Send an inquiry — we confirm availability. No payment on the site yet.",
    my: "မေးမြန်းချက် ပို့ပါ — ရရှိနိုင်မှုကို အတည်ပြုပေးပါမယ်။ ဒီဆိုက်မှာ ငွေချေရန် မလိုသေးပါ။",
  },
  searchStay: { en: "Search stays", my: "တည်းခိုရာ ရှာရန်" },
  searchStayPlaceholder: {
    en: "Beach loft, river view, family villa…",
    my: "ကမ်းခြေလော့ဖ်၊ မြစ်မြင်ကွင်း၊ မိသားစုဗီလာ…",
  },
  searchCta: { en: "Search", my: "ရှာရန်" },
  searching: { en: "Searching…", my: "ရှာနေပါသည်…" },
  staysFound: { en: "stays in Da Nang", my: "ခု ဒါနန်းရှိ တည်းခိုရာ" },
  neighborhood: { en: "Neighborhood", my: "ရပ်ကွက်" },
  anyNeighborhood: { en: "Any neighborhood", my: "ရပ်ကွက်အားလုံး" },
  filterAll: { en: "All", my: "အားလုံး" },
  filterBeach: { en: "Beach", my: "ကမ်းခြေ" },
  filterCityCenter: { en: "City center", my: "မြို့လယ်" },
  filterAirport: { en: "Near airport", my: "လေဆိပ်အနီး" },
  filterFamily: { en: "Family", my: "မိသားစု" },
  filterWifi: { en: "Wi‑Fi", my: "Wi‑Fi" },
  filterAc: { en: "A/C", my: "လေအေးပေးစက်" },
  toursTitle: { en: "Vietnam tours", my: "ဗီယက်နမ် ခရီးစဉ်များ" },
  toursSupport: {
    en: "Guided routes with a planner-clean day schedule.",
    my: "လမ်းညွှန်ပါ ခရီးလမ်းကြောင်းများနဲ့ ရှင်းလင်းတဲ့ နေ့စဉ်အစီအစဉ်။",
  },
  homestaysTitle: { en: "Stays in Da Nang", my: "ဒါနန်းရှိ တည်းခိုရာများ" },
  homestaysSupport: {
    en: "Browse apartments, houses, and rooms across Da Nang — filter by dates, guests, and neighborhood.",
    my: "ဒါနန်းတစ်မြို့လုံးရှိ တိုက်ခန်း၊ အိမ်နဲ့ အခန်းများကို ရက်၊ ဧည့်သည်နဲ့ ရပ်ကွက်အလိုက် ရှာပါ။",
  },
  bookingTitle: { en: "Booking inquiry", my: "ကြိုတင်မေးမြန်းခြင်း" },
  bookingSupport: {
    en: "Tell us dates and guests. We reply with availability — no payment yet.",
    my: "ရက်နဲ့ ဧည့်သည်အရေအတွက် ပြောပြပါ။ ရရှိနိုင်မှုကို ပြန်ကြားပေးပါမယ် — ငွေချေရန် မလိုသေးပါ။",
  },
  formName: { en: "Full name", my: "အမည်အပြည့်အစုံ" },
  formNamePlaceholder: { en: "Your name", my: "သင့်အမည်" },
  formEmail: { en: "Email", my: "အီးမေးလ်" },
  formEmailPlaceholder: { en: "you@email.com", my: "you@email.com" },
  formPhone: { en: "Phone (optional)", my: "ဖုန်း (မဖြည့်လည်းရ)" },
  formPhonePlaceholder: { en: "+95 …", my: "+95 …" },
  formType: { en: "Interest", my: "စိတ်ဝင်စားမှု" },
  formTypeTour: { en: "Tour", my: "ခရီးစဉ်" },
  formTypeHomestay: { en: "Da Nang stay", my: "ဒါနန်းတည်းခိုရာ" },
  formTypeBoth: { en: "Tour + stay", my: "ခရီးစဉ် + တည်းခိုရာ" },
  formTypePackage: { en: "Package / combo", my: "ပက်ကေ့ချ် / ပေါင်းစပ်" },
  formSectionTrip: { en: "Your trip", my: "သင့်ခရီး" },
  formSectionContact: { en: "Contact", my: "ဆက်သွယ်ရန်" },
  formSectionNotes: { en: "Notes", my: "မှတ်ချက်များ" },
  packagesTitle: { en: "Coastal packages", my: "ကမ်းရိုးတန်း ပက်ကေ့ချ်များ" },
  packagesSupport: {
    en: "Stay + tour combos you can inquire about as one selection — we coordinate timing and transfers.",
    my: "တစ်ခါတည်း ရွေးချယ်နိုင်သော တည်းခိုရာ + ခရီးစဉ် ပေါင်းစပ်ချက်များ — အချိန်ဇယားနှင့် ယာဉ်ပို့ဆောင်မှု စီစဉ်ပေးသည်။",
  },
  backToPackages: { en: "Back to packages", my: "ပက်ကေ့ချ်များသို့ ပြန်ရန်" },
  bookThisPackage: { en: "Inquire about this package", my: "ဤပက်ကေ့ချ်ကို မေးမြန်းရန်" },
  packageInquiryClosed: {
    en: "Inquiries paused for this package",
    my: "ဤပက်ကေ့ဂျ်အတွက် မေးမြန်းမှု ခေတ္တရပ်ထား",
  },
  packageInquiryClosedHint: {
    en: "We’re not taking new requests for this bundle right now. Browse other packages or message us on WhatsApp for alternatives.",
    my: "ဤပေါင်းစပ်အတွက် ယခုအချိန် မေးမြန်းချက်မယူပါ။ အခြား ပက်ကေ့ဂျ်များ ကြည့်ပါ သို့မဟုတ် WhatsApp ဖြင့် ဆက်သွယ်ပါ။",
  },
  packageIncludes: { en: "What's included", my: "ပါဝင်သည်များ" },
  packageCombo: { en: "Combo", my: "ပေါင်းစပ်" },
  featuredPackages: { en: "Curated packages", my: "ရွေးချယ်ထားသော ပက်ကေ့ချ်များ" },
  featuredPackagesSupport: {
    en: "Editorial pairings across bay mist, heritage towns, and Da Nang home bases.",
    my: "ပင်လယ်ကွေ့မြူ၊ အမွေအနှစ်မြို့များနှင့် ဒါနန်းအခြေစိုက် ပေါင်းစပ်ချက်များ။",
  },
  gettingHereTitle: { en: "Getting here", my: "ရောက်ရှိနည်း" },
  gettingHereSupport: {
    en: "Transfer tips from airport, train, or road — hosts can meet you when you share arrival time.",
    my: "လေဆိပ်၊ ရထား သို့မဟုတ် လမ်းမှ ရောက်ရှိနည်း — ရောက်ချိန် ပို့ပေးပါက အိမ်ရှင်များ ဆုံဆည်းနိုင်သည်။",
  },
  openInMaps: { en: "Open location on map", my: "မြေပုံတွင် နေရာ ဖွင့်" },
  grabTipTitle: { en: "Grab tip", my: "Grab အကြံပြု" },
  seasonNoteTitle: { en: "Season & weather", my: "ရာသီနှင့် ရာသီဥတု" },
  tourFromDaNang: { en: "From Đà Nẵng", my: "ဒါနန်းမှ" },
  tourHubNorth: { en: "North", my: "မြောက်" },
  tourHubMekong: { en: "Mekong", my: "မဲခေါင်ဝ" },
  tourHubCentral: { en: "Central coast", my: "အလယ်ပိုင်း ကမ်း" },
  hostVoice: { en: "Host voice", my: "အိမ်ရှင်သံ" },
  editorialAtmosphere: { en: "Atmosphere", my: "လေထု" },
  whatsappCta: { en: "Chat on WhatsApp", my: "WhatsApp တွင် စကားပြောရန်" },
  emptyPackages: { en: "No packages listed yet.", my: "ပက်ကေ့ချ် မရှိသေးပါ။" },
  formSelection: { en: "Tour or stay", my: "ခရီးစဉ် သို့မဟုတ် တည်းခိုရာ" },
  formSelectionPlaceholder: { en: "Choose an option", my: "တစ်ခု ရွေးပါ" },
  formCheckIn: { en: "Check-in", my: "ဝင်ရက်" },
  formCheckOut: { en: "Check-out", my: "ထွက်ရက်" },
  tripStart: { en: "Start date", my: "စတင်ရက်" },
  tripEnd: { en: "End date", my: "ပြီးဆုံးရက်" },
  formGuests: { en: "Guests", my: "ဧည့်သည်" },
  night: { en: "night", my: "ည" },
  guestOne: { en: "guest", my: "ဦး" },
  guestMany: { en: "guests", my: "ဦး" },
  fewerGuests: { en: "Fewer guests", my: "ဧည့်သည် လျှော့ရန်" },
  moreGuests: { en: "More guests", my: "ဧည့်သည် တိုးရန်" },
  anyDates: { en: "Any dates", my: "ရက်မရွေး" },
  editSearch: { en: "Edit", my: "ပြင်ရန်" },
  close: { en: "Close", my: "ပိတ်ရန်" },
  clearSearch: { en: "Clear", my: "ရှင်းရန်" },
  showStays: { en: "Show stays", my: "တည်းခိုရာ ပြရန်" },
  inquiryBadge: {
    en: "Free inquiry · no payment",
    my: "အခမဲ့မေးမြန်း · ငွေမချေရ",
  },
  trustAria: {
    en: "How inquiries work",
    my: "မေးမြန်းချက် လုပ်ငန်းစဉ်",
  },
  trustKicker: { en: "Before you send", my: "မပို့ခင်" },
  trustReplyTime: {
    en: "We usually reply within one business day (often sooner).",
    my: "စာရင်းအင်း တစ်ရက်အတွင်း ပြန်ကြားပါမယ် (မကြာခဏ ပိုမြန်တတ်ပါတယ်)။",
  },
  trustNoCharge: {
    en: "This form is a free inquiry — nothing is charged when you submit.",
    my: "ဤပုံစာသည် အခမဲ့မေးမြန်းချက်သာ — ပို့လိုက်သည်နှင့် ငွေမကောက်ခံပါ။",
  },
  trustHumanHost: {
    en: "A human coordinator or host reviews your dates and answers by email.",
    my: "သင့်ရက်များကို လူသားညှိနှိုင်းသူ သို့မဟုတ် အိမ်ရှင် ပြန်လည်သုံးသပ်ပြီး အီးမေးလ်ဖြင့် အကြောင်းပြန်ပါမယ်။",
  },
  trustWhatsApp: {
    en: "Prefer chat? Message us on WhatsApp",
    my: "စာပို့ချင်ပါသလား? WhatsApp တွင် ဆက်သွယ်ပါ",
  },
  estTotal: { en: "Est. total", my: "ခန့်မှန်း စုစုပေါင်း" },
  addDatesHint: {
    en: "Add dates on the stays page to see a total.",
    my: "စုစုပေါင်းကြည့်ရန် တည်းခိုရာစာမျက်နှာမှာ ရက်ထည့်ပါ။",
  },
  successTitle: { en: "Inquiry sent", my: "မေးမြန်းချက် ပို့ပြီးပါပြီ" },
  successReply: {
    en: "We’ll reply within one business day to",
    my: "တစ်ရက်အတွင်း ဤအီးမေးလ်သို့ ပြန်ကြားပါမယ် —",
  },
  successSummary: { en: "Your request", my: "သင့်တောင်းဆိုချက်" },
  summaryFor: { en: "For", my: "အတွက်" },
  summaryDates: { en: "Dates", my: "ရက်" },
  summaryGuests: { en: "Guests", my: "ဧည့်သည်" },
  successFaster: { en: "Need a faster answer?", my: "အမြန်သိချင်ပါသလား?" },
  successAnother: { en: "Send another inquiry", my: "နောက်ထပ် မေးမြန်းရန်" },
  successBrowse: { en: "Browse more stays", my: "တည်းခိုရာများ ဆက်ကြည့်ရန်" },
  planLoading1: {
    en: "Reading your dates and interests…",
    my: "ရက်နဲ့ စိတ်ဝင်စားမှုတွေ ဖတ်နေပါတယ်…",
  },
  planLoading2: {
    en: "Matching tours and Da Nang stays…",
    my: "ခရီးစဉ်နဲ့ ဒါနန်းတည်းခိုရာ ရွေးနေပါတယ်…",
  },
  planLoading3: {
    en: "Writing your day-by-day plan…",
    my: "နေ့စဉ်အစီအစဉ် ရေးနေပါတယ်…",
  },
  planLoadingHint: {
    en: "This usually takes 10–20 seconds.",
    my: "ပုံမှန် ၁၀–၂၀ စက္ကန့်ခန့် ကြာပါတယ်။",
  },
  showAllPhotos: { en: "Show all photos", my: "ဓာတ်ပုံအားလုံး" },
  prevPhoto: { en: "Previous photo", my: "ယခင်ပုံ" },
  nextPhoto: { en: "Next photo", my: "နောက်ပုံ" },
  formMessage: { en: "Notes", my: "မှတ်ချက်" },
  formMessagePlaceholder: {
    en: "Dietary needs, pace, cities you care about…",
    my: "အစားအသောက်လိုအပ်ချက်၊ ခရီးသွားပုံစံ၊ သွားချင်တဲ့မြို့များ…",
  },
  formSubmit: { en: "Send inquiry", my: "မေးမြန်းချက် ပို့ရန်" },
  formSending: { en: "Sending…", my: "ပို့နေပါသည်…" },
  formSuccess: {
    en: "Inquiry received. We’ll reply by email with options and next steps.",
    my: "မေးမြန်းချက် ရရှိပါပြီ။ ရွေးချယ်စရာများနဲ့ နောက်အဆင့်ကို အီးမေးလ်နဲ့ ပြန်ကြားပါမယ်။",
  },
  formError: {
    en: "Please fill in name, email, dates, and guests.",
    my: "အမည်၊ အီးမေးလ်၊ ရက်များနဲ့ ဧည့်သည်အရေအတွက် ဖြည့်ပါ။",
  },
  formDateError: {
    en: "Check-out must be after check-in.",
    my: "ထွက်ရက်သည် ဝင်ရက်ထက် နောက်ကျရပါမယ်။",
  },
  retry: { en: "Try again", my: "ပြန်ကြိုးစားရန်" },
  loadStatus: { en: "Loading…", my: "ဖွင့်နေပါသည်…" },
  loadErrorTitle: {
    en: "Something went wrong",
    my: "တစ်ခုခု မှားယွင်းနေပါတယ်",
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

  emptyTours: { en: "No tours match yet.", my: "ကိုက်ညီတဲ့ ခရီးစဉ် မတွေ့သေးပါ။" },
  emptyHomestays: {
    en: "No Da Nang stays match these filters yet.",
    my: "ဤစစ်ထုတ်ချက်နဲ့ ကိုက်ညီတဲ့ ဒါနန်းတည်းခိုရာ မတွေ့သေးပါ။",
  },
  notFound: { en: "Not found", my: "မတွေ့ပါ" },
  backToTours: { en: "Back to tours", my: "ခရီးစဉ်များသို့ ပြန်ရန်" },
  backToHomestays: { en: "Back to stays", my: "တည်းခိုရာများသို့ ပြန်ရန်" },
  morning: { en: "Morning", my: "နံနက်" },
  afternoon: { en: "Afternoon", my: "နေ့လည်" },
  evening: { en: "Evening", my: "ညနေ" },
  footerTagline: {
    en: "An Việt — clear Vietnam itineraries, and stays chosen for Da Nang.",
    my: "အန်ဗီယက် — ဗီယက်နမ်ခရီးအစီအစဉ် ရှင်းရှင်း၊ ဒါနန်းအတွက် ရွေးချယ်ထားသော တည်းခိုရာများ။",
  },
  footerExplore: { en: "Explore", my: "လှည့်ကြည့်ရန်" },
  footerContact: { en: "Contact us", my: "ဆက်သွယ်ရန်" },
  footerContactHint: {
    en: "Questions about tours or Da Nang stays — we reply within one business day.",
    my: "ခရီးစဉ် သို့မဟုတ် ဒါနန်းတည်းခိုရာ မေးခွန်းများ — တစ်ရက်အတွင်း ပြန်ကြားပါမယ်။",
  },
  footerEmail: { en: "Email", my: "အီးမေးလ်" },
  footerPhone: { en: "Phone / WhatsApp", my: "ဖုန်း / WhatsApp" },
  footerTelegram: { en: "Telegram", my: "Telegram" },
  footerAddress: { en: "Office", my: "ရုံး" },
  footerAddressValue: {
    en: "Hai Chau, Da Nang, Vietnam",
    my: "ဟိုင်ချောင်၊ ဒါနန်း၊ ဗီယက်နမ်",
  },
  footerHours: { en: "Hours", my: "ဖွင့်ချိန်" },
  footerHoursValue: {
    en: "Mon–Sat, 9:00–18:00 (ICT)",
    my: "တနင်္လာ–စနေ၊ ၉:၀၀–၁၈:၀၀ (ICT)",
  },
  footerInquiryCta: {
    en: "Send a booking inquiry",
    my: "ကြိုတင်မေးမြန်းချက် ပို့ရန်",
  },
  footerRights: {
    en: "All rights reserved.",
    my: "မူပိုင်ခွင့်အားလုံး လက်ဝယ်ရှိသည်။",
  },
  footerTerms: { en: "Terms of service", my: "ဝန်ဆောင်မှု စည်းကမ်းများ" },
  footerPrivacy: { en: "Privacy policy", my: "ကိုယ်ရေးအချက်အလက် မူဝါဒ" },
  phrasesTitle: { en: "Travel phrases", my: "ခရီးသွား စကားစုများ" },
  phrasesSupport: {
    en: "Short English · Myanmar · Vietnamese lines for cafes, Grab, and the beach.",
    my: "ကော်ဖီဆိုင်၊ Grab နှင့် ကမ်းခြေအတွက် အင်္ဂလိပ် · မြန်မာ · ဗီယက်နမ် စကားတိုများ။",
  },
  travelTipsTitle: { en: "Travel tips", my: "ခရီးသွား အကြံပြုချက်များ" },
  travelTipsSupport: {
    en: "Visa, flights, and money notes for Myanmar guests heading to Da Nang.",
    my: "ဒါနန်းသို့ သွားမည့် မြန်မာဧည့်သည်များအတွက် ဗီဇာ၊ လေယာဉ်နှင့် ငွေ အကြံပြုချက်များ။",
  },
  travelTipsVisaTitle: { en: "Visa snapshot", my: "ဗီဇာ အကျဉ်း" },
  travelTipsVisaBody: {
    en: "Rules change — always confirm with the Vietnam e-visa site or your embassy before you fly.\n\nMany Myanmar passport holders use Vietnam’s e-visa for tourism. Apply early, match your passport name exactly, and keep a PDF of the approval for immigration at Da Nang (DAD), Hanoi (HAN), or Ho Chi Minh City (SGN).\n\nWe are not a visa agency; message us if you want a plain-language checklist for your dates.",
    my: "စည်းမျဉ်းများ ပြောင်းတတ်သည် — ပျံသန်းမီ Vietnam e-visa site သို့မဟုတ် သံရုံးနှင့် အတည်ပြုပါ။\n\nမြန်မာ နိုင်ငံကူးလက်မှတ်များ များသောအားဖြင့် ခရီးသွား e-visa သုံးသည်။ စောစော လျှောက်ပါ၊ နာမည် တိကျစွာ ထည့်ပါ၊ ဒါနန်း (DAD) / ဟာနွိုင်း (HAN) / ဟိုချီမင်း (SGN) တွင် PDF ထားပါ။\n\nကျွန်ုပ်တို့ ဗီဇာအေဂျင်စီ မဟုတ် — ရက်များအတွက် စစ်ဆေးစာရင်း လိုရင် စာပို့ပါ။",
  },
  travelTipsFlightTitle: { en: "Flights & arrival", my: "လေယာဉ်နှင့် ရောက်ရှိခြင်း" },
  travelTipsFlightBody: {
    en: "Common paths: Yangon (RGN) → Bangkok or Singapore → Da Nang (DAD), or via Hanoi / Ho Chi Minh City with a short domestic hop.\n\nFrom DAD, Grab or taxi to My Khe / Hai Chau usually takes 15–25 minutes. Share your flight number in the inquiry so we can suggest a realistic check-in time.\n\nLate arrivals: choose a near-airport stay or ask the host for paid pickup.",
    my: "အသုံးများသော လမ်း: ရန်ကုန် (RGN) → ဘန်ကောက် သို့မဟုတ် စင်္ကာပူ → ဒါနန်း (DAD)၊ သို့မဟုတ် ဟာနွိုင်း / ဟိုချီမင်းမှ ပြည်တွင်းလေယာဉ်တို။\n\nDAD မှ မီခေ / ဟိုင်ချောင်သို့ Grab ဖြင့် များသောအားဖြင့် ၁၅–၂၅ မိနစ်။ မေးမြန်းချက်တွင် လေယာဉ်နံပါတ် ထည့်ပါ — check-in အချိန် အကြံပေးနိုင်သည်။\n\nညနက်ရောက်ရင် လေဆိပ်အနီး တည်းခို သို့မဟုတ် အိမ်ရှင်ထံမှ ခေါ်ယူ တောင်းပါ။",
  },
  travelTipsMoneyTitle: { en: "Money on the ground", my: "နေရာတွင် ငွေ" },
  travelTipsMoneyBody: {
    en: "Prices on An Việt are shown in USD (with optional VND / MMK display). Card and VietQR deposits appear on your quote when we request them.\n\nPrefer KBZPay / Wave / AYA from Myanmar? Tell us on WhatsApp or Telegram with your confirmation number — we send transfer steps.\n\nCarry some VND cash for cafes and Grab; ATMs are common in Hai Chau and An Thuong.",
    my: "An Việt တွင် စျေးနှုန်းများကို USD (VND / MMK ပြသနိုင်) ဖြင့် ပြသည်။ အပ်ငွေ တောင်းပါက quote ပေါ်တွင် ကတ် / VietQR ပေါ်မည်။\n\nKBZPay / Wave / AYA ကို နှစ်သက်ရင် confirmation နံပါတ်နှင့် WhatsApp သို့မဟုတ် Telegram မှ ဆက်သွယ်ပါ။\n\nကော်ဖီဆိုင်နှင့် Grab အတွက် VND ငွေသား အနည်းငယ် ယူပါ — ဟိုင်ချောင်နှင့် အန်ထွောင်တွင် ATM များရှိသည်။",
  },
  legalUpdated: {
    en: "Last updated December 2025. We post changes on this page.",
    my: "နောက်ဆုံး ပြင်ဆင်ချက် — ဒီဇင်ဘာ ၂၀၂၅။ ပြောင်းလဲမှုများကို ဤစာမျက်နှာတွင် ဖြန့်ဖြူးပါမယ်။",
  },
  termsTitle: { en: "Guest terms", my: "ဧည့်သည် စည်းကမ်းများ" },
  termsSupport: {
    en: "A plain guide for using An Việt — inquiries, accounts, and An Points — without payment on the site.",
    my: "An Việt အသုံးပြုရေး ရှင်းလင်းချက် — မေးမြန်းမှု၊ အကောင့်နှင့် An Points။ ဒီဆိုက်မှာ ငွေမချေရသေးပါ။",
  },
  termsSecPurposeTitle: { en: "What An Việt is", my: "An Việt ဘာလဲ" },
  termsSecPurposeBody: {
    en: "An Việt helps you explore Vietnam tours and Da Nang stays with clear day plans and a simple inquiry flow. We are a planning and coordination service for guests — not an online checkout or payment processor.\n\nListings, prices shown on the site, and sample itineraries are guides. Your trip is confirmed only after we (and hosts or operators, when involved) agree on dates, availability, and next steps by email or message.",
    my: "An Việt သည် ဗီယက်နမ်ခရီးစဉ်များနှင့် ဒါနန်းတည်းခိုရာများကို ရှင်းလင်းတဲ့ နေ့စဉ်အစီအစဉ်နှင့် လွယ်ကူတဲ့ မေးမြန်းမှုလုပ်ငန်းစဉ်ဖြင့် ရှာဖွေကြည့်ရှုနိုင်စေပါသည်။ ဧည့်သည်များအတွက် စီစဉ်/ညှိနှိုင်းဝန်ဆောင်မှု ဖြစ်ပြီး အွန်လိုင်းငွေချေစနစ် မဟုတ်ပါ။\n\nဆိုက်ပေါ်ရှိ စာရင်းများ၊ ဈေးနှုန်းများနှင့် နမူနာအစီအစဉ်များသည် လမ်းညွှန်များသာ ဖြစ်သည်။ ခရီးသည် အီးမေးလ် သို့မဟုတ် မက်ဆေ့ချ်ဖြင့် ရက်များ၊ ရရှိနိုင်မှုနှင့် နောက်အဆင့်များကို သဘောတူပြီးမှ အတည်ဖြစ်ပါသည်။",
  },
  termsSecInquiryTitle: { en: "Booking inquiries", my: "ကြိုတင်မေးမြန်းခြင်း" },
  termsSecInquiryBody: {
    en: "Sending an inquiry is free. You share dates, guest count, and notes; we reply with availability, options, and how to proceed — usually within one business day.\n\nWhen we request a deposit, you may pay by secure card checkout (when enabled) or by bank transfer using instructions on your quote link. We also explain any payment step on email, phone, WhatsApp, or Telegram. You are not obliged to book after an inquiry.",
    my: "မေးမြန်းချက် ပို့ခြင်းသည် အခမဲ့ ဖြစ်သည်။ ရက်၊ ဧည့်သည်အရေအတွက်နှင့် မှတ်ချက်များ ပေးပါ; ရရှိနိုင်မှု၊ ရွေးချယ်စရာများနှင့် ဆက်လက်အဆင့်များကို — ပုံမှန် တစ်ရက်အတွင်း — ပြန်ကြားပါမယ်။\n\nယနေ့ anviet.travel တွင် ကတ်/ပိုက်ဆံအိတ်ဖြင့် ငွေချေခြင်း မရှိသေးပါ။ နောက်ပိုင်း အကြေးငွေ သို့မဟုတ် ငွေချေဖို့ လိုပါက အီးမေးလ်၊ ဖုန်း၊ WhatsApp သို့မဟုတ် Telegram ဖြင့် ရှင်းပြပါမယ်။ မေးမြန်းပြီး မမှာယူခြင်း ရွေးချယ်ခွင့်ရှိပါသည်။",
  },
  termsSecAccountTitle: { en: "Your guest account", my: "သင့်ဧည့်သည် အကောင့်" },
  termsSecAccountBody: {
    en: "An optional account lets you save stays and tours, see inquiry history, and track An Points. Please use accurate contact details so we and hosts can reach you.\n\nKeep your password private. You are responsible for activity under your account. Tell us promptly if you think someone else has access.",
    my: "ရွေးချယ်နိုင်သော အကောင့်ဖြင့် တည်းခိုရာ/ခရီးစဉ်များ သိမ်းခြင်း၊ မေးမြန်းမှတ်တမ်းကြည့်ခြင်းနှင့် An Points ခြေရာခံခြင်း လုပ်နိုင်သည်။ ဆက်သွယ်နိုင်ရန် မှန်ကန်သော အချက်အလက် ထည့်ပါ။\n\nစကားဝှက်ကို လျှို့ဝှက်ထားပါ။ အကောင့်အောက်ရှိ လုပ်ဆောင်ချက်များအတွက် သင့်တာဝန် ဖြစ်သည်။ အခြားသူ ဝင်သုံးနေပုံရပါက အမြန် အသိပေးပါ။",
  },
  termsSecPointsTitle: { en: "An Points loyalty", my: "An Points အကျိုးခံစားခွင့်" },
  termsSecPointsBody: {
    en: "An Points are a thank-you for confirmed trips arranged through An Việt. Earning and redemption rules may change; we show balances and activity in your account.\n\nPoints are not cash, cannot be sold, and redemption for discounts requires enough balance and host approval where a stay is involved. We may adjust or reverse points for cancelled trips, errors, or misuse.",
    my: "An Points သည် An Việt မှတဆင့် အတည်ပြုခရီးများအတွက် ကျေးဇူးတင်အဖြစ် ပေးသည်။ ရမှု/လဲမှု စည်းမျဉ်းများ ပြောင်းနိုင်ပြီး လက်ကျန်နှင့် လှုပ်ရှားမှုကို အကောင့်တွင် ပြပါမယ်။\n\nPoints သည် ငွေသား မဟုတ်ဘဲ ရောင်းချ၍ မရပါ; လျှော့ဈေးအတွက် လဲရန် လက်ကျန်လုံလောက်ရပြီး တည်းခိုရာဆိုင်ရာတွင် အိမ်ရှင် အတည်ပြုချက် လိုသည်။ ခရီးပယ်၊ မှားယွင်းမှု သို့မဟုတ် အလွဲသုံးစားမှုတွင် ပွိုင့်များ ပြင်ဆင်နိုင် သို့မဟုတ် ပယ်ဖျက်နိုင်သည်။",
  },
  termsSecConductTitle: { en: "Respectful use", my: "လေးစားမှု ရှိစွာ သုံးစွဲခြင်း" },
  termsSecConductBody: {
    en: "Use the site honestly: no fake inquiries, scraping that harms the service, or attempts to break security. Be courteous with our team and with hosts when we connect you.\n\nPhotos and copy on An Việt belong to us or our partners. Please do not reuse them for commercial offers without permission.",
    my: "ဆိုက်ကို မှန်ကန်စွာ သုံးပါ — အတုမေးမြန်းမှု၊ ဝန်ဆောင်မှုထိခိုက်မည့် scraping၊ လုံခြုံရေး ဖောက်ပြန်မှု မလုပ်ပါ။ အဖွဲ့နှင့် အိမ်ရှင်များကို ချိတ်ဆက်ပေးသောအခါ လေးစားမှုရှိပါ။\n\nAn Việt ပေါ်ရှိ ဓာတ်ပုံများနှင့် စာသားများသည် ကျွန်ုပ်တို့ သို့မဟုတ် ပါတနာ၏ ပိုင်ဆိုင်မှုဖြစ်သည်။ ခွင့်ပြုချက်မရှိဘဲ စီးပွားရေး ပြန်အသုံးချခြင်း မလုပ်ပါ။",
  },
  termsSecChangesTitle: { en: "Updates and contact", my: "ပြောင်းလဲမှုနှင့် ဆက်သွယ်ရန်" },
  termsSecChangesBody: {
    en: "We may update these guest terms as the product evolves. The current version always lives on this page.\n\nQuestions about inquiries, accounts, or points: tintwaiyanmin.sg@gmail.com or the contact details in the site footer. We are happy to clarify in plain language.",
    my: "ထုတ်ကုန် တိုးတက်လာသည့်အတိုင်း ဧည့်သည် စည်းကမ်းများကို ပြင်ဆင်နိုင်သည်။ လက်ရှိဗားရှင်းကို ဤစာမျက်နှာတွင် ထားပါမယ်။\n\nမေးမြန်းမှု၊ အကောင့် သို့မဟုတ် points အကြောင်း မေးခွန်းများ — tintwaiyanmin.sg@gmail.com သို့မဟုတ် ဆိုက်အောက်ခြေ ဆက်သွယ်ရန် အချက်အလက်များ။ ရိုးရှင်းသော ဘာသာဖြင့်ရှင်းပြပေးပါမယ်။",
  },
  privacyTitle: { en: "Privacy policy", my: "ကိုယ်ရေးအချက်အလက် မူဝါဒ" },
  privacySupport: {
    en: "How we handle information when you browse, inquire, or sign in — kept straightforward, like a misty morning on the bay.",
    my: "ကြည့်ရှု၊ မေးမြန်း သို့မဟုတ် ဝင်သုံးသောအခါ အချက်အလက် ကိုင်တွယ်ပုံ — ကမ်းခြေမနက်ခင်းလို ရိုးရှင်းစွာ။",
  },
  privacySecOverviewTitle: { en: "Overview", my: "အနှစ်ချုပ်" },
  privacySecOverviewBody: {
    en: "An Việt (“we”) runs anviet.travel for guests planning Vietnam travel, mainly tours and Da Nang stays. This policy describes what we collect, why, and your choices.\n\nWe do not sell your personal information. We collect only what we need to answer inquiries, run accounts and An Points, and improve the site.",
    my: "An Việt (“ကျွန်ုပ်တို့”) သည် ဗီယက်နမ်ခရီးစဉ် အဓိက ခရီးစဉ်နှင့် ဒါနန်းတည်းခိုရာများအတွက် anviet.travel ကို လုပ်ဆောင်သည်။ ဤမူဝါဒသည် မည်သို့ စုဆောင်း၊ အဘယ်ကြောင့် နှင့် သင့်ရွေးချယ်မှုများကို ဖော်ပြသည်။\n\nကိုယ်ရေးအချက်အလက်ကို ရောင်းချခြင်း မရှိပါ။ မေးမြန်းမှုကို ဖြေကြား၊ အကောင့်/An Points လုပ်ဆောင်ခြင်းနှင့် ဆိုက် တိုးတက်ရေးအတွက် လိုအပ်သလောက်သာ စုဆောင်းပါသည်။",
  },
  privacySecCollectTitle: { en: "Information we collect", my: "စုဆောင်းသော အချက်အလက်" },
  privacySecCollectBody: {
    en: "Inquiry forms: name, email, optional phone, travel dates, guest count, tour or stay interest, and notes you write.\n\nAccount: name, email, optional phone, password (stored hashed — we never see the plain text), saved listings, inquiry history, and An Points balance and ledger.\n\nTechnical: basic logs (browser type, pages viewed, general region) to keep the site reliable and secure.",
    my: "မေးမြန်းဖောင် — အမည်၊ အီးမေးလ်၊ မဖြည့်လည်းရ ဖုန်း၊ ခရီးရက်၊ ဧည့်သည်အရေအတွက်၊ စိတ်ဝင်စားသော ခရီး/တည်းခိုရာနှင့် သင် ရေးသားသော မှတ်ချက်များ။\n\nအကောင့် — အမည်၊ အီးမေးလ်၊ မဖြည့်လည်းရ ဖုန်း၊ စကားဝှက် (hash သိမ်းသည် — စာသားအဖြစ် မမြင်ပါ)၊ သိမ်းထားသည်များ၊ မေးမြန်းမှတ်တမ်း၊ An Points လက်ကျန်နှင့် လှုပ်ရှားမှု။\n\nနည်းပညာ — ဆိုက် ယုံကြည်စိတ်ချရေးနှင့် လုံခြုံရေးအတွက် အခြေခံ လော့ဂ်များ (ဘရောင်ဇာ၊ ကြည့်ရှုသည့်စာမျက်နှာ၊ အထွေထွေ ဒေသ)။",
  },
  privacySecUseTitle: { en: "How we use it", my: "အသုံးပြုပုံ" },
  privacySecUseBody: {
    en: "To respond to your inquiries and coordinate with hosts or operators when needed.\n\nTo operate your account: authentication, saved items sync, points accrual and redemption requests.\n\nTo improve content and fix issues — for example, understanding which pages are helpful or where errors occur.\n\nWe do not use your data for unrelated third-party advertising on this site.",
    my: "မေးမြန်းမှုများကို ဖြေကြားရန်နှင့် လိုအပ်ပါက အိမ်ရှင်/သယ်ယူပို့ဆောင်သူနှင့် ညှိရန်။\n\nအကောင့် လုပ်ဆောင်ရန် — လက်မှတ်ဝင်ခြင်း၊ သိမ်းထားသည်များ sync၊ points ရရှိမှုနှင့် လဲလှယ်တောင်းဆိုမှု။\n\nအကြောင်းအရာမွမ်းမံရန်နှင့် ပြဿနာပြင်ရန် — ဘယ်စာမျက်နှာ အသုံးဝင်သလဲ သို့မဟုတ် ဘယ်မှာ မှားယွင်းသလဲ သိရန်။\n\nဤဆိုက်တွင် မဆိုင်သော တတိယပါတီ ကြော်ငြာများအတွက် ဒေတာ မသုံးပါ။",
  },
  privacySecCookiesTitle: { en: "Cookies and session", my: "Cookies နှင့် session" },
  privacySecCookiesBody: {
    en: "Language: we store your EN / မြန်မာ choice in a cookie (anviet-locale) so pages load in your preferred language.\n\nSign-in: when you create an account, a session cookie or similar token keeps you logged in until you sign out or it expires.\n\nWe do not use cookies for cross-site ad tracking on anviet.travel. You can clear cookies in your browser; you may need to set language again or sign in again afterward.",
    my: "ဘာသာစကား — EN / မြန်မာ ရွေးချယ်မှုကို cookie (anviet-locale) တွင် သိမ်းပြီး ကြိုက်နှစ်သက်သော ဘာသာဖြင့် စာမျက်နှာ ဖွင့်ပေးသည်။\n\nဝင်ရန် — အကောင့်ဖွင့်လျှင် session cookie သို့မဟုတ် token ဖြင့် ထွက်မချင်း ဝင်ထားသည်။\n\nanviet.travel တွင် တခြားဆိုက်များသို့ ကြော်ငြာ ခြေရာခံခြင်း မသုံးပါ။ ဘရောင်ဇာတွင် cookie ရှင်းနိုင်သည်; နောက်ပိုင်း ဘာသာ ပြန်ရွေးရန် သို့မဟုတ် ပြန်ဝင်ရန် လိုနိုင်သည်။",
  },
  privacySecShareTitle: { en: "Sharing and retention", my: "မျှဝေခြင်းနှင့် သိမ်းဆည်းခြင်း" },
  privacySecShareBody: {
    en: "We share inquiry details with hosts, guides, or partners only when needed to answer your request or arrange a trip you asked for.\n\nWe use trusted infrastructure providers (hosting, email) who process data on our instructions and under appropriate safeguards.\n\nWe keep inquiry and account records as long as needed for trips, points, legal obligations, and reasonable business records, then delete or anonymize when no longer required.",
    my: "မေးမြန်းချက် အသေးစိတ်ကို အိမ်ရှင်၊ လမ်းညွှန် သို့မဟုတ် ပါတနာထံ သင့်တောင်းဆိုချက်ကို ဖြေရန် သို့မဟုတ် တောင်းဆိုခရီးစီစဉ်ရန် လိုမှသာ မျှဝေသည်။\n\nယုံကြည်ရသော hosting၊ အီးမေးလ် စသည့် ပေးသွင်းသူများကို ညွှန်ကြားချက်အရ သင့်လျော်စွာ ကိုင်တွယ်ခိုင်းသည်။\n\nခရီး၊ points၊ ဥပဒေတာဝန်နှင့် ရုံးလုပ်ငန်းမှတ်တမ်းအတွက် လိုသလောက် သိမ်းပြီး မလိုတော့လျှင် ဖျက်သည် သို့မဟုတ် အမည်မသိ ဖြစ်အောင် လုပ်သည်။",
  },
  privacySecChoicesTitle: { en: "Your choices", my: "သင့်ရွေးချယ်မှု" },
  privacySecChoicesBody: {
    en: "You can browse without an account. Inquiries require contact details so we can reply.\n\nUpdate profile fields in your account when signed in. Sign out on shared devices.\n\nAsk us to correct or delete information where applicable — we will respond within a reasonable time. Some records we must keep for confirmed bookings or points disputes.",
    my: "အကောင့်မဖွင့်ဘဲ ကြည့်ရှုနိုင်သည်။ ဖြေကြားရန် ဆက်သွယ်ရန် အချက်အလက် လိုသည်။\n\nဝင်ထားစဉ် အကောင့်တွင် ပြင်ဆင်နိုင်သည်။ မျှဝေစက်ပစ္စည်းတွင် ထွက်ပါ။\n\nသက်ဆိုင်ပါက အချက်အလက် ပြင်ဆင်/ဖျက်ရန် တောင်းဆိုနိုင်သည် — သင့်လျော်သော အချိန်အတွင်း ပြန်ကြားပါမယ်။ အတည်ပြုမှာယူမှု သို့မဟုတ် points အငြင်းပွားမှုအတွက် တချို့မှတ်တမ်း ထားရနိုင်သည်။",
  },
  privacySecContactTitle: { en: "Contact", my: "ဆက်သွယ်ရန်" },
  privacySecContactBody: {
    en: "Privacy questions or requests: tintwaiyanmin.sg@gmail.com. Include the email you used on An Việt so we can find your records.\n\nOffice hours and other channels are listed in the site footer. We treat privacy questions with the same care as travel inquiries.",
    my: "ကိုယ်ရေးအချက်အလက် မေးခွန်း သို့မဟုတ် တောင်းဆိုချက် — tintwaiyanmin.sg@gmail.com။ မှတ်တမ်းရှာရန် An Việt တွင် သုံးသော အီးမေးလ် ထည့်ပေးပါ။\n\nရုံးချိန်နှင့် အခြားလမ်းကြောင်းများကို ဆိုက် အောက်ခြေတွင် တွေ့နိုင်သည်။ ခရီးမေးမြန်းမှုကဲ့သို့ ကိုယ်ရေးမေးခွန်းများကိုလည်း ဂရုစိုက်ကြည့်ပါမယ်။",
  },
  authTermsIntro: {
    en: "I agree to be contacted about my inquiries and accept An Việt’s ",
    my: "မေးမြန်းမှုများအတွက် ဆက်သွယ်ခွင့်နှင့် An Việt ၏ ",
  },
  authTermsJoin: { en: " and ", my: " နှင့် " },
  authTermsEnd: { en: ".", my: " ကို သဘောတူပါသည်။" },
  howItWorks: { en: "How it works", my: "အလုပ်လုပ်ပုံ" },
  step1Title: {
    en: "Pick a tour or Da Nang stay",
    my: "ခရီးစဉ် သို့မဟုတ် ဒါနန်းတည်းခိုရာ ရွေးပါ",
  },
  step1Body: {
    en: "Choose a guided route across Vietnam, or a home that fits your Da Nang days.",
    my: "ဗီယက်နမ်လမ်းညွှန်ခရီးတစ်ခု၊ သို့မဟုတ် ဒါနန်းနေ့များနဲ့ ကိုက်ညီတဲ့ နေအိမ်တစ်လုံး ရွေးပါ။",
  },
  step2Title: { en: "Send an inquiry", my: "မေးမြန်းချက် ပို့ပါ" },
  step2Body: {
    en: "Share dates and guest count. We confirm what is free.",
    my: "ရက်နဲ့ ဧည့်သည်အရေအတွက် ပေးပါ။ ရရှိနိုင်မှုကို အတည်ပြုပေးပါမယ်။",
  },
  step3Title: { en: "Travel on a clear plan", my: "အစီအစဉ်ရှင်းရှင်းနဲ့ သွားပါ" },
  step3Body: {
    en: "Follow one timeline — transfers, meals, and free hours included.",
    my: "အချိန်ဇယား တစ်ခုတည်းကို လိုက်ပါ — ယာဉ်၊ အစားစာနဲ့ အားလပ်ချိန်များ ပါဝင်ပါတယ်။",
  },

  cityDaNang: { en: "Da Nang", my: "ဒါနန်း" },
  planDay: { en: "Day", my: "နေ့" },

  datesUnavailable: {
    en: "Those dates are already booked for this stay. Please pick other dates.",
    my: "ဤရက်များတွင် ဤတည်းခိုရာ ယူထားပြီးပါပြီ။ အခြားရက် ရွေးပါ။",
  },
  bookingPackageDatesConflict: {
    en: "Those dates conflict with a stay in this package. Please pick other dates.",
    my: "ဤရက်များသည် ဤပက်ကေ့ချ်အတွင်း တည်းခိုမှုနှင့် ထပ်တယ်။ အခြားရက် ရွေးပါ။",
  },
  bookingTourSeatsConflict: {
    en: "Not enough seats left on this tour departure. Pick another date or message us.",
    my: "ဤခရီးသွားရက်တွင် နေရာလောက်မရှိတော့ပါ။ အခြားရက် ရွေးပါ သို့မဟုတ် ကျွန်ုပ်တို့ကို စာပို့ပါ။",
  },
  tooManyRequests: {
    en: "Too many attempts. Please wait a few minutes and try again.",
    my: "အကြိမ်များလွန်းပါတယ်။ မိနစ်အနည်းငယ် စောင့်ပြီး ပြန်ကြိုးစားပါ။",
  },

  availabilityTitle: { en: "Availability", my: "ရရှိနိုင်သည့်ရက်များ" },
  availabilityHint: {
    en: "Tap your check-in day, then your check-out day.",
    my: "ဝင်ရက်ကို အရင်နှိပ်ပြီး ထွက်ရက်ကို နှိပ်ပါ။",
  },
  availabilityPickOut: {
    en: "Now tap your check-out day.",
    my: "ယခု ထွက်ရက်ကို နှိပ်ပါ။",
  },
  availabilityBooked: { en: "Booked", my: "ယူထားပြီး" },
  availabilityFree: { en: "Available", my: "ရနိုင်" },
  availabilitySelected: { en: "Your dates", my: "သင့်ရက်များ" },
  clearDates: { en: "Clear dates", my: "ရက်ဖျက်ရန်" },
  prevMonth: { en: "Previous month", my: "ယခင်လ" },
  nextMonth: { en: "Next month", my: "နောက်လ" },

  reviewsTitle: { en: "Guest reviews", my: "ဧည့်သည် သုံးသပ်ချက်" },
  reviewsShowing: { en: "Showing", my: "ပြသထားသည်" },
  reviewsOf: { en: "of", my: "/" },
  reviewsLabel: { en: "reviews", my: "သုံးသပ်ချက်" },
  reviewsComingSoon: {
    en: "Reviews are coming soon — we only show moderated guest feedback.",
    my: "သုံးသပ်ချက်များ မကြာမီ — စစ်ထုတ်ထားသော ဧည့်သည် တုံ့ပြန်ချက်သာ ပြမည်။",
  },
  reviewsVerifiedNote: {
    en: "Verified stay feedback.",
    my: "အတည်ပြုထား ဧည့်သည် တုံ့ပြန်ချက်။",
  },
  priceBreakdownTitle: { en: "Price estimate", my: "ကုန်ကျ ခန့်မှန်း" },
  priceBreakdownHint: {
    en: "Indicative inquiry estimate — not online checkout.",
    my: "မေးမြန်းချက် ခန့်မှန်းကုန်ကျ — အွန်လိုင်း ငွေချေမှု မဟုတ်။",
  },
  priceCleaningFee: { en: "Cleaning fee", my: "သန့်ရှင်းရေး ခ" },
  priceServiceFee: { en: "Service fee", my: "ဝန်ဆောင်ခ" },
  priceTax: { en: "Tax (est.)", my: "အခွန် (ခန့်)" },
  priceTotalInquiry: { en: "Est. inquiry total", my: "မေးမြန်း ခန့်မှန်း စုစုပေါင်း" },
  cancellationTitle: { en: "Cancellation (inquiry stage)", my: "ပယ်ဖျက်ခြင်း (မေးမြန်းအဆင့်)" },
  cancellationFlexible: {
    en: "Before the host confirms, you can change dates or cancel by email or WhatsApp at no charge. After confirmation, the host’s policy and our terms apply.",
    my: "အိမ်ရှင် မအတည်ပြုမီ အီးမေးလ်/WhatsApp ဖြင့် ရက်ပြောင်း သို့မဟုတ် အခမဲ့ ပယ်ဖျက်နိုင်သည်။ အတည်ပြုပြီးပါက အိမ်ရှင် မူဝါဒနှင့် ကျွန်ုပ်တို့ စည်းကမ်းများ သက်ရောက်သည်။",
  },
  currencyLabel: { en: "Display currency", my: "ပြသမည့် ငွေကြေး" },
  currencyUsd: { en: "USD", my: "USD" },
  currencyVnd: { en: "VND", my: "VND" },
  currencyMmk: { en: "MMK", my: "MMK" },
  fxDisclaimer: {
    en: "VND and MMK use indicative rates — not live FX quotes.",
    my: "VND နှင့် MMK သည် ခန့်မှန်းလဲနှုန်း သာ — တိုက်ရိုက် FX မဟုတ်။",
  },
  myanmarPayTitle: {
    en: "Paying from Myanmar",
    my: "မြန်မာမှ ငွေပေးချေခြင်း",
  },
  myanmarPayHint: {
    en: "After we request a deposit, you can pay by card (when Stripe is on) or bank/VietQR on your quote. Prefer KBZPay / Wave / AYA? Message us on WhatsApp or Telegram with your confirmation number — we’ll send transfer steps.",
    my: "အပ်ငွေ တောင်းပြီးနောက် quote ပေါ်က ကတ် (Stripe ဖွင့်ထားရင်) သို့မဟုတ် ဘဏ်/VietQR ဖြင့် ပေးနိုင်သည်။ KBZPay / Wave / AYA ကို နှစ်သက်ရင် confirmation နံပါတ်နှင့် WhatsApp သို့မဟုတ် Telegram မှ ဆက်သွယ်ပါ — လွှဲနည်း ပို့ပေးမည်။",
  },
  bookingSummaryTitle: { en: "Trip summary", my: "ခရီးအကျဉ်း" },

  save: { en: "Save", my: "သိမ်းရန်" },
  saved: { en: "Saved", my: "သိမ်းထားပြီး" },
  navSaved: { en: "Saved", my: "သိမ်းထား" },
  navAccount: { en: "Account", my: "အကောင့်" },
  navSignIn: { en: "Sign in", my: "ဝင်ရန်" },
  accountTitle: { en: "Your account", my: "သင့်အကောင့်" },
  accountSupport: {
    en: "Trip history, An Points, and discounts for your next stay.",
    my: "ခရီးမှတ်တမ်း၊ An Points နှင့် နောက်ခရီးအတွက် လျှော့ဈေးများ။",
  },
  accountPoints: { en: "An Points", my: "An Points" },
  accountTrips: { en: "Trip history", my: "ခရီးမှတ်တမ်း" },
  accountLedger: { en: "Points activity", my: "ပွိုင့် လှုပ်ရှားမှု" },
  accountRedeem: { en: "Redeem for discount", my: "လျှော့ဈေးအတွက် လဲရန်" },
  accountRedeemHint: {
    en: "50+ points. About 10 points ≈ $1 off (host approves).",
    my: "အနည်းဆုံး ၅၀ ပွိုင့်။ ၁၀ ပွိုင့် ≈ $1 လျှော့ (အိမ်ရှင် အတည်ပြု)။",
  },
  accountRedeemCta: { en: "Request redeem", my: "လဲရန် တောင်းဆို" },
  accountSignOut: { en: "Sign out", my: "ထွက်ရန်" },
  accountEmptyTrips: {
    en: "No inquiries yet. Book a stay or tour to start earning points.",
    my: "မေးမြန်းမှု မရှိသေးပါ။ Points ရရန် တည်းခို/ခရီး မေးမြန်းပါ။",
  },
  accountTripHub: { en: "My trips", my: "ကျွန်ုပ်၏ ခရီးများ" },
  accountTripHubSupport: {
    en: "Each inquiry is a trip card — status, host notes, and your quote link when ready.",
    my: "မေးမြန်းချက်တိုင်း ခရီးကတ် — အခြေအနေ၊ အိမ်ရှင် မှတ်ချက် နှင့် စာရင်းလင့်ခ်။",
  },
  accountMyTripLabel: { en: "My trip", my: "ကျွန်ုပ်၏ ခရီး" },
  accountTripStepNew: {
    en: "We received your inquiry — expect a reply within one business day.",
    my: "မေးမြန်းချက် လက်ခံပြီး — လုပ်ငန်းရက် တစ်ရက်အတွင်း ပြန်ကြားပါမယ်။",
  },
  accountTripStepReplied: {
    en: "We replied — open your quote for details, or message us on WhatsApp.",
    my: "ပြန်ကြားပြီး — အသေးစိတ် စာရင်းဖွင့်ပါ သို့မဟုတ် WhatsApp ဖြင့် ဆက်သွယ်ပါ။",
  },
  accountTripStepConfirmed: {
    en: "You're confirmed — review host notes below and keep your quote handy.",
    my: "အတည်ပြုပြီး — အိမ်ရှင် မှတ်ချက် ကြည့်ပြီး စာရင်းသိမ်းထားပါ။",
  },
  accountTripStepClosed: {
    en: "This trip is closed — your quote link stays available if we shared one.",
    my: "ဤခရီး ပိတ်ထား — စာရင်းလင့်ခ် ရှိလျှင် ဆက်အသုံးပြုနိုင်ပါသည်။",
  },
  accountOpenQuoteCta: { en: "Open trip quote", my: "ခရီးစာရင်း ဖွင့်ရန်" },
  accountContinueBookingCta: { en: "View inquiry", my: "မေးမြန်းချက် ကြည့်ရန်" },
  accountReviewInvite: {
    en: "Share feedback on your stay",
    my: "တည်းခိုမှု အကြံပြုချက် ပေးရန်",
  },
  accountReviewModerationHint: {
    en: "Reviews are moderated before they appear on the listing.",
    my: "စာရင်းတွင် မဖော်ပြမီ သုံးသပ်ချက် စစ်ဆေးပါသည်။",
  },
  accountReviewRating: { en: "Rating (1–5)", my: "အဆင့် (၁–၅)" },
  accountReviewCountry: { en: "Country", my: "နိုင်ငံ" },
  accountReviewCountryPlaceholder: { en: "e.g. Myanmar", my: "ဥပမာ မြန်မာ" },
  accountReviewText: { en: "Your review", my: "သင့်သုံးသပ်ချက်" },
  accountReviewPlaceholder: {
    en: "What stood out about your homestay?",
    my: "homestay တွင် ဘာကြိုက် အထူးသဖြင့်?",
  },
  accountReviewSubmit: { en: "Submit for moderation", my: "သုံးသပ်ရန် ပေးပို့" },
  accountReviewSubmitted: {
    en: "Thanks — your review is with our team for moderation.",
    my: "ကျေးဇူးတင်ပါသည် — သုံးသပ်ချက် စစ်ဆေးမှုရောက်ပါပြီ။",
  },
  accountReviewFailed: { en: "Could not submit review", my: "သုံးသပ်ချက် မပို့နိုင်ပါ" },
  accountReviewTextRequired: {
    en: "Please write a short review.",
    my: "သုံးသပ်ချက် အတိုအပါး ရေးပါ။",
  },
  tourCardNextDeparture: { en: "Next departure", my: "နောက်ထပ် ထွက်ခွာရက်" },
  tourCardDepartureFull: { en: "Waitlist via inquiry", my: "မေးမြန်းပြီး စာရင်း" },
  accountSavedPlans: { en: "Saved AI plans", my: "သိမ်းထား AI အစီအစဉ်" },
  accountEmptyPlans: {
    en: "No saved plans yet. Build one on the AI planner while signed in.",
    my: "သိမ်းထား အစီအစဉ် မရှိသေးပါ။ ဝင်ထားပြီး AI အစီအစဉ်ရေးကိရိယာမှ ဖန်တီးပါ။",
  },
  accountHostNotes: { en: "Host itinerary notes", my: "အိမ်ရှင် ခရီးမှတ်ချက်" },
  accountStatusNew: { en: "New", my: "အသစ်" },
  accountStatusReplied: { en: "Replied", my: "ပြန်ကြား" },
  accountStatusConfirmed: { en: "Confirmed", my: "အတည်ပြု" },
  accountStatusClosed: { en: "Closed", my: "ပိတ်ထား" },
  accountSharePlan: { en: "Copy share link", my: "မျှဝေလင့်ခ် ကူးရန်" },
  accountShareCopied: { en: "Link copied", my: "လင့်ခ် ကူးပြီး" },
  accountOpenPlan: { en: "Open plan", my: "အစီအစဉ် ဖွင့်" },
  accountVerifyEmail: { en: "Verify email", my: "အီးမေးလ် အတည်ပြု" },
  accountVerifySent: {
    en: "Verification email sent — check your inbox.",
    my: "အတည်ပြု အီးမေးလ် ပို့ပြီး — စာတိုက်သေဘူးကို ကြည့်ပါ။",
  },
  accountVerified: { en: "Email verified", my: "အီးမေးလ် အတည်ပြုပြီး" },
  accountVerifyPending: {
    en: "Email not verified yet.",
    my: "အီးမေးလ် အတည်မပြုရသေး။",
  },
  sharePlanTitle: { en: "Shared trip plan", my: "မျှဝေထား ခရီးစဉ်" },
  shareQuoteTitle: { en: "Your trip quote", my: "သင်၏ ခရီးစဉ် စာရင်း" },
  shareQuoteFor: { en: "Prepared for", my: "အတွက် ပြင်ဆင်" },
  shareQuoteGuestNote: { en: "Your note", my: "သင့်မှတ်ချက်" },
  shareQuoteItineraryTitle: {
    en: "Trip itinerary",
    my: "ခရီးစဉ် အစီအစဉ်",
  },
  shareQuoteCompanionLabel: {
    en: "Traveling with someone? Add their name (optional)",
    my: "အတူခရီးသွားသူ ရှိပါသလား — အမည် ထည့်နိုင်ပါသည် (မထည့်လည်းရ)",
  },
  shareQuoteCompanionPlaceholder: { en: "Companion's first name", my: "အတူခရီးသွားသူ အမည်" },
  shareQuoteGreetingWithCompanion: {
    en: "Prepared for {guest} & {companion}",
    my: "{guest} နှင့် {companion} အတွက်",
  },
  accountShareItineraryCta: {
    en: "Share with travel companions",
    my: "ခရီးသွားများ နှင့်မျှဝေရန်",
  },
  accountConfirmationLabel: { en: "Confirmation", my: "အတည်ပြုနံပါတ်" },
  accountDepositPaid: { en: "Deposit paid", my: "အပ်ငွေ ပေးပြီး" },
  accountDepositPending: { en: "Deposit due", my: "အပ်ငွေ လိုအပ်" },
  accountPayDepositCta: { en: "Pay deposit", my: "အပ်ငွေ ပေးရန်" },
  depositManualTitle: { en: "Pay by bank transfer (VietQR)", my: "ဘဏ်လွှဲဖြင့် ပေးရန်" },
  depositManualHint: {
    en: "Include your confirmation or guest name in the transfer note.",
    my: "လွှဲချက်မှတ်ချက်တွင် အတည်ပြုနံပါတ် သို့မဟုတ် အမည် ထည့်ပါ။",
  },
  depositCheckoutFailed: {
    en: "Could not start card checkout",
    my: "ကတ် ငွေပေးချေမှု မစတင်နိုင်ပါ",
  },
  accountShareFailed: {
    en: "Could not create link",
    my: "လင့်ခ် မဖန်တီးနိုင်ပါ",
  },
  accountVerifyFailed: {
    en: "Could not verify email",
    my: "အီးမေးလ် အတည်မပြုနိုင်ပါ",
  },
  accountEmailFailed: {
    en: "Could not send email",
    my: "အီးမေးလ် မပို့နိုင်ပါ",
  },
  accountRedeemFailed: {
    en: "Could not redeem",
    my: "လဲယူမှု မအောင်မြင်ပါ",
  },
  accountNoteLabel: { en: "Note", my: "မှတ်ချက်" },
  accountRedeemLedgerPrefix: { en: "Redeem", my: "လဲယူမှု" },
  accountRedeemLedgerPts: { en: "pts", my: "ပွိုင့်" },
  planShareSignIn: {
    en: "Sign in to save and share plans.",
    my: "အစီအစဉ်များ သိမ်းရန် နှင့် မျှဝေရန် ဝင်ပါ။",
  },
  telegramCta: { en: "Telegram", my: "Telegram" },
  footerWhatsAppLabel: { en: "WhatsApp", my: "WhatsApp" },
  authTitle: { en: "Welcome back", my: "ပြန်လည်ကြိုဆိုပါတယ်" },
  authRegisterTitle: { en: "Create account", my: "အကောင့်ဖွင့်ရန်" },
  authSupport: {
    en: "Sign in to sync saved stays and earn An Points on confirmed trips.",
    my: "သိမ်းထားသည်များ ချိတ်ဆက်ရန်နှင့် အတည်ပြုခရီးများအတွက် An Points ရရန် ဝင်ပါ။",
  },
  authRegisterSupport: {
    en: "Tell us a little about you — we’ll keep stays, points, and bookings in one place.",
    my: "သင့်အကြောင်း အနည်းငယ် ဖြည့်ပါ — တည်းခို၊ points နှင့် booking များကို တစ်နေရာတည်းမှာ ထားပါမယ်။",
  },
  authName: { en: "Full name", my: "အမည်အပြည့်" },
  authEmail: { en: "Email", my: "အီးမေးလ်" },
  authPhone: { en: "Phone (optional)", my: "ဖုန်း (မဖြည့်လည်းရ)" },
  authPhoneHint: {
    en: "WhatsApp / mobile so hosts can reach you faster.",
    my: "အိမ်ရှင်များ ပိုမြန်မြန် ဆက်သွယ်နိုင်ရန် WhatsApp / မိုဘိုင်း။",
  },
  authPassword: { en: "Password", my: "စကားဝှက်" },
  authPasswordHint: {
    en: "At least 8 characters.",
    my: "အနည်းဆုံး စာလုံး ၈ လုံး။",
  },
  authTrustLine: {
    en: "Passwords are hashed on our servers. We never email your password.",
    my: "စကားဝှက်များကို ဆာဗာတွင် hash သိမ်းသည်။ စကားဝှက်ကို အီးမေးလ် မပို့ပါ။",
  },
  accountQuoteLinkSafety: {
    en: "Only open quote or deposit links from An Việt or your email.",
    my: "quote / deposit လင့်များကို An Việt သို့မဟုတ် သင့်အီးမေးလ်မှသာ ဖွင့်ပါ။",
  },
  authConfirmPassword: { en: "Confirm password", my: "စကားဝှက် ထပ်ရိုက်ရန်" },
  authPasswordMismatch: {
    en: "Passwords do not match.",
    my: "စကားဝှက်များ မတူပါ။",
  },
  authTermsRequired: {
    en: "Please accept the terms to create an account.",
    my: "အကောင့်ဖွင့်ရန် စည်းကမ်းများကို လက်ခံပေးပါ။",
  },
  authErrNameRequired: {
    en: "Please enter your full name.",
    my: "အမည်အပြည့် ဖြည့်ပေးပါ။",
  },
  authErrEmailRequired: {
    en: "Please enter your email.",
    my: "အီးမေးလ် ဖြည့်ပေးပါ။",
  },
  authErrEmailInvalid: {
    en: "Enter a valid email address.",
    my: "မှန်ကန်သော အီးမေးလ် လိပ်စာ ထည့်ပေးပါ။",
  },
  authErrPhoneInvalid: {
    en: "Enter a valid phone number (at least 8 digits).",
    my: "မှန်ကန်သော ဖုန်းနံပါတ် ထည့်ပေးပါ (အနည်းဆုံး ဂဏန်း ၈ လုံး)။",
  },
  authErrPasswordRequired: {
    en: "Please enter your password.",
    my: "စကားဝှက် ဖြည့်ပေးပါ။",
  },
  authErrPasswordShort: {
    en: "Password must be at least 8 characters.",
    my: "စကားဝှက်သည် အနည်းဆုံး စာလုံး ၈ လုံး ရှိရပါမယ်။",
  },
  authErrConfirmRequired: {
    en: "Please confirm your password.",
    my: "စကားဝှက်ကို ထပ်မံ အတည်ပြုပေးပါ။",
  },
  authErrInvalidCredentials: {
    en: "Incorrect email or password.",
    my: "အီးမေးလ် သို့မဟုတ် စကားဝှက် မှားနေပါတယ်။",
  },
  authErrEmailTaken: {
    en: "That email is already registered. Try signing in.",
    my: "ဒီအီးမေးလ်နဲ့ အကောင့်ရှိပြီးသားပါ။ ဝင်ရန် စမ်းကြည့်ပါ။",
  },
  authErrGeneric: {
    en: "Something went wrong. Please try again.",
    my: "တစ်ခုခု မှားသွားပါတယ်။ ပြန်စမ်းကြည့်ပါ။",
  },
  authShowPassword: { en: "Show password", my: "စကားဝှက် ပြရန်" },
  authHidePassword: { en: "Hide password", my: "စကားဝှက် ဖျောက်ရန်" },
  authClose: { en: "Close", my: "ပိတ်ရန်" },
  authTabsLabel: { en: "Account options", my: "အကောင့် ရွေးချယ်မှု" },
  authSignIn: { en: "Sign in", my: "ဝင်ရန်" },
  authRegister: { en: "Create account", my: "အကောင့်ဖွင့်ရန်" },
  authHaveAccount: { en: "Already have an account?", my: "အကောင့်ရှိပြီးသားလား?" },
  authNeedAccount: { en: "New here?", my: "အသစ်လား?" },
  authSwitchRegister: { en: "Create one", my: "ဖွင့်ရန်" },
  authSwitchSignIn: { en: "Sign in", my: "ဝင်ရန်" },
  bookingUsePoints: { en: "Apply approved discount", my: "အတည်ပြုထားသော လျှော့ဈေး သုံးရန်" },
  bookingNoRedeem: { en: "No approved redemption", my: "အတည်ပြုထားသော လဲမှု မရှိ" },
  savedTitle: { en: "Saved", my: "သိမ်းထားသည်များ" },
  savedSupport: {
    en: "Stays and tours you tapped ♡ on — synced when signed in.",
    my: "♡ နှိပ်ထားသော တည်းခိုရာနှင့် ခရီးစဉ်များ — ဝင်ထားလျှင် sync လုပ်သည်။",
  },
  savedEmpty: {
    en: "Nothing saved yet. Tap ♡ on a stay or tour to keep it here.",
    my: "မသိမ်းရသေးပါ။ တည်းခိုရာ သို့မဟုတ် ခရီးစဉ်ပေါ်ရှိ ♡ ကို နှိပ်ပါ။",
  },
  savedStays: { en: "Stays", my: "တည်းခိုရာများ" },
  savedTours: { en: "Tours", my: "ခရီးစဉ်များ" },

  viewList: { en: "List", my: "စာရင်း" },
  viewMap: { en: "Map", my: "မြေပုံ" },
  showMap: { en: "Show map", my: "မြေပုံပြရန်" },
  showList: { en: "Show list", my: "စာရင်းပြရန်" },
  mapLoading: { en: "Loading map…", my: "မြေပုံ ဖွင့်နေသည်…" },
  mapUnavailable: {
    en: "Interactive map is resting — pins listed below.",
    my: "အင်တိုက်ရိုက် မြေပုံ မရနိုင်သော်လည်း အောက်တွင် နေရာများ ပါပြီ။",
  },
  mapUnavailableConfig: {
    en: "Map tiles not configured — browse stays by area below.",
    my: "မြေပုံအတွက် ဆက်တင် မပြည့်စုံသေးပါ — အောက်တွင် ဒေသအလိုက် ကြည့်ပါ။",
  },
  loadStatusWaking: {
    en: "Waking API… loading catalog",
    my: "API နိုးနေသည်… စာရင်း ဖွင့်နေပါသည်",
  },

  tourRegion: { en: "Region", my: "ဒေသ" },
  tourAllRegions: { en: "All regions", my: "ဒေသအားလုံး" },
  tourLength: { en: "Length", my: "ကြာချိန်" },
  tourAnyLength: { en: "Any length", my: "ကြာချိန်မရွေး" },
  tourShort: { en: "Up to 3 days", my: "၃ ရက်အထိ" },
  tourMedium: { en: "4–5 days", my: "၄–၅ ရက်" },
  tourLong: { en: "6+ days", my: "၆ ရက်နှင့်အထက်" },
  tourSort: { en: "Sort", my: "စီရန်" },
  tourSortPopular: { en: "Recommended", my: "အကြံပြု" },
  tourSortPriceLow: { en: "Price: low to high", my: "ဈေး: နည်း→များ" },
  tourSortPriceHigh: { en: "Price: high to low", my: "ဈေး: များ→နည်း" },
  tourSortShortest: { en: "Shortest first", my: "ရက်တို အရင်" },
  toursFound: { en: "tours", my: "ခရီးစဉ်" },
  resetFilters: { en: "Reset filters", my: "စစ်ထုတ်မှု ပြန်ချရန်" },
} as const;

const uiWithVi = withVi(uiBase);
export const ui = uiWithVi;
export type UiKey = keyof typeof ui;

export function propertyTypeLabel(
  type: string,
  locale: Locale,
): string {
  const key =
    type === "house"
      ? ui.propertyHouse
      : type === "room"
        ? ui.propertyRoom
        : ui.propertyApartment;
  return t(key, locale);
}
