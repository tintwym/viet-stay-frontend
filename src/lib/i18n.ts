import { uiExtra } from "@/lib/i18n-extra";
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
  ...uiExtra,
  brand: { en: "An Việt", my: "အန်ဗီယက်" },
  brandMark: "An Việt",
  navHome: { en: "Home", my: "ပင်မစာမျက်နှာ" },
  backToHome: { en: "Back to Home", my: "ပင်မစာမျက်နှာသို့" },
  navTours: { en: "Tours", my: "ခရီးစဉ်" },
  navHomestays: { en: "Stays", my: "နေစရာ" },
  stayTypeAll: { en: "All Stays", my: "အားလုံး" },
  stayTypeHomestay: { en: "Homestays", my: "အိမ်တည်း" },
  stayTypeHotel: { en: "Hotels", my: "ဟိုတယ်" },
  stayTypeBadgeHomestay: { en: "Homestay", my: "အိမ်တည်း" },
  stayTypeBadgeHotel: { en: "Hotel", my: "ဟိုတယ်" },
  tourFormatDay: { en: "Day Tours", my: "တစ်နေ့ခရီး" },
  tourFormatMulti: { en: "Multi-Day", my: "ရက်ရှည်ခရီး" },
  alertsTitle: { en: "Travel Alerts", my: "ခရီးသတိပေးချက်" },
  alertsEmpty: {
    en: "No Vietnam holiday notices in this window.",
    my: "အခုကာလအတွက် ရုံးပိတ်ရက် သတိပေးချက် မရှိပါ။",
  },
  alertsMarkRead: { en: "Mark All Read", my: "အားလုံး ဖတ်ပြီးဟု မှတ်မယ်" },
  alertsDismiss: { en: "Dismiss", my: "ပိတ်မယ်" },
  alertKindHoliday: { en: "Public Holiday", my: "ရုံးပိတ်ရက်" },
  alertKindTravel: { en: "Travel Tip", my: "ခရီးအကြံ" },
  alertKindOps: { en: "Notice", my: "အသိပေး" },
  alertsAria: { en: "Travel Alerts", my: "ခရီးသတိပေး" },
  navPackages: { en: "Packages", my: "ပေါင်းစပ်ခရီး" },
  navBooking: { en: "Send Inquiry", my: "မေးမြန်းစာ" },
  navPlan: { en: "Plan with AI", my: "AI စီစဉ်" },
  language: { en: "Language", my: "ဘာသာ" },
  planTitle: { en: "Plan with AI", my: "AI နဲ့ ခရီးစီစဉ်" },
  planSupport: {
    en: "Tell us dates, budget, and interests — get a day-by-day Vietnam itinerary.",
    my: "သွားမယ့်ရက်၊ ဘတ်ဂျက်နဲ့ ကြိုက်တာတွေ ပြောပါ — နေ့ချင်းစီ အစီအစဉ် ရပါမယ်။",
  },
  planBudget: { en: "Total Budget (USD)", my: "စုစုပေါင်း ဘတ်ဂျက် (USD)" },
  planInterests: { en: "Interests", my: "ကြိုက်နှစ်သက်ရာ" },
  planNotes: { en: "Extra Notes", my: "အခြားမှတ်ချက်" },
  planNotesPlaceholder: {
    en: "Vegetarian meals, skip nightlife, traveling with kids…",
    my: "ဥပမာ — သက်သတ်လွတ်၊ ညဘက်မသွားချင်၊ ကလေးပါမယ်…",
  },
  planGenerate: { en: "Generate Itinerary", my: "အစီအစဉ်လုပ်မယ်" },
  planGenerating: { en: "Planning…", my: "စီစဉ်နေတယ်…" },
  planResult: { en: "Your Itinerary", my: "သင့်အစီအစဉ်" },
  planEstimate: { en: "Estimated From", my: "ခန့်မှန်းကုန်ကျ" },
  planSourceGemini: {
    en: "Drafted with Gemini",
    my: "Gemini နဲ့ ရေးထားတာ",
  },
  planSourceSample: {
    en: "Sample Itinerary (AI Briefly Unavailable)",
    my: "နမူနာအစီအစဉ် (AI ခဏမရသေး)",
  },
  planBookCta: {
    en: "Turn into Inquiry",
    my: "ဒီအစီအစဉ်နဲ့ မေးမြန်းမယ်",
  },
  planViewTour: { en: "View Tour", my: "ခရီးစဉ်ကြည့်မယ်" },
  planViewStay: { en: "View Stay", my: "နေစရာကြည့်မယ်" },
  planInterestNature: { en: "Nature", my: "သဘာဝ" },
  planInterestFood: { en: "Food", my: "အစားအသောက်" },
  planInterestHeritage: { en: "Heritage", my: "ယဉ်ကျေးမှု" },
  planInterestBeach: { en: "Beach", my: "ကမ်းခြေ" },
  planInterestFamily: { en: "Family", my: "မိသားစု" },
  planEmpty: {
    en: "Choose your dates and interests — your day-by-day plan will appear here.",
    my: "ရက်နဲ့ ကြိုက်တာ ရွေးလိုက်ပါ — အစီအစဉ် ဒီမှာ ပေါ်လာပါမယ်။",
  },
  planEmptyTitle: {
    en: "Your Itinerary Awaits",
    my: "အစီအစဉ် စောင့်နေတယ်",
  },
  planError: {
    en: "We couldn’t create a plan right now. Please try again in a moment.",
    my: "အခု အစီအစဉ် မလုပ်နိုင်သေးဘူး။ ခဏနေမှ ပြန်စမ်းပါ။",
  },
  planInterestsError: {
    en: "Choose at least one interest so we can build your itinerary.",
    my: "အနည်းဆုံး တစ်ခုတော့ ရွေးပေးပါ။",
  },
  heroCtaPlan: { en: "Plan with AI", my: "AI နဲ့ စီစဉ်မယ်" },
  heroCtaPackages: { en: "Packages", my: "ပေါင်းစပ်ခရီး" },
  heroHeadline: {
    // NBSP keeps “Da Nang” on one line
    en: "Vietnam Tours & Da\u00A0Nang Stays — Inquiry First.",
    my: "ဗီယက်နမ် ခရီးစဉ်နဲ့ ဒါနန်း နေစရာ — အရင် မေးမြန်းပါ။",
  },
  heroSupport: {
    en: "Pick a guided route or a coastal homestay, then send a free inquiry. We confirm dates by email — no checkout on this site.",
    my: "လမ်းညွှန် ခရီးစဉ် သို့မဟုတ် ကမ်းခြေနေအိမ် ရွေးပြီး အခမဲ့ မေးမြန်းပါ။ ရက်ကို အီးမေးလ်နဲ့ အတည်ပြုပေးမယ် — ဒီဆိုက်မှာ ငွေမချေရသေးပါ။",
  },
  heroMoreTools: {
    en: "Also:",
    my: "နောက်ထပ်:",
  },
  heroCtaTours: { en: "Browse Tours", my: "ခရီးစဉ်ကြည့်မယ်" },
  heroCtaHomestays: { en: "Find a Da\u00A0Nang Stay", my: "ဒါနန်းမှာ နေစရာရှာမယ်" },
  featuredLabel: { en: "Routes", my: "ခရီးလမ်း" },
  stayLabel: { en: "Da\u00A0Nang", my: "ဒါနန်း" },
  featuredTours: { en: "Featured Tours", my: "ရွေးချယ်ထားသော ခရီးစဉ်များ" },
  featuredToursSupport: {
    en: "Clear day schedules you can follow without guesswork.",
    my: "နေ့စဉ် အစီအစဉ်ကို ရှင်းရှင်း မြင်နိုင်ပါတယ်။",
  },
  featuredHomestays: { en: "Stays in Da\u00A0Nang", my: "ဒါနန်းက နေစရာများ" },
  featuredHomestaysSupport: {
    en: "Beach lofts, river flats, and quiet hillside houses — from My Khe to Son Tra.",
    my: "ကမ်းခြေအိမ်၊ မြစ်ကမ်းတိုက်ခန်း၊ တောင်ခြေအိမ်ငြိမ် — မီခေကနေ ဆွန်ထရာအထိ။",
  },
  viewAll: { en: "View All", my: "အားလုံးကြည့်မယ်" },
  bookingSignInHint: {
    en: "Sync saved stays and earn An Points when a trip is confirmed.",
    my: "သိမ်းထားသော နေစရာများ ချိတ်ပြီး အတည်ပြုခရီးတွင် An Points ရယူနိုင်ပါသည်။",
  },
  bookingSignInCta: {
    en: "Sign In",
    my: "အကောင့်ဝင်မယ်",
  },
  days: { en: "days", my: "ရက်" },
  dayOne: { en: "day", my: "ရက်" },
  nights: { en: "nights", my: "ည" },
  nightOne: { en: "night", my: "ည" },
  from: { en: "From", my: "စ၍" },
  perPerson: { en: "/ person", my: "/ တစ်ဦး" },
  perNight: { en: "/ night", my: "/ တစ်ည" },
  guests: { en: "guests", my: "ဦး" },
  itinerary: { en: "Itinerary", my: "နေ့စဉ်အစီအစဉ်" },
  itinerarySupport: {
    en: "One timeline for the whole trip — morning to evening.",
    my: "နံနက်ကနေ ညအထိ — တစ်ခုတည်းသော အချိန်ဇယား။",
  },
  inclusions: { en: "What’s Included", my: "ဘာတွေ ပါလဲ" },
  bookThisTour: { en: "Inquire About This Tour", my: "ဒီခရီးကို မေးမယ်" },
  tourDeparturesTitle: {
    en: "Upcoming Departures",
    my: "ထွက်မယ့်ရက်များ",
  },
  tourDeparturesSupport: {
    en: "Fixed dates with seats held for this tour — pick one to pre-fill your inquiry.",
    my: "နေရာထားပြီးသား ရက်တွေ — တစ်ခုရွေးပြီး မေးမြန်းနိုင်ပါတယ်။",
  },
  tourSeatsLeftLabel: { en: "seats left", my: "နေရာကျန်" },
  tourDepartureFull: { en: "Fully Booked", my: "ပြည့်သွားပြီ" },
  tourDepartureBookCta: { en: "Inquire for This Date", my: "ဒီရက်အတွက် မေးမယ်" },
  bookThisStay: { en: "Inquire About This Stay", my: "ဒီနေစရာကို မေးမယ်" },
  amenities: { en: "Amenities", my: "အဆင်ပြေမှုများ" },
  hostNotes: { en: "Host Notes", my: "အိမ်ရှင်ပြောစကား" },
  bedrooms: { en: "bedrooms", my: "အိပ်ခန်း" },
  bedroomOne: { en: "bedroom", my: "အိပ်ခန်း" },
  beds: { en: "beds", my: "အိပ်ရာ" },
  bedOne: { en: "bed", my: "အိပ်ရာ" },
  bathrooms: { en: "baths", my: "ရေချိုးခန်း" },
  bathroomOne: { en: "bath", my: "ရေချိုးခန်း" },
  reviews: { en: "reviews", my: "သုံးသပ်ချက်" },
  propertyApartment: { en: "apartment", my: "တိုက်ခန်း" },
  propertyHouse: { en: "house", my: "အိမ်" },
  propertyRoom: { en: "room", my: "အခန်း" },
  inquiryOnlyHint: {
    en: "Send an inquiry — we confirm availability. No payment on the site yet.",
    my: "စာပို့မေးလိုက်ပါ — နေရာရမရ ပြန်ပြောပေးမယ်။ ဒီဆိုက်မှာ ငွေမချေရသေးပါ။",
  },
  searchStay: { en: "Search Stays", my: "နေစရာရှာမယ်" },
  searchStayPlaceholder: {
    en: "Beach loft, river view, family villa…",
    my: "ကမ်းခြေအိမ်၊ မြစ်မြင်ကွင်း၊ မိသားစုအိမ်…",
  },
  searchCta: { en: "Search", my: "ရှာမယ်" },
  searching: { en: "Searching…", my: "ရှာနေတယ်…" },
  staysFound: { en: "Stays in Da Nang", my: "ဒါနန်း နေစရာ" },
  neighborhood: { en: "Neighborhood", my: "ရပ်ကွက်" },
  anyNeighborhood: { en: "Any Neighborhood", my: "ရပ်ကွက်မရွေး" },
  filterAll: { en: "All", my: "အားလုံး" },
  filterBeach: { en: "Beach", my: "ကမ်းခြေ" },
  filterCityCenter: { en: "City Center", my: "မြို့လယ်" },
  filterAirport: { en: "Near Airport", my: "လေဆိပ်နား" },
  filterFamily: { en: "Family", my: "မိသားစု" },
  filterWifi: { en: "Wi‑Fi", my: "Wi‑Fi" },
  filterAc: { en: "A/C", my: "လေအေး" },
  toursTitle: { en: "Vietnam Tours", my: "ဗီယက်နမ် ခရီးစဉ်များ" },
  toursSupport: {
    en: "Guided routes with a planner-clean day schedule.",
    my: "လမ်းညွှန် ခရီးစဉ် — နေ့စဉ် အစီအစဉ် ရှင်းရှင်း။",
  },
  homestaysTitle: { en: "Stays in Da\u00A0Nang", my: "ဒါနန်းက နေစရာများ" },
  homestaysSupport: {
    en: "Browse apartments, houses, and rooms across Da\u00A0Nang — filter by dates, guests, and neighborhood.",
    my: "ဒါနန်းတစ်မြို့လုံးက တိုက်ခန်း၊ အိမ်၊ အခန်း — ရက်၊ လူဦးရေ၊ ရပ်ကွက်နဲ့ စစ်ကြည့်နိုင်ပါတယ်။",
  },
  bookingTitle: { en: "Send Inquiry", my: "မေးမြန်းစာ ပို့မယ်" },
  bookingSupport: {
    en: "Tell us dates and guests. We reply with availability — no payment yet.",
    my: "သွားမယ့်ရက်နဲ့ လူဦးရေ ပြောပါ။ နေရာရမရ ပြန်ပြောမယ် — ငွေမချေရသေးပါ။",
  },
  planFoodHint: {
    en: "Evening notes include a local food tip so dinners don’t all read the same.",
    my: "ညနေမှတ်ချက်မှာ ဒေသအစားအသောက် အကြံ ထည့်ထားပါတယ် — ညစာစာသားတွေ တူမနေအောင်။",
  },
  formName: { en: "Full Name", my: "အမည်" },
  formNamePlaceholder: { en: "Your Name", my: "သင့်အမည်" },
  formEmail: { en: "Email", my: "အီးမေးလ်" },
  formEmailPlaceholder: { en: "you@email.com", my: "you@email.com" },
  formPhone: { en: "Phone (Optional)", my: "ဖုန်း (မဖြည့်လည်းရ)" },
  formPhoneCode: { en: "Country Code", my: "နိုင်ငံကုဒ်" },
  formPhonePlaceholder: { en: "912 345 678", my: "912 345 678" },
  formType: { en: "Interest", my: "ဘာအတွက်လဲ" },
  formTypeTour: { en: "Tour", my: "ခရီးစဉ်" },
  formTypeHomestay: { en: "Da Nang Stay", my: "ဒါနန်းနေစရာ" },
  formTypeBoth: { en: "Tour + Stay", my: "ခရီး + နေစရာ" },
  formTypePackage: { en: "Package / Combo", my: "ပေါင်းစပ်ခရီး" },
  formSectionTrip: { en: "Your Trip", my: "သင့်ခရီး" },
  formSectionContact: { en: "Contact", my: "ဆက်သွယ်နည်း" },
  formSectionNotes: { en: "Notes", my: "မှတ်ချက်" },
  packagesTitle: { en: "Coastal Packages", my: "ကမ်းခြေ ပေါင်းစပ်ခရီး" },
  packagesSupport: {
    en: "Stay + tour combos you can inquire about as one selection — we coordinate timing and transfers.",
    my: "နေစရာ + ခရီးစဉ် တစ်ခါတည်း မေးနိုင်ပါတယ် — အချိန်နဲ့ ကားပို့ဆောင်တာ ညှိပေးမယ်။",
  },
  backToPackages: { en: "Back to Packages", my: "ပေါင်းစပ်ခရီးများသို့" },
  bookThisPackage: { en: "Inquire About This Package", my: "ဒီပေါင်းစပ်ခရီးကို မေးမယ်" },
  packageInquiryClosed: {
    en: "Inquiries Paused for This Package",
    my: "ဒီခရီးအတွက် ယာယီ မေးလို့မရသေးပါ",
  },
  packageInquiryClosedHint: {
    en: "We’re not taking new requests for this bundle right now. Browse other packages or message us on WhatsApp for alternatives.",
    my: "အခုတော့ ဒီပေါင်းစပ် မယူသေးပါ။ တခြားခရီးကြည့်ပါ သို့မဟုတ် WhatsApp ကနေ မေးပါ။",
  },
  packageIncludes: { en: "Tour & Stay in This Package", my: "ဒီပေါင်းစပ်ခရီးထဲက ခရီးစဉ်နဲ့ နေစရာ" },
  packageCombo: { en: "Combo", my: "ပေါင်းစပ်" },
  featuredPackages: { en: "Curated Packages", my: "ရွေးချယ်ထားတဲ့ ပေါင်းစပ်ခရီး" },
  featuredPackagesSupport: {
    en: "Editorial pairings across bay mist, heritage towns, and Da Nang home bases.",
    my: "ပင်လယ်ကွေ့၊ မြို့ဟောင်း၊ ဒါနန်းနေအိမ် — ကိုက်ညီအောင် ပေါင်းထားတာ။",
  },
  gettingHereTitle: { en: "Getting Here", my: "ဘယ်လိုလာမလဲ" },
  gettingHereSupport: {
    en: "Transfer tips from airport, train, or road — hosts can meet you when you share arrival time.",
    my: "လေဆိပ်၊ ရထား၊ ကားလမ်းကနေ လာနည်း — ရောက်ချိန်ပြောရင် အိမ်ရှင် လာဆုံနိုင်ပါတယ်။",
  },
  openInMaps: { en: "Open Location on Map", my: "မြေပုံဖွင့်မယ်" },
  grabTipTitle: { en: "Grab Tip", my: "Grab အကြံ" },
  seasonNoteTitle: { en: "Season & Weather", my: "ရာသီဥတု" },
  tourFromDaNang: { en: "Da Nang", my: "ဒါနန်း" },
  tourHubNorth: { en: "North Vietnam", my: "မြောက်ပိုင်း ဗီယက်နမ်" },
  tourHubMekong: { en: "Mekong Delta", my: "မဲခေါင် မြစ်ဝကျွန်းပေါ်" },
  tourHubCentral: { en: "Central Coast", my: "အလယ်ပိုင်းကမ်း" },
  hostVoice: { en: "Host Voice", my: "အိမ်ရှင်ပြောစကား" },
  editorialAtmosphere: { en: "Atmosphere", my: "ခံစားရမယ့်အရသာ" },
  whatsappCta: { en: "Chat on WhatsApp", my: "WhatsApp ကနေ စကားပြောမယ်" },
  emptyPackages: { en: "No packages listed yet.", my: "ပေါင်းစပ်ခရီး မရှိသေးပါ။" },
  formSelection: { en: "Tour or Stay", my: "ခရီး သို့မဟုတ် နေစရာ" },
  formSelectionPlaceholder: { en: "Choose an Option", my: "တစ်ခု ရွေးပါ" },
  formCheckIn: { en: "Check-In", my: "ဝင်ရက်" },
  formCheckOut: { en: "Check-Out", my: "ထွက်ရက်" },
  tripStart: { en: "Start Date", my: "စရက်" },
  tripEnd: { en: "End Date", my: "ပြီးရက်" },
  formGuests: { en: "Guests", my: "လူဦးရေ" },
  night: { en: "night", my: "ည" },
  guestOne: { en: "guest", my: "ဦး" },
  guestMany: { en: "guests", my: "ဦး" },
  fewerGuests: { en: "Fewer Guests", my: "လူလျှော့မယ်" },
  moreGuests: { en: "More Guests", my: "လူတိုးမယ်" },
  anyDates: { en: "Any Dates", my: "ရက်မရွေး" },
  editSearch: { en: "Edit", my: "ပြင်မယ်" },
  close: { en: "Close", my: "ပိတ်မယ်" },
  clearSearch: { en: "Clear", my: "ရှင်းမယ်" },
  showStays: { en: "Show Stays", my: "နေစရာပြမယ်" },
  inquiryBadge: {
    en: "Free Inquiry · No Payment",
    my: "အခမဲ့ မေးမြန်း · ငွေပေးချေမှု မလိုသေး",
  },
  trustAria: {
    en: "How Inquiries Work",
    my: "မေးမြန်းပုံ အကျဉ်း",
  },
  trustKicker: { en: "Before You Send", my: "မပို့ခင် သိထားပါ" },
  trustReplyTime: {
    en: "We usually reply within 24 hours (often sooner).",
    my: "ပုံမှန် တစ်ရက်အတွင်း ပြန်ပြောပါတယ် (မကြာခဏ ပိုမြန်ပါတယ်)။",
  },
  trustNoCharge: {
    en: "This form is a free inquiry — nothing is charged when you submit.",
    my: "စာပို့ရုံသက်သက်ပါ — ပို့လိုက်လို့ ငွေမကောက်ပါ။",
  },
  trustHumanHost: {
    en: "A human coordinator or host reviews your dates and answers by email.",
    my: "လူက ကိုယ်တိုင် သင့်ရက်ကို ကြည့်ပြီး အီးမေးလ်နဲ့ ပြန်ပြောပါတယ်။",
  },
  trustWhatsApp: {
    en: "Prefer chat? Message us on WhatsApp",
    my: "စာပို့ချင်ရင် WhatsApp ကနေ ဆက်သွယ်ပါ",
  },
  estTotal: { en: "Est. Total", my: "ခန့်မှန်းစုစုပေါင်း" },
  addDatesHint: {
    en: "Add dates on the stays page to see a total.",
    my: "စုစုပေါင်းကြည့်ချင်ရင် ရက်ထည့်ပါ။",
  },
  successTitle: { en: "Inquiry Sent", my: "ပို့ပြီးပါပြီ" },
  successReply: {
    en: "We’ll reply within 24 hours to",
    my: "၂၄ နာရီအတွင်း ဒီအီးမေးလ်ကို ပြန်ပြောမယ် —",
  },
  successSummary: { en: "Your Request", my: "သင့်မေးမြန်းချက်" },
  summaryFor: { en: "For", my: "အတွက်" },
  summaryDates: { en: "Dates", my: "ရက်" },
  summaryGuests: { en: "Guests", my: "လူဦးရေ" },
  successFaster: { en: "Need a Faster Answer?", my: "ပိုမြန်မြန် သိချင်လား?" },
  successAnother: { en: "Send Another Inquiry", my: "နောက်တစ်ခု ထပ်မေးမယ်" },
  successBrowse: { en: "Browse More Stays", my: "နေစရာ ဆက်ကြည့်မယ်" },
  planLoading1: {
    en: "Reading your dates and interests…",
    my: "ရက်နဲ့ ကြိုက်တာတွေ ဖတ်နေတယ်…",
  },
  planLoading2: {
    en: "Matching tours and Da Nang stays…",
    my: "ခရီးစဉ်နဲ့ နေစရာ ကိုက်အောင် ရွေးနေတယ်…",
  },
  planLoading3: {
    en: "Writing your day-by-day plan…",
    my: "နေ့ချင်းစီ အစီအစဉ် ရေးနေတယ်…",
  },
  planLoadingHint: {
    en: "This usually takes 10–20 seconds.",
    my: "ပုံမှန် ၁၀–၂၀ စက္ကန့်လောက် ကြာပါတယ်။",
  },
  showAllPhotos: { en: "Show All Photos", my: "ဓာတ်ပုံအားလုံး" },
  prevPhoto: { en: "Previous Photo", my: "အရင်ပုံ" },
  nextPhoto: { en: "Next Photo", my: "နောက်ပုံ" },
  formMessage: { en: "Notes", my: "မှတ်ချက်" },
  formMessagePlaceholder: {
    en: "Dietary needs, pace, cities you care about…",
    my: "ဥပမာ — သက်သတ်လွတ်၊ ဖြည်းဖြည်းသွားချင်၊ သွားချင်တဲ့မြို့…",
  },
  formMessageLimitHint: {
    en: "Up to 500 Characters.",
    my: "စာလုံး ၅၀၀ အထိ။",
  },
  showMoreStays: { en: "Show More Stays", my: "နေစရာ ထပ်ပြမယ်" },
  formSubmit: { en: "Send Inquiry", my: "မေးမြန်းစာ ပို့မယ်" },
  formSending: { en: "Sending…", my: "ပို့နေတယ်…" },
  formSuccess: {
    en: "Inquiry received. We’ll reply by email with options and next steps.",
    my: "ရပါပြီ။ ဘာဆက်လုပ်ရမလဲ အီးမေးလ်နဲ့ ပြန်ပြောပါမယ်။",
  },
  formError: {
    en: "Please fill in name, email, dates, and guests.",
    my: "အမည်၊ အီးမေးလ်၊ ရက်နဲ့ လူဦးရေ ဖြည့်ပေးပါ။",
  },
  formDateError: {
    en: "Check-out must be after check-in.",
    my: "ထွက်ရက်က ဝင်ရက်နောက်မှာ ရှိရပါမယ်။",
  },
  retry: { en: "Try Again", my: "ပြန်စမ်းမယ်" },
  loadStatus: { en: "Loading…", my: "ဖွင့်နေတယ်…" },
  loadErrorTitle: {
    en: "Something Went Wrong",
    my: "တစ်ခုခု မမှန်ဘူး",
  },
  loadErrorHint: {
    en: "We couldn’t load this right now. Please try again.",
    my: "အခု မဖွင့်နိုင်သေးဘူး။ ပြန်စမ်းကြည့်ပါ။",
  },
  formApiError: {
    en: "We couldn’t send your inquiry. Please try again.",
    my: "မပို့နိုင်သေးဘူး။ ပြန်စမ်းပါ။",
  },
  notFoundBody: {
    en: "This page is missing or no longer available.",
    my: "ဒီစာမျက်နှာ မရှိတော့ပါ။",
  },

  emptyTours: { en: "No Tours Match Yet.", my: "ကိုက်ညီတဲ့ ခရီးစဉ် မတွေ့သေးပါ။" },
  emptyHomestays: {
    en: "No Da Nang stays match these filters yet.",
    my: "ဒီစစ်ထုတ်ချက်နဲ့ ကိုက်ညီတဲ့ နေစရာ မတွေ့သေးပါ။",
  },
  notFound: { en: "Not Found", my: "မတွေ့ပါ" },
  backToTours: { en: "Back to Tours", my: "ခရီးစဉ်များသို့" },
  backToHomestays: { en: "Back to Stays", my: "နေစရာများသို့" },
  morning: { en: "Morning", my: "နံနက်" },
  afternoon: { en: "Afternoon", my: "နေ့လည်" },
  evening: { en: "Evening", my: "ညနေ" },
  footerTagline: {
    en: "An Việt — clear Vietnam itineraries, and stays chosen for Da Nang.",
    my: "အန်ဗီယက် — ဗီယက်နမ်ခရီး ရှင်းရှင်း၊ ဒါနန်းအတွက် ရွေးထားတဲ့ နေအိမ်။",
  },
  footerExplore: { en: "Explore", my: "ကြည့်ရှုမယ်" },
  footerContact: { en: "Contact Us", my: "ဆက်သွယ်မယ်" },
  footerContactHint: {
    en: "Questions about tours or Da Nang stays — we reply within 24 hours.",
    my: "ခရီးစဉ် သို့မဟုတ် နေစရာ မေးချင်ရင် — တစ်ရက်အတွင်း ပြန်ပြောပါမယ်။",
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
    en: "Send an Inquiry",
    my: "မေးမြန်းစာ ပို့မယ်",
  },
  footerRights: {
    en: "All rights reserved.",
    my: "မူပိုင်ခွင့်ရှိပါတယ်။",
  },
  footerTerms: { en: "Terms of Service", my: "စည်းကမ်းများ" },
  footerPrivacy: { en: "Privacy Policy", my: "ကိုယ်ရေးမူဝါဒ" },
  phrasesTitle: { en: "Travel Phrases", my: "ခရီးသုံး စကားစု" },
  phrasesSupport: {
    en: "Short English · Myanmar · Vietnamese lines for cafes, Grab, and the beach — with easy pronunciation.",
    my: "ကော်ဖီဆိုင်၊ Grab၊ ကမ်းခြေမှာ သုံးမယ့် အင်္ဂလိပ် · မြန်မာ · ဗီယက်နမ် စကားတို — အသံထွက်ပါ။",
  },
  phrasesPronounce: { en: "Sounds Like", my: "အသံထွက်" },
  travelTipsTitle: { en: "Travel Tips", my: "ခရီးအကြံများ" },
  travelTipsSupport: {
    en: "Visa, flights, and money notes for Myanmar guests heading to Da Nang.",
    my: "ဒါနန်းသွားမယ့် မြန်မာတွေအတွက် ဗီဇာ၊ လေယာဉ်၊ ငွေအကြံ။",
  },
  travelTipsVisaTitle: { en: "Visa Snapshot", my: "ဗီဇာ အကျဉ်း" },
  travelTipsVisaBody: {
    en: "Rules change — always confirm with the Vietnam e-visa site or your embassy before you fly.\n\nMany Myanmar passport holders use Vietnam’s e-visa for tourism. Apply early, match your passport name exactly, and keep a PDF of the approval for immigration at Da Nang (DAD), Hanoi (HAN), or Ho Chi Minh City (SGN).\n\nWe are not a visa agency; message us if you want a plain-language checklist for your dates.",
    my: "စည်းကမ်းတွေ ပြောင်းတတ်ပါတယ် — မပျံခင် Vietnam e-visa ဆိုက် သို့မဟုတ် သံရုံးနဲ့ ထပ်စစ်ပါ။\n\nမြန်မာနိုင်ငံကူးအများစု ခရီးသွား e-visa သုံးကြပါတယ်။ စောစောလျှောက်ပါ၊ ပတ်စ်ပို့နာမည်နဲ့ တူအောင် ထည့်ပါ။ ဒါနန်း (DAD) / ဟာနွိုင်း (HAN) / ဟိုချီမင်း (SGN) ရောက်ရင် PDF ထားပါ။\n\nကျွန်တော်တို့ ဗီဇာအေဂျင်စီ မဟုတ်ပါ — ရက်အတွက် စစ်ဆေးစာရင်း လိုရင် စာပို့ပါ။",
  },
  travelTipsFlightTitle: { en: "Flights & Arrival", my: "လေယာဉ်နဲ့ ရောက်ရှိခြင်း" },
  travelTipsFlightBody: {
    en: "Common paths: Yangon (RGN) → Bangkok or Singapore → Da Nang (DAD), or via Hanoi / Ho Chi Minh City with a short domestic hop.\n\nFrom DAD, Grab or taxi to My Khe / Hai Chau usually takes 15–25 minutes. Share your flight number in the inquiry so we can suggest a realistic check-in time.\n\nLate arrivals: choose a near-airport stay or ask the host for paid pickup.",
    my: "အများသုံးလမ်း — ရန်ကုန် (RGN) → ဘန်ကောက် သို့မဟုတ် စင်္ကာပူ → ဒါနန်း (DAD)၊ ဒါမှမဟုတ် ဟာနွိုင်း / ဟိုချီမင်းကနေ ပြည်တွင်းလေယာဉ်တို။\n\nDAD ကနေ မီခေ / ဟိုင်ချောင် Grab နဲ့ ပုံမှန် ၁၅–၂၅ မိနစ်။ မေးမြန်းစာမှာ လေယာဉ်နံပါတ် ထည့်ပေးပါ — ဝင်ရက်အချိန် အကြံပေးနိုင်ပါတယ်။\n\nညနက်ရောက်ရင် လေဆိပ်နားနေစရာ ရွေးပါ သို့မဟုတ် အိမ်ရှင်ဆီက ကားခေါ်ယူ တောင်းပါ။",
  },
  travelTipsMoneyTitle: { en: "Money on the Ground", my: "နေရာရောက်ရင် ငွေ" },
  travelTipsMoneyBody: {
    en: "Prices on An Việt are shown in USD (with optional VND / MMK display). Card and VietQR deposits appear on your quote when we request them.\n\nPrefer KBZPay / Wave / AYA from Myanmar? Tell us on WhatsApp or Telegram with your confirmation number — we send transfer steps.\n\nCarry some VND cash for cafes and Grab; ATMs are common in Hai Chau and An Thuong.",
    my: "An Việt မှာ ဈေးကို USD နဲ့ ပြပါတယ် (VND / MMK လည်း ပြနိုင်)။ အပ်ငွေတောင်းရင် စာရင်းလင့်မှာ ကတ် / VietQR ပေါ်ပါတယ်။\n\nKBZPay / Wave / AYA သုံးချင်ရင် confirmation နံပါတ်နဲ့ WhatsApp သို့မဟုတ် Telegram ကနေ ဆက်သွယ်ပါ။\n\nကော်ဖီနဲ့ Grab အတွက် VND ငွေသား အနည်းငယ် ယူပါ — ဟိုင်ချောင်နဲ့ အန်ထွောင်မှာ ATM ရှိပါတယ်။",
  },
  legalUpdated: {
    en: "Last updated December 2026. We post changes on this page.",
    my: "နောက်ဆုံးပြင် — ဒီဇင်ဘာ ၂၀၂၆။ ပြောင်းတာတွေ ဒီစာမျက်နှာမှာ ထားပါမယ်။",
  },
  termsTitle: { en: "Guest Terms", my: "ဧည့်သည် စည်းကမ်း" },
  termsSupport: {
    en: "A plain guide for using An Việt — inquiries, accounts, and An Points — without payment on the site.",
    my: "An Việt သုံးပုံ ရှင်းရှင်း — မေးမြန်းမှု၊ အကောင့်၊ An Points။ ဒီဆိုက်မှာ ငွေမချေရသေးပါ။",
  },
  termsSecPurposeTitle: { en: "What An Việt Is", my: "An Việt ဘာလဲ" },
  termsSecPurposeBody: {
    en: "An Việt helps you explore Vietnam tours and Da Nang stays with clear day plans and a simple inquiry flow. We are a planning and coordination service for guests — not an online checkout or payment processor.\n\nListings, prices shown on the site, and sample itineraries are guides. Your trip is confirmed only after we (and hosts or operators, when involved) agree on dates, availability, and next steps by email or message.",
    my: "An Việt က ဗီယက်နမ်ခရီးစဉ်နဲ့ ဒါနန်းနေစရာတွေကို နေ့ချင်းစီ အစီအစဉ်နဲ့ ရိုးရိုး မေးမြန်းမှုနဲ့ ရှာကြည့်နိုင်အောင် ကူညီပါတယ်။ ဧည့်သည်အတွက် စီစဉ်/ညှိနှိုင်းဝန်ဆောင်မှုပါ — အွန်လိုင်းငွေချေစနစ် မဟုတ်ပါ။\n\nဆိုက်ပေါ်က စာရင်း၊ ဈေး၊ နမူနာအစီအစဉ်တွေက လမ်းညွှန်သာပါ။ အီးမေးလ် သို့မဟုတ် မက်ဆေ့ချ်နဲ့ ရက်၊ နေရာရမှု၊ နောက်အဆင့် သဘောတူပြီးမှ ခရီး အတည်ဖြစ်ပါတယ်။",
  },
  termsSecInquiryTitle: { en: "Send Inquiry", my: "မေးမြန်းစာ" },
  termsSecInquiryBody: {
    en: "Sending an inquiry is free. You share dates, guest count, and notes; we reply with availability, options, and how to proceed — usually within one business day.\n\nWhen we request a deposit, you may pay by secure card checkout (when enabled) or by bank transfer using instructions on your quote link. We also explain any payment step on email, phone, WhatsApp, or Telegram. You are not obliged to book after an inquiry.",
    my: "မေးမြန်းစာ ပို့တာ အခမဲ့ပါ။ ရက်၊ လူဦးရေ၊ မှတ်ချက် ပေးပါ — နေရာရမရ၊ ရွေးစရာ၊ နောက်အဆင့်ကို ပုံမှန် တစ်ရက်အတွင်း ပြန်ပြောပါမယ်။\n\nအပ်ငွေ တောင်းရင် ကတ် သို့မဟုတ် ဘဏ်လွှဲ (စာရင်းလင့်ပေါ်က ညွှန်ကြားချက်) နဲ့ ပေးနိုင်ပါတယ်။ အီးမေးလ်၊ ဖုန်း၊ WhatsApp၊ Telegram ကနေလည်း ရှင်းပြပါမယ်။ မေးပြီး မမှာယူချင်ရင် မယူလည်း ရပါတယ်။",
  },
  termsSecAccountTitle: { en: "Your Guest Account", my: "သင့်အကောင့်" },
  termsSecAccountBody: {
    en: "An optional account lets you save stays and tours, see inquiry history, and track An Points. Please use accurate contact details so we and hosts can reach you.\n\nKeep your password private. You are responsible for activity under your account. Tell us promptly if you think someone else has access.",
    my: "အကောင့်ဖွင့်ထားရင် နေစရာ/ခရီးစဉ် သိမ်းနိုင်၊ မေးမြန်းမှတ်တမ်း ကြည့်နိုင်၊ An Points ခြေရာခံနိုင်ပါတယ်။ အိမ်ရှင် ဆက်သွယ်နိုင်အောင် မှန်တဲ့ ဆက်သွယ်ရန် ထည့်ပါ။\n\nစကားဝှက် လျှို့ဝှက်ထားပါ။ အကောင့်အောက်က လုပ်ဆောင်ချက် သင့်တာဝန်ပါ။ တခြားသူ ဝင်နေသလို ခံစားရရင် အမြန် အသိပေးပါ။",
  },
  termsSecPointsTitle: { en: "An Points Loyalty", my: "An Points" },
  termsSecPointsBody: {
    en: "An Points are a thank-you for confirmed trips arranged through An Việt. Earning and redemption rules may change; we show balances and activity in your account.\n\nPoints are not cash, cannot be sold, and redemption for discounts requires enough balance and host approval where a stay is involved. We may adjust or reverse points for cancelled trips, errors, or misuse.",
    my: "An Points က An Việt ကနေ အတည်ပြုခရီးအတွက် ကျေးဇူးတင်အဖြစ် ပေးတာပါ။ ရမှု/လဲမှု စည်းကမ်း ပြောင်းနိုင်ပြီး လက်ကျန်နဲ့ လှုပ်ရှားမှုကို အကောင့်မှာ ပြပါမယ်။\n\nPoints က ငွေသား မဟုတ်၊ ရောင်းလို့မရပါ။ လျှော့ဈေး လဲဖို့ လက်ကျန် လုံလောက်ရပြီး နေစရာဆိုရင် အိမ်ရှင် အတည်ပြု လိုပါတယ်။ ခရီးပယ်၊ အမှား၊ အလွဲသုံးရင် ပွိုင့် ပြင်/ပယ်နိုင်ပါတယ်။",
  },
  termsSecConductTitle: { en: "Respectful Use", my: "လေးစားစွာ သုံးပါ" },
  termsSecConductBody: {
    en: "Use the site honestly: no fake inquiries, scraping that harms the service, or attempts to break security. Be courteous with our team and with hosts when we connect you.\n\nPhotos and copy on An Việt belong to us or our partners. Please do not reuse them for commercial offers without permission.",
    my: "ဆိုက်ကို ရိုးသားစွာ သုံးပါ — အတုမေးမြန်းမှု၊ ဝန်ဆောင်မှုထိခိုက်တဲ့ scraping၊ လုံခြုံရေး ဖောက်ဖျက်မှု မလုပ်ပါနဲ့။ အဖွဲ့နဲ့ အိမ်ရှင်ကို လေးစားစွာ ဆက်ဆံပါ။\n\nAn Việt ပေါ်က ဓာတ်ပုံနဲ့ စာသားက ကျွန်တော်တို့ သို့မဟုတ် ပါတနာပိုင်ပါ။ ခွင့်မရှိဘဲ စီးပွားရေး ပြန်မသုံးပါနဲ့။",
  },
  termsSecChangesTitle: { en: "Updates and Contact", my: "ပြင်ဆင်မှုနဲ့ ဆက်သွယ်နည်း" },
  termsSecChangesBody: {
    en: "We may update these guest terms as the product evolves. The current version always lives on this page.\n\nQuestions about inquiries, accounts, or points: tintwaiyanmin.sg@gmail.com or the contact details in the site footer. We are happy to clarify in plain language.",
    my: "ထုတ်ကုန် တိုးတက်လာရင် ဧည့်သည်စည်းကမ်း ပြင်နိုင်ပါတယ်။ လက်ရှိဗားရှင်းကို ဒီစာမျက်နှာမှာ ထားပါမယ်။\n\nမေးမြန်းမှု၊ အကောင့်၊ points မေးချင်ရင် — tintwaiyanmin.sg@gmail.com သို့မဟုတ် ဆိုက်အောက်ခြေ ဆက်သွယ်ရန်။ ရိုးရိုးရှင်းရှင်း ရှင်းပြပေးပါမယ်။",
  },
  privacyTitle: { en: "Privacy Policy", my: "ကိုယ်ရေးမူဝါဒ" },
  privacySupport: {
    en: "How we handle information when you browse, inquire, or sign in — kept straightforward, like a misty morning on the bay.",
    my: "ကြည့်ရှု၊ မေးမြန်း၊ ဝင်သုံးတဲ့အခါ အချက်အလက် ကိုင်ပုံ — ရိုးရိုးရှင်းရှင်း။",
  },
  privacySecOverviewTitle: { en: "Overview", my: "အနှစ်ချုပ်" },
  privacySecOverviewBody: {
    en: "An Việt (“we”) runs anviet.travel for guests planning Vietnam travel, mainly tours and Da Nang stays. This policy describes what we collect, why, and your choices.\n\nWe do not sell your personal information. We collect only what we need to answer inquiries, run accounts and An Points, and improve the site.",
    my: "An Việt (“ကျွန်တော်တို့”) က ဗီယက်နမ်ခရီး — အဓိက ခရီးစဉ်နဲ့ ဒါနန်းနေစရာ — အတွက် anviet.travel ကို လုပ်ပါတယ်။ ဒီမူဝါဒက ဘာစုသလဲ၊ ဘာကြောင့်၊ သင့်ရွေးချယ်မှု ဘာရှိလဲ ပြောပါတယ်။\n\nကိုယ်ရေးအချက်အလက် မရောင်းပါ။ မေးမြန်းမှု ဖြေဖို့၊ အကောင့်/An Points လုပ်ဖို့၊ ဆိုက် တိုးတက်ဖို့ လိုသလောက်သာ စုပါတယ်။",
  },
  privacySecCollectTitle: { en: "Information We Collect", my: "ဘာတွေ စုသလဲ" },
  privacySecCollectBody: {
    en: "Inquiry forms: name, email, optional phone, travel dates, guest count, tour or stay interest, and notes you write.\n\nAccount: name, email, optional phone, password (stored hashed — we never see the plain text), saved listings, inquiry history, and An Points balance and ledger.\n\nTechnical: basic logs (browser type, pages viewed, general region) to keep the site reliable and secure.",
    my: "မေးမြန်းဖောင် — အမည်၊ အီးမေးလ်၊ ဖုန်း (မဖြည့်လည်းရ)၊ ခရီးရက်၊ လူဦးရေ၊ စိတ်ဝင်စားတဲ့ ခရီး/နေစရာ၊ သင်ရေးတဲ့ မှတ်ချက်။\n\nအကောင့် — အမည်၊ အီးမေးလ်၊ ဖုန်း (မဖြည့်လည်းရ)၊ စကားဝှက် (လုံခြုံအောင် သိမ်း — စာသားအတိုင်း မမြင်ရ)၊ သိမ်းထားတာ၊ မေးမြန်းမှတ်တမ်း၊ An Points လက်ကျန်နဲ့ လှုပ်ရှားမှု။\n\nနည်းပညာ — ဆိုက် တည်ငြိမ်/လုံခြုံအောင် အခြေခံ လော့ဂ် (ဘရောင်ဇာ၊ ကြည့်တဲ့စာမျက်နှာ၊ ဒေသအထွေထွေ)။",
  },
  privacySecUseTitle: { en: "How We Use It", my: "ဘယ်လို သုံးသလဲ" },
  privacySecUseBody: {
    en: "To respond to your inquiries and coordinate with hosts or operators when needed.\n\nTo operate your account: authentication, saved items sync, points accrual and redemption requests.\n\nTo improve content and fix issues — for example, understanding which pages are helpful or where errors occur.\n\nWe do not use your data for unrelated third-party advertising on this site.",
    my: "မေးမြန်းမှု ဖြေဖို့နဲ့ လိုရင် အိမ်ရှင်/လမ်းညွှန်နဲ့ ညှိဖို့။\n\nအကောင့် လုပ်ဖို့ — ဝင်ခြင်း၊ သိမ်းထားတာ sync၊ points ရမှုနဲ့ လဲတောင်းဆိုမှု။\n\nအကြောင်းအရာ တိုးတက်ဖို့နဲ့ ပြဿနာ ပြင်ဖို့ — ဘယ်စာမျက်နှာ အသုံးဝင်လဲ၊ ဘယ်မှာ အမှားရှိလဲ သိဖို့။\n\nဒီဆိုက်မှာ မဆိုင်တဲ့ တတိယပါတီ ကြော်ငြာအတွက် ဒေတာ မသုံးပါ။",
  },
  privacySecCookiesTitle: { en: "Cookies and Session", my: "Cookies နဲ့ session" },
  privacySecCookiesBody: {
    en: "Language: we store your EN / မြန်မာ / Tiếng Việt choice in a cookie (anviet-locale) so pages load in your preferred language.\n\nSign-in: when you create an account, a session cookie or similar token keeps you logged in until you sign out or it expires.\n\nWe do not use cookies for cross-site ad tracking on anviet.travel. You can clear cookies in your browser; you may need to set language again or sign in again afterward.",
    my: "ဘာသာ — EN / မြန်မာ / Tiếng Việt ရွေးချယ်မှုကို cookie (anviet-locale) မှာ သိမ်းပြီး ကြိုက်တဲ့ဘာသာနဲ့ စာမျက်နှာ ဖွင့်ပေးပါတယ်။\n\nဝင်ထားခြင်း — အကောင့်ဖွင့်ရင် session cookie သို့မဟုတ် token နဲ့ ထွက်မချင်း ဝင်ထားပါတယ်။\n\nanviet.travel မှာ တခြားဆိုက်ကို ကြော်ငြာ ခြေရာခံခြင်း မသုံးပါ။ ဘရောင်ဇာမှာ cookie ရှင်းနိုင်ပါတယ် — နောက်မှ ဘာသာ ပြန်ရွေး သို့မဟုတ် ပြန်ဝင်ရနိုင်ပါတယ်။",
  },
  privacySecShareTitle: { en: "Sharing and Retention", my: "မျှဝေခြင်းနဲ့ သိမ်းဆည်းခြင်း" },
  privacySecShareBody: {
    en: "We share inquiry details with hosts, guides, or partners only when needed to answer your request or arrange a trip you asked for.\n\nWe use trusted infrastructure providers (hosting, email) who process data on our instructions and under appropriate safeguards.\n\nWe keep inquiry and account records as long as needed for trips, points, legal obligations, and reasonable business records, then delete or anonymize when no longer required.",
    my: "မေးမြန်းချက် အသေးစိတ်ကို အိမ်ရှင်၊ လမ်းညွှန်၊ ပါတနာဆီ သင့်တောင်းဆိုချက် ဖြေဖို့ သို့မဟုတ် တောင်းထားတဲ့ခရီး စီစဉ်ဖို့ လိုမှသာ မျှဝေပါတယ်။\n\nယုံကြည်ရတဲ့ hosting၊ အီးမေးလ် စတဲ့ ပေးသွင်းသူကို ညွှန်ကြားချက်အရ သင့်တော်အောင် ကိုင်ခိုင်းပါတယ်။\n\nခရီး၊ points၊ ဥပဒေတာဝန်၊ ရုံးမှတ်တမ်းအတွက် လိုသလောက် သိမ်းပြီး မလိုတော့ရင် ဖျက် သို့မဟုတ် အမည်မသိ ဖြစ်အောင် လုပ်ပါတယ်။",
  },
  privacySecChoicesTitle: { en: "Your Choices", my: "သင့်ရွေးချယ်မှု" },
  privacySecChoicesBody: {
    en: "You can browse without an account. Inquiries require contact details so we can reply.\n\nUpdate profile fields in your account when signed in. Sign out on shared devices.\n\nAsk us to correct or delete information where applicable — we will respond within a reasonable time. Some records we must keep for confirmed bookings or points disputes.",
    my: "အကောင့်မဖွင့်ဘဲ ကြည့်နိုင်ပါတယ်။ ပြန်ဖြေဖို့ ဆက်သွယ်ရန် လိုပါတယ်။\n\nဝင်ထားစဉ် အကောင့်မှာ ပြင်နိုင်ပါတယ်။ မျှဝေသုံးတဲ့ဖုန်း/ကွန်ပျူတာမှာ ထွက်ပါ။\n\nသက်ဆိုင်ရင် အချက်အလက် ပြင်/ဖျက် တောင်းနိုင်ပါတယ် — သင့်တော်တဲ့အချိန်အတွင်း ပြန်ပြောပါမယ်။ အတည်ပြုမှာယူမှု သို့မဟုတ် points အငြင်းပွားမှုအတွက် တချို့မှတ်တမ်း ထားရနိုင်ပါတယ်။",
  },
  privacySecContactTitle: { en: "Contact", my: "ဆက်သွယ်နည်း" },
  privacySecContactBody: {
    en: "Privacy questions or requests: tintwaiyanmin.sg@gmail.com. Include the email you used on An Việt so we can find your records.\n\nOffice hours and other channels are listed in the site footer. We treat privacy questions with the same care as travel inquiries.",
    my: "ကိုယ်ရေးမေးခွန်း သို့မဟုတ် တောင်းဆိုချက် — tintwaiyanmin.sg@gmail.com။ မှတ်တမ်းရှာဖို့ An Việt မှာ သုံးတဲ့ အီးမေးလ် ထည့်ပေးပါ။\n\nရုံးချိန်နဲ့ တခြားလမ်းကြောင်းတွေ ဆိုက်အောက်ခြေမှာ ရှိပါတယ်။ ခရီးမေးမြန်းမှုလိုပဲ ဂရုစိုက် ကြည့်ပါမယ်။",
  },
  authTermsIntro: {
    en: "I agree to be contacted about my inquiries and accept An Việt’s ",
    my: "မေးမြန်းမှုအတွက် ဆက်သွယ်ခွင့်နဲ့ An Việt ရဲ့ ",
  },
  authTermsJoin: { en: " and ", my: " နဲ့ " },
  authTermsEnd: { en: ".", my: " ကို သဘောတူပါတယ်။" },
  howItWorks: { en: "How It Works", my: "ဘယ်လိုလုပ်ဆောင်မလဲ" },
  step1Title: {
    en: "Pick a Tour or Da\u00A0Nang Stay",
    my: "ခရီးစဉ် သို့မဟုတ် နေစရာ ရွေးပါ",
  },
  step1Body: {
    en: "Choose a guided route across Vietnam, or a home that fits your Da\u00A0Nang days.",
    my: "လမ်းညွှန် ခရီးစဉ် ရွေးမလား၊ ဒါနန်းမှာ နေမည့်အိမ် ရွေးမလား။",
  },
  step2Title: { en: "Send an Inquiry", my: "မေးမြန်းစာ ပို့ပါ" },
  step2Body: {
    en: "Tell us your dates and group size, and we’ll check availability for you.",
    my: "ရက်နဲ့ လူဦးရေ ပြောပြပါ။ နေရာရမရ ကျွန်တော်တို့ စစ်ပြီး ပြန်ပြောပေးပါမယ်။",
  },
  step3Title: { en: "Travel on a Clear Plan", my: "အစီအစဉ်နဲ့ သွားပါ" },
  step3Body: {
    en: "Follow one timeline — transfers, meals, and free hours included.",
    my: "တစ်ခုတည်းသော အချိန်ဇယား — ကား၊ အစား၊ အားလပ်ချိန် ပါပြီးသား။",
  },

  cityDaNang: { en: "Da\u00A0Nang", my: "ဒါနန်း" },
  planDay: { en: "Day", my: "နေ့" },

  datesUnavailable: {
    en: "Those dates are already booked for this stay. Please pick other dates.",
    my: "ဒီရက်တွေမှာ ဒီနေစရာ ယူပြီးသားပါ။ တခြားရက် ရွေးပါ။",
  },
  bookingPackageDatesConflict: {
    en: "Those dates conflict with a stay in this package. Please pick other dates.",
    my: "ဒီရက်တွေက ဒီပေါင်းစပ်ခရီးထဲက နေစရာနဲ့ တိုက်နေတယ်။ တခြားရက် ရွေးပါ။",
  },
  bookingTourSeatsConflict: {
    en: "Not enough seats left on this tour departure. Pick another date or message us.",
    my: "ဒီခရီးရက်မှာ နေရာ မလောက်တော့ဘူး။ တခြားရက် ရွေးပါ သို့မဟုတ် စာပို့ပါ။",
  },
  tooManyRequests: {
    en: "Too many attempts. Please wait a few minutes and try again.",
    my: "အကြိမ်များလွန်းနေပြီ။ မိနစ်အနည်းငယ် စောင့်ပြီး ပြန်စမ်းပါ။",
  },

  availabilityTitle: { en: "Availability", my: "ရနိုင်တဲ့ရက်" },
  availabilityHint: {
    en: "Tap your check-in day, then your check-out day.",
    my: "ဝင်ရက် အရင်နှိပ်၊ ပြီးမှ ထွက်ရက်။",
  },
  availabilityPickOut: {
    en: "Now tap your check-out day.",
    my: "အခု ထွက်ရက် နှိပ်ပါ။",
  },
  availabilityBooked: { en: "Booked", my: "ယူပြီး" },
  availabilityFree: { en: "Available", my: "ရနိုင်" },
  availabilitySelected: { en: "Your Dates", my: "သင့်ရက်" },
  clearDates: { en: "Clear Dates", my: "ရက်ဖျက်မယ်" },
  prevMonth: { en: "Previous Month", my: "အရင်လ" },
  nextMonth: { en: "Next Month", my: "နောက်လ" },

  reviewsTitle: { en: "Guest Reviews", my: "ဧည့်သည်အကြံ" },
  reviewsShowing: { en: "Showing", my: "ပြထား" },
  reviewsOf: { en: "of", my: "/" },
  reviewsLabel: { en: "reviews", my: "အကြံ" },
  reviewsComingSoon: {
    en: "No guest reviews for this stay yet — after your trip you can leave feedback from your account.",
    my: "ဒီနေစရာအတွက် ဧည့်သည်အကြံ မရှိသေးပါ — ခရီးပြီးရင် အကောင့်ကနေ ပေးနိုင်ပါတယ်။",
  },
  reviewsVerifiedNote: {
    en: "Verified Stay Feedback.",
    my: "အတည်ပြုထားတဲ့ ဧည့်သည်အကြံ။",
  },
  reviewsExamplesNote: {
    en: "Example guest voices for this stay — verified reviews appear here after moderation.",
    my: "ဥပမာ ဧည့်သည်အသံများ — စစ်ဆေးပြီးမှ အတည်ပြုအကြံများ ဒီမှာ ပေါ်ပါမယ်။",
  },
  homeTrustReviewsTeaser: {
    en: "Rated stays across Da Nang — read guest notes on each listing.",
    my: "ဒါနန်းတစ်မြို့လုံး အဆင့်သတ်မှတ်ထားတဲ့ နေစရာများ — စာရင်းတိုင်းမှာ ဧည့်သည်အကြံကြည့်နိုင်ပါတယ်။",
  },
  homeTrustReviewsCta: { en: "Browse Stays with Reviews", my: "အကြံပါတဲ့ နေစရာကြည့်မယ်" },
  homeTrustCancellationLink: { en: "Cancellation Policy", my: "ပယ်ဖျက်စည်းကမ်း" },
  homeTrustPaymentNote: {
    en: "Deposits and payment are arranged after we confirm — never on this website.",
    my: "အတည်ပြုပြီးမှ ငွေသွင်းခနဲ့ ပေးချေမှုကို စီစဉ်ပါတယ် — ဒီဝဘ်ဆိုက်မှာ ဘယ်တော့မှ မလုပ်ပါ။",
  },
  priceBreakdownTitle: { en: "Price Estimate", my: "ခန့်မှန်းကုန်ကျ" },
  priceBreakdownHint: {
    en: "Indicative inquiry estimate — not online checkout.",
    my: "ခန့်မှန်းဈေးသာ — ဒီဆိုက်မှာ ငွေမချေရသေးပါ။",
  },
  priceCleaningFee: { en: "Cleaning Fee", my: "သန့်ရှင်းရေးခ" },
  priceServiceFee: { en: "Service Fee", my: "ဝန်ဆောင်ခ" },
  priceTax: { en: "Tax (est.)", my: "အခွန် (ခန့်)" },
  priceTotalInquiry: { en: "Est. Inquiry Total", my: "ခန့်မှန်းစုစုပေါင်း" },
  cancellationTitle: { en: "Cancellation (Inquiry Stage)", my: "ပယ်ဖျက်ခြင်း" },
  cancellationFlexible: {
    en: "Before the host confirms, you can change dates or cancel by email or WhatsApp at no charge. After confirmation, the host’s policy and our terms apply.",
    my: "အိမ်ရှင် မအတည်မပြုခင် အီးမေးလ်/WhatsApp နဲ့ ရက်ပြောင်း သို့မဟုတ် အခမဲ့ ပယ်နိုင်ပါတယ်။ အတည်ပြုပြီးရင် အိမ်ရှင်စည်းကမ်း သက်ရောက်ပါတယ်။",
  },
  currencyLabel: { en: "Display Currency", my: "ငွေကြေး" },
  currencyUsd: { en: "USD", my: "USD" },
  currencyVnd: { en: "VND", my: "VND" },
  currencyMmk: { en: "MMK", my: "MMK" },
  fxDisclaimer: {
    en: "VND and MMK use indicative rates — not live FX quotes.",
    my: "VND / MMK က ခန့်မှန်းလဲနှုန်းသာ — တိုက်ရိုက်ဈေး မဟုတ်ပါ။",
  },
  myanmarPayTitle: {
    en: "Paying from Myanmar",
    my: "မြန်မာကနေ ငွေပေးချင်ရင်",
  },
  myanmarPayHint: {
    en: "Once we set your deposit amount, you can pay here with MMQR using KBZPay, Wave, AYA Pay, or another supported app. Need help? Message us on WhatsApp or Telegram.",
    my: "အပ်ငွေပမာဏ သတ်မှတ်ပေးပြီးရင် KBZPay၊ Wave၊ AYA Pay စတဲ့ app တွေနဲ့ MMQR ကနေ ဒီစာမျက်နှာမှာ ပေးနိုင်ပါတယ်။ အကူအညီလိုရင် WhatsApp သို့မဟုတ် Telegram ကနေ ဆက်သွယ်ပါ။",
  },
  bookingSummaryTitle: { en: "Trip Summary", my: "ခရီးအကျဉ်း" },

  save: { en: "Save", my: "သိမ်းမယ်" },
  saved: { en: "Saved", my: "သိမ်းပြီး" },
  navSaved: { en: "Saved", my: "သိမ်းထား" },
  navAccount: { en: "Account", my: "အကောင့်" },
  navSignIn: { en: "Sign In", my: "အကောင့်ဝင်မယ်" },
  accountTitle: { en: "Your Account", my: "သင့်အကောင့်" },
  accountSupport: {
    en: "Trip history, An Points, and discounts for your next stay.",
    my: "ခရီးမှတ်တမ်း၊ An Points၊ နောက်ခရီးအတွက် လျှော့ဈေး။",
  },
  accountPoints: { en: "An Points", my: "An Points" },
  accountTrips: { en: "Trip History", my: "ခရီးမှတ်တမ်း" },
  accountLedger: { en: "Points Activity", my: "ပွိုင့် လှုပ်ရှားမှု" },
  accountRedeem: { en: "Redeem for Discount", my: "လျှော့ဈေး လဲမယ်" },
  accountRedeemHint: {
    en: "50+ points. About 10 points ≈ $1 off (host approves).",
    my: "အနည်းဆုံး ၅၀ ပွိုင့်။ ၁၀ ပွိုင့် ≈ $1 လျှော့ (အိမ်ရှင် အတည်ပြု)။",
  },
  accountRedeemCta: { en: "Request Redeem", my: "လဲမယ် တောင်းမယ်" },
  accountMyProfile: { en: "My Profile", my: "ကျွန်ုပ်ပရိုဖိုင်" },
  accountSignOut: { en: "Sign Out", my: "ထွက်မယ်" },
  accountSignOutConfirmTitle: { en: "Sign Out?", my: "ထွက်မလား?" },
  accountSignOutConfirmBody: {
    en: "You will need to sign in again to see your trips and An Points.",
    my: "ခရီးများနှင့် An Points ကြည့်ရန် နောက်တစ်ကြိမ် ဝင်ရပါမယ်။",
  },
  accountSignOutConfirmCta: { en: "Sign Out", my: "ထွက်မယ်" },
  accountSignOutCancel: { en: "Cancel", my: "မလုပ်တော့" },
  accountMenuLabel: { en: "Account Menu", my: "အကောင့်မီနူး" },
  accountEmptyTrips: {
    en: "No inquiries yet. Book a stay or tour to start earning points.",
    my: "မေးမြန်းမှု မရှိသေးပါ။ Points ရဖို့ နေစရာ/ခရီး မေးပါ။",
  },
  accountTripHub: { en: "My Trips", my: "ငါ့ခရီးများ" },
  accountTripHubSupport: {
    en: "Each inquiry is a trip card — status, host notes, and your quote link when ready.",
    my: "မေးမြန်းစာတိုင်း ခရီးကတ် — အခြေအနေ၊ အိမ်ရှင်မှတ်ချက်၊ စာရင်းလင့်။",
  },
  accountMyTripLabel: { en: "My Trip", my: "ငါ့ခရီး" },
  accountTripStepNew: {
    en: "We received your inquiry — expect a reply within 24 hours.",
    my: "မေးမြန်းစာ ရပါပြီ — တစ်ရက်အတွင်း ပြန်ပြောပါမယ်။",
  },
  accountTripStepReplied: {
    en: "We replied — open your quote for details, or message us on WhatsApp.",
    my: "ပြန်ပြောပြီး — အသေးစိတ် စာရင်းဖွင့်ပါ သို့မဟုတ် WhatsApp ကနေ ဆက်သွယ်ပါ။",
  },
  accountTripStepConfirmed: {
    en: "You're confirmed — review host notes below and keep your quote handy.",
    my: "အတည်ပြုပြီး — အိမ်ရှင်မှတ်ချက် ကြည့်ပြီး စာရင်း သိမ်းထားပါ။",
  },
  accountTripStepClosed: {
    en: "This trip is closed — your quote link stays available if we shared one.",
    my: "ဒီခရီး ပိတ်ထားပါပြီ — စာရင်းလင့် ရှိရင် ဆက်သုံးနိုင်ပါတယ်။",
  },
  accountOpenQuoteCta: { en: "Open Trip Quote", my: "ခရီးစာရင်း ဖွင့်မယ်" },
  accountContinueBookingCta: { en: "View Inquiry", my: "မေးမြန်းစာ ကြည့်မယ်" },
  accountReviewInvite: {
    en: "Share Feedback on Your Stay",
    my: "နေစရာအကြံ ပေးမယ်",
  },
  accountReviewModerationHint: {
    en: "Reviews are moderated before they appear on the listing.",
    my: "စာရင်းမှာ မပေါ်ခင် အကြံကို စစ်ပါတယ်။",
  },
  accountReviewRating: { en: "Rating (1–5)", my: "အဆင့် (၁–၅)" },
  accountReviewCountry: { en: "Country", my: "နိုင်ငံ" },
  accountReviewCountryPlaceholder: { en: "e.g. Myanmar", my: "ဥပမာ မြန်မာ" },
  accountReviewText: { en: "Your Review", my: "သင့်အကြံ" },
  accountReviewPlaceholder: {
    en: "What stood out about your homestay?",
    my: "အိမ်တည်းမှာ ဘာအထူး ကြိုက်လဲ?",
  },
  accountReviewSubmit: { en: "Submit for Moderation", my: "အကြံ ပို့မယ်" },
  accountReviewSubmitted: {
    en: "Thanks — your review is with our team for moderation.",
    my: "ကျေးဇူးတင်ပါတယ် — အကြံ စစ်ဆေးဖို့ ရောက်ပါပြီ။",
  },
  accountReviewFailed: { en: "Could Not Submit Review", my: "အကြံ မပို့နိုင်ပါ" },
  accountReviewTextRequired: {
    en: "Please write a short review.",
    my: "အကြံ အတိုလေး ရေးပေးပါ။",
  },
  tourCardNextDeparture: { en: "Next Departure", my: "နောက်ထွက်ရက်" },
  tourCardDepartureFull: { en: "Waitlist via Inquiry", my: "မေးပြီး စာရင်းဝင်" },
  accountSavedPlans: { en: "Saved AI Plans", my: "သိမ်းထားတဲ့ AI အစီအစဉ်" },
  accountEmptyPlans: {
    en: "No saved plans yet. Build one on the AI planner while signed in.",
    my: "သိမ်းထား အစီအစဉ် မရှိသေးပါ။ ဝင်ထားပြီး AI စီစဉ်ကနေ လုပ်ပါ။",
  },
  accountHostNotes: { en: "Host Itinerary Notes", my: "အိမ်ရှင် ခရီးမှတ်ချက်" },
  accountStatusNew: { en: "New", my: "အသစ်" },
  accountStatusReplied: { en: "Replied", my: "ပြန်ပြောပြီး" },
  accountStatusConfirmed: { en: "Confirmed", my: "အတည်ပြု" },
  accountStatusClosed: { en: "Closed", my: "ပိတ်ထား" },
  accountStatusCanceled: { en: "Canceled", my: "ပယ်ဖျက်" },
  accountTripFilterAll: { en: "All", my: "အားလုံး" },
  accountTripFilterUpcoming: { en: "Upcoming", my: "လာမည့်" },
  accountTripFilterPast: { en: "Past", my: "ပြီးခဲ့" },
  accountTripFilterCanceled: { en: "Canceled", my: "ပယ်ဖျက်" },
  accountTripFilterEmpty: {
    en: "No trips in this filter.",
    my: "ဒီစစ်ထုတ်မှုမှာ ခရီးမရှိပါ။",
  },
  accountTripStepCanceled: {
    en: "This inquiry was canceled. Send a new request anytime.",
    my: "ဒီမေးမြန်းစာ ပယ်ဖျက်ပြီးပါပြီ။ အသစ် ထပ်မေးနိုင်ပါတယ်။",
  },
  accountCancelTrip: { en: "Cancel Inquiry", my: "မေးမြန်းစာ ပယ်မယ်" },
  accountCancelTripConfirm: {
    en: "Cancel this inquiry? You can send a new one later.",
    my: "ဒီမေးမြန်းစာ ပယ်မလား? နောက်မှ အသစ် ပို့နိုင်ပါတယ်။",
  },
  accountCancelTripFailed: {
    en: "Could Not Cancel Inquiry",
    my: "ပယ်မရပါ",
  },
  accountDownloadReceipt: { en: "Download Receipt", my: "ငွေစာရင်း ဒေါင်း" },
  accountDownloadVisaLetter: {
    en: "Visa Support Letter",
    my: "ဗီဇာ အထောက်အထား",
  },
  accountTravelersTitle: { en: "Saved Travelers", my: "သိမ်းထားသော ခရီးသည်" },
  accountTravelersSupport: {
    en: "Store companions for faster booking forms (name, email, phone).",
    my: "မေးမြန်းစာ မြန်တင်ရန် အမည်၊ အီးမေးလ်၊ ဖုန်း သိမ်းပါ။",
  },
  accountTravelersEmpty: {
    en: "No Saved Travelers Yet.",
    my: "သိမ်းထားသော ခရီးသည် မရှိသေးပါ။",
  },
  accountTravelerAdd: { en: "Save Traveler", my: "ခရီးသည် သိမ်းမယ်" },
  accountTravelerRemove: { en: "Remove", my: "ဖျက်မယ်" },
  accountTravelerSaved: { en: "Traveler Saved", my: "ခရီးသည် သိမ်းပြီး" },
  accountPromosTitle: { en: "Promo Codes", my: "ပရိုမိုကုဒ်" },
  accountPromosSupport: {
    en: "Claim account-linked codes and apply them on Send Inquiry.",
    my: "အကောင့်နှင့် ချိတ်ထားသော ကုဒ် သိမ်းပြီး Send Inquiry မှာ သုံးပါ။",
  },
  accountPromosEmpty: {
    en: "No promo codes claimed yet.",
    my: "ပရိုမိုကုဒ် မရှိသေးပါ။",
  },
  accountPromoCodeLabel: { en: "Code", my: "ကုဒ်" },
  accountPromoClaimCta: { en: "Claim Code", my: "ကုဒ် သိမ်းမယ်" },
  accountPromoClaimed: { en: "Promo Claimed", my: "ပရိုမို သိမ်းပြီး" },
  formPromoCode: { en: "Promo Code", my: "ပရိုမိုကုဒ်" },
  formPromoCodeHint: {
    en: "Optional — use a code claimed on your account.",
    my: "ရွေးချယ်ခွင့် — အကောင့်မှာ သိမ်းထားသော ကုဒ်။",
  },
  accountAlertsTitle: { en: "Price Alerts", my: "ဈေး သတိပေး" },
  accountAlertsSupport: {
    en: "Watch saved listings from stay/tour pages. We’ll email when we can.",
    my: "နေစရာ/ခရီး စာမျက်နှာကနေ စောင့်ကြည့်ပါ — အီးမေးလ် ပို့ပေးမယ်။",
  },
  accountAlertsEmpty: {
    en: "No price alerts yet. Open a stay or tour and tap Watch Price.",
    my: "ဈေး သတိပေး မရှိသေးပါ။ နေစရာ/ခရီးမှာ Watch price နှိပ်ပါ။",
  },
  accountAlertRemove: { en: "Remove", my: "ဖျက်မယ်" },
  accountExtrasFailed: { en: "Could Not Update", my: "မပြင်နိုင်ပါ" },
  savedShareCta: { en: "Copy Share Link", my: "မျှဝေလင့် ကူးမယ်" },
  savedShareCopied: { en: "Wishlist Link Copied", my: "Wishlist လင့် ကူးပြီး" },
  savedShareFailed: { en: "Could Not Share Wishlist", my: "မျှဝေမရပါ" },
  savedShareTitle: { en: "Shared Wishlist", my: "မျှဝေထားသော စာရင်း" },
  savedShareEmpty: { en: "This List Is Empty.", my: "စာရင်း ဗလာပါ။" },
  priceAlertWatch: { en: "Watch Price", my: "ဈေး စောင့်မယ်" },
  priceAlertWatching: { en: "Watching", my: "စောင့်နေ" },
  priceAlertNeedSignIn: {
    en: "Sign In to Watch Prices",
    my: "ဈေး စောင့်ရန် ဝင်ပါ",
  },
  accountLoyaltyTitle: { en: "Loyalty Tier", my: "Loyalty အဆင့်" },
  accountLoyaltyTier: { en: "Tier", my: "အဆင့်" },
  accountMemberRate: { en: "Member Rate", my: "အဖွဲ့ဝင်ဈေး" },
  accountLifetimePoints: { en: "Lifetime Points", my: "စုစုပေါင်း ပွိုင့်" },
  accountPointsToNext: { en: "To Next Tier", my: "နောက်အဆင့်အထိ" },
  accountLoyaltyLoading: { en: "Loading Loyalty…", my: "Loyalty ဖတ်နေ…" },
  accountCreditsTitle: { en: "Refunds & Travel Credits", my: "ပြန်အမ်း နှင့် ခရီးခရက်ဒစ်" },
  accountCreditsSupport: {
    en: "Track deposit refunds and store credits after policy cancellations.",
    my: "ပယ်ဖျက်မှုအပြီး အပ်ငွေ ပြန်အမ်း/ခရက်ဒစ် ခြေရာခံပါ။",
  },
  accountCreditsEmpty: { en: "No Credits Yet.", my: "ခရက်ဒစ် မရှိသေးပါ။" },
  accountBillingTitle: { en: "Saved Cards", my: "သိမ်းထားသော ကတ်" },
  accountBillingSupport: {
    en: "Cards are stored securely with Stripe — we never see full card numbers.",
    my: "ကတ်များကို Stripe တွင် လုံခြုံစွာ သိမ်းသည် — ကတ်နံပါတ် အပြည့် မမြင်ရပါ။",
  },
  accountBillingEmpty: { en: "No Saved Cards Yet.", my: "ကတ် မရှိသေးပါ။" },
  accountBillingAdd: { en: "Add Card (Stripe)", my: "ကတ် ထည့်မယ် (Stripe)" },
  accountBillingUnavailable: {
    en: "Card payments aren’t available right now.",
    my: "လောလောဆယ် ကတ်နဲ့ ငွေပေးချေလို့ မရသေးပါ။",
  },
  stripeSaveCard: { en: "Save Card", my: "ကတ် သိမ်းမယ်" },
  stripeSaving: { en: "Saving…", my: "သိမ်းနေပါတယ်…" },
  stripeCardSaved: { en: "Card saved.", my: "ကတ် သိမ်းပြီးပါပြီ။" },
  stripeCardFailed: { en: "Could not save this card. Please try again.", my: "ဒီကတ်ကို သိမ်းမရပါ။ ထပ်စမ်းကြည့်ပါ။" },
  stripeCancel: { en: "Cancel", my: "မလုပ်တော့ပါ" },
  stripeLoading: { en: "Loading secure payment form…", my: "လုံခြုံတဲ့ ငွေပေးချေမှု form ဖွင့်နေပါတယ်…" },
  stripeLoadFailed: {
    en: "Could not load the secure payment form. Please try again.",
    my: "ငွေပေးချေမှု form ကို ဖွင့်မရပါ။ ထပ်စမ်းကြည့်ပါ။",
  },
  stripeSecureNote: { en: "Payments are processed securely by Stripe.", my: "ငွေပေးချေမှုကို Stripe က လုံခြုံစွာ ဆောင်ရွက်ပါတယ်။" },
  stripeTitle: { en: "Pay by Card", my: "ကတ်နဲ့ ပေးမယ်" },
  stripeMethodCard: { en: "Card", my: "ကတ်" },
  stripeChooseMethod: { en: "Choose How to Pay", my: "ငွေပေးချေနည်း ရွေးပါ" },
  stripePayAmount: { en: "Pay ${amount}", my: "${amount} ပေးမယ်" },
  stripePaying: { en: "Processing…", my: "ဆောင်ရွက်နေပါတယ်…" },
  stripeProcessing: {
    en: "Your payment is processing. This page will update once it’s confirmed.",
    my: "ငွေပေးချေမှုကို ဆောင်ရွက်နေပါတယ်။ အတည်ပြုပြီးရင် ဒီစာမျက်နှာမှာ ပြောင်းပြပါမယ်။",
  },
  stripeCancelled: { en: "Payment was cancelled. You can try again.", my: "ငွေပေးချေမှုကို ပယ်ဖျက်လိုက်ပါပြီ။ ပြန်စမ်းနိုင်ပါတယ်။" },
  accountPrefsTitle: { en: "Travel Preferences", my: "ခရီး ဦးစားပေး" },
  accountPrefsSupport: {
    en: "Dietary needs, accessibility, and defaults for faster inquiries.",
    my: "အစားအသောက်၊ အဆင်ပြေမှု၊ မေးမြန်းစာ မူလတန်ဖိုးများ။",
  },
  accountPrefsDietary: { en: "Dietary (comma-separated)", my: "အစားအသောက် (ကော်မာခြား)" },
  accountPrefsDietaryPlaceholder: {
    en: "vegetarian, no shellfish",
    my: "သက်သတ်လွတ်၊ ခရု မစား",
  },
  accountPrefsAccess: { en: "Accessibility (comma-separated)", my: "အဆင်ပြေမှု (ကော်မာခြား)" },
  accountPrefsAccessPlaceholder: {
    en: "step-free, elevator",
    my: "လှေကားမလို၊ ဓာတ်လှေကား",
  },
  navPrimaryAria: { en: "Primary", my: "ပင်မ လမ်းညွှန်" },
  accountPrefsNeighborhood: { en: "Preferred Neighborhood", my: "နှစ်သက်သော ရပ်ကွက်" },
  accountPrefsSave: { en: "Save Preferences", my: "ဦးစားပေး သိမ်းမယ်" },
  accountPrefsSaved: { en: "Preferences Saved", my: "ဦးစားပေး သိမ်းပြီး" },
  accountMessagesTitle: { en: "Trip Messages", my: "ခရီး စာများ" },
  accountMessagesEmpty: { en: "No Messages Yet.", my: "စာ မရှိသေးပါ။" },
  accountMessageSend: { en: "Send Message", my: "စာ ပို့မယ်" },
  accountMessagePlaceholder: {
    en: "Ask your coordinator about this trip…",
    my: "ဒီခရီးအကြောင်း မေးမြန်းပါ…",
  },
  accountRefundPending: {
    en: "Refund Pending Review",
    my: "ပြန်အမ်း စစ်ဆေးဆဲ",
  },
  recommendationsTitle: { en: "For You", my: "သင့်အတွက်" },
  recommendationsSupport: {
    en: "Picks based on your trips, saves, and recent views.",
    my: "ခရီးများ၊ သိမ်းထား၊ မကြာသေးမီ ကြည့်ချက်များအပေါ် အခြေခံ။",
  },
  recommendationsSignIn: {
    en: "Sign in for personalized picks.",
    my: "ကိုယ်ပိုင် အကြံပြုချက်များအတွက် ဝင်ပါ။",
  },
  memberPriceLabel: { en: "Member From", my: "အဖွဲ့ဝင် စ၍" },
  accountSharePlan: { en: "Copy Share Link", my: "မျှဝေလင့် ကူးမယ်" },
  accountShareCopied: { en: "Link Copied", my: "လင့် ကူးပြီး" },
  accountOpenPlan: { en: "Open Plan", my: "အစီအစဉ် ဖွင့်မယ်" },
  accountVerifyEmail: { en: "Verify Email", my: "အီးမေးလ် အတည်ပြုမယ်" },
  accountVerifySent: {
    en: "Verification email sent — check your inbox.",
    my: "အတည်ပြုအီးမေးလ် ပို့ပြီး — စာတိုက်သေတ္တာ ကြည့်ပါ။",
  },
  accountVerified: { en: "Email Verified", my: "အီးမေးလ် အတည်ပြုပြီး" },
  accountVerifyPending: {
    en: "Email Not Verified Yet.",
    my: "အီးမေးလ် အတည်မပြုရသေး။",
  },
  sharePlanTitle: { en: "Shared Trip Plan", my: "မျှဝေထားတဲ့ ခရီးအစီအစဉ်" },
  shareQuoteTitle: { en: "Your Trip Quote", my: "သင့်ခရီးစာရင်း" },
  shareQuoteFor: { en: "Prepared For", my: "အတွက် ပြင်ဆင်" },
  shareQuoteGuestNote: { en: "Your Note", my: "သင့်မှတ်ချက်" },
  shareQuoteItineraryTitle: {
    en: "Trip Itinerary",
    my: "ခရီးအစီအစဉ်",
  },
  shareQuoteCompanionLabel: {
    en: "Traveling with someone? Add their name (optional)",
    my: "အတူသွားသူ ရှိလား — အမည် ထည့်နိုင်ပါတယ် (မထည့်လည်းရ)",
  },
  shareQuoteCompanionPlaceholder: { en: "Companion's First Name", my: "အတူသွားသူ အမည်" },
  shareQuoteGreetingWithCompanion: {
    en: "Prepared For {guest} & {companion}",
    my: "{guest} နဲ့ {companion} အတွက်",
  },
  accountShareItineraryCta: {
    en: "Share with Travel Companions",
    my: "ခရီးအတူသွားသူတွေနဲ့ မျှဝေမယ်",
  },
  accountConfirmationLabel: { en: "Confirmation", my: "အတည်ပြုနံပါတ်" },
  accountDepositPaid: { en: "Deposit Paid", my: "အပ်ငွေ ပေးပြီး" },
  accountDepositPending: { en: "Deposit Due", my: "အပ်ငွေ လိုအပ်" },
  accountPayDepositCta: { en: "Pay Deposit", my: "အပ်ငွေ ပေးမယ်" },
  depositManualTitle: { en: "Pay by Bank Transfer (VietQR)", my: "ဘဏ်လွှဲနဲ့ ပေးမယ်" },
  mmqrTitle: { en: "Pay with MMQR", my: "MMQR နဲ့ ပေးမယ်" },
  mmqrScanHint: {
    en: "Scan this QR with KBZPay, Wave, AYA Pay, or another MMQR app. If you’re on the same phone, save the QR and open it from your gallery in the app.",
    my: "KBZPay၊ Wave၊ AYA Pay သို့မဟုတ် MMQR သုံးနိုင်တဲ့ app နဲ့ ဒီ QR ကို scan ဖတ်ပါ။ ဖုန်းတစ်လုံးတည်းနဲ့ဆိုရင် QR ကို သိမ်းပြီး app ထဲက gallery ကနေ ဖွင့်ပါ။",
  },
  mmqrSaveQr: { en: "Save QR", my: "QR သိမ်းမယ်" },
  mmqrRecipient: { en: "Recipient", my: "လက်ခံသူ" },
  mmqrAmount: { en: "Amount", my: "ပမာဏ" },
  mmqrReference: { en: "Booking Reference", my: "Booking ကိုးကားနံပါတ်" },
  mmqrReferenceHint: {
    en: "Put this reference in the transfer note.",
    my: "ငွေလွှဲမှတ်ချက်မှာ ဒီနံပါတ်ကို ထည့်ပါ။",
  },
  mmqrWalletFallback: { en: "Or transfer to {wallet}", my: "သို့မဟုတ် {wallet} ကို လွှဲပါ" },
  mmqrCopy: { en: "Copy", my: "ကူးမယ်" },
  mmqrCopied: { en: "Copied", my: "ကူးပြီး" },
  mmqrProofTitle: { en: "After You Pay", my: "ငွေလွှဲပြီးရင်" },
  mmqrTransactionId: { en: "Transaction ID", my: "ငွေလွှဲနံပါတ် (Transaction ID)" },
  mmqrScreenshot: { en: "Transfer Screenshot", my: "ငွေလွှဲ Screenshot" },
  mmqrChooseImage: { en: "Choose Screenshot", my: "Screenshot ရွေးမယ်" },
  mmqrSubmit: { en: "Submit Payment Proof", my: "ငွေလွှဲအထောက်အထား ပို့မယ်" },
  mmqrSubmitting: { en: "Submitting…", my: "ပို့နေပါတယ်…" },
  mmqrInvalidTransaction: {
    en: "Enter the transaction ID from your transfer receipt.",
    my: "ငွေလွှဲပြေစာထဲက transaction ID ကို ထည့်ပါ။",
  },
  mmqrInvalidImage: {
    en: "Choose a PNG, JPEG, or WebP screenshot.",
    my: "PNG၊ JPEG သို့မဟုတ် WebP screenshot ကို ရွေးပါ။",
  },
  mmqrSubmitFailed: {
    en: "Could not submit your payment proof. Please try again.",
    my: "ငွေလွှဲအထောက်အထား ပို့မရပါ။ ထပ်စမ်းကြည့်ပါ။",
  },
  mmqrReviewTitle: { en: "Payment Under Review", my: "ငွေလွှဲမှုကို စစ်ဆေးနေပါတယ်" },
  mmqrReviewHint: {
    en: "Thanks! We’ll confirm your deposit once we see the transfer in our account.",
    my: "ကျေးဇူးတင်ပါတယ်။ ကျွန်ုပ်တို့အကောင့်ထဲ ငွေဝင်တာ စစ်ပြီးရင် အပ်ငွေကို အတည်ပြုပေးပါမယ်။",
  },
  mmqrRejectedTitle: { en: "We Couldn’t Confirm This Transfer", my: "ဒီငွေလွှဲမှုကို အတည်မပြုနိုင်ပါ" },
  mmqrRejectedHint: {
    en: "Please check the details and submit your proof again.",
    my: "အချက်အလက်တွေ စစ်ပြီး အထောက်အထား ပြန်ပို့ပါ။",
  },
  depositManualHint: {
    en: "Include your confirmation or guest name in the transfer note.",
    my: "လွှဲမှတ်ချက်မှာ အတည်ပြုနံပါတ် သို့မဟုတ် အမည် ထည့်ပါ။",
  },
  depositCheckoutFailed: {
    en: "Could Not Start Card Checkout",
    my: "ကတ်ငွေပေးချေမှု မစနိုင်ပါ",
  },
  accountShareFailed: {
    en: "Could Not Create Link",
    my: "လင့် မဖန်တီးနိုင်ပါ",
  },
  accountVerifyFailed: {
    en: "Could Not Verify Email",
    my: "အီးမေးလ် အတည်မပြုနိုင်ပါ",
  },
  accountEmailFailed: {
    en: "Could Not Send Email",
    my: "အီးမေးလ် မပို့နိုင်ပါ",
  },
  accountRedeemFailed: {
    en: "Could Not Redeem",
    my: "လဲယူမှု မအောင်မြင်ပါ",
  },
  accountNoteLabel: { en: "Note", my: "မှတ်ချက်" },
  accountRedeemLedgerPrefix: { en: "Redeem", my: "လဲယူမှု" },
  accountRedeemLedgerPts: { en: "pts", my: "ပွိုင့်" },
  planShareSignIn: {
    en: "Sign in to save and share plans.",
    my: "အစီအစဉ် သိမ်းဖို့နဲ့ မျှဝေဖို့ ဝင်ပါ။",
  },
  telegramCta: { en: "Telegram", my: "Telegram" },
  footerWhatsAppLabel: { en: "WhatsApp", my: "WhatsApp" },
  authTitle: { en: "Welcome Back", my: "ပြန်လည်ကြိုဆိုပါတယ်" },
  authRegisterTitle: { en: "Create Account", my: "အကောင့်ဖွင့်မယ်" },
  authSupport: {
    en: "Sign in to sync saved stays and earn An Points on confirmed trips.",
    my: "သိမ်းထားသော နေစရာများ ချိတ်ရန်နှင့် အတည်ပြုခရီးတွင် An Points ရယူရန် အကောင့်ဝင်ပါ။",
  },
  authRegisterSupport: {
    en: "Tell us a little about you — we’ll keep stays, points, and bookings in one place.",
    my: "အမည်နှင့် ဆက်သွယ်ရန် ဖြည့်ပါ — နေစရာ၊ ပွိုင့်၊ မေးမြန်းချက်များကို တစ်နေရာတည်းတွင် ထားရှိပါမည်။",
  },
  authForgotPassword: {
    en: "Forgot Password?",
    my: "စကားဝှက် မေ့သွားလား?",
  },
  authForgotTitle: {
    en: "Reset Password",
    my: "စကားဝှက် ပြန်သတ်မှတ်မယ်",
  },
  authForgotSupport: {
    en: "Enter your account email. If it exists, we’ll send a reset link.",
    my: "အကောင့်အီးမေးလ် ထည့်ပါ။ ရှိရင် ပြန်သတ်မှတ်ရန် လင့် ပို့ပေးပါမည်။",
  },
  authForgotSubmit: {
    en: "Send Reset Link",
    my: "ပြန်သတ်မှတ် လင့် ပို့မယ်",
  },
  authForgotSent: {
    en: "If that email is registered, a reset link is on its way. Check your inbox (and spam).",
    my: "ဒီအီးမေးလ်နဲ့ အကောင့်ရှိရင် ပြန်သတ်မှတ် လင့် ပို့လိုက်ပါပြီ။ Inbox (နှင့် spam) စစ်ပါ။",
  },
  authForgotBack: {
    en: "Back to Sign In",
    my: "အကောင့်ဝင်ရန် ပြန်သွားမယ်",
  },
  authResetTitle: {
    en: "Choose a New Password",
    my: "စကားဝှက် အသစ် ရွေးပါ",
  },
  authResetSupport: {
    en: "Enter a new password for your An Việt account.",
    my: "An Việt အကောင့်အတွက် စကားဝှက် အသစ် ထည့်ပါ။",
  },
  authResetSubmit: {
    en: "Update Password",
    my: "စကားဝှက် ပြောင်းမယ်",
  },
  authResetSuccess: {
    en: "Password updated. You can sign in now.",
    my: "စကားဝှက် ပြောင်းပြီးပါပြီ။ အခု အကောင့်ဝင်နိုင်ပါပြီ။",
  },
  authResetInvalid: {
    en: "This reset link is invalid or expired. Request a new one.",
    my: "ဒီလင့် မမှန် သို့မဟုတ် သက်တမ်းကုန်ပါပြီ။ အသစ် တောင်းပါ။",
  },
  authName: { en: "Full Name", my: "အမည်" },
  authEmail: { en: "Email", my: "အီးမေးလ်" },
  authPhone: { en: "Phone (Optional)", my: "ဖုန်း (မဖြည့်လည်းရ)" },
  authPhoneHint: {
    en: "WhatsApp / mobile so hosts can reach you faster.",
    my: "အိမ်ရှင် ပိုမြန်မြန် ဆက်သွယ်နိုင်အောင် WhatsApp / မိုဘိုင်း။",
  },
  authPassword: { en: "Password", my: "စကားဝှက်" },
  authPasswordHint: {
    en: "Use 8+ characters with upper, lower, number, and a symbol.",
    my: "အနည်းဆုံး ၈ လုံး — စာလုံးကြီး/သေး၊ ဂဏန်း၊ သင်္ကေတ ပါရပါမယ်။",
  },
  authPasswordRuleLength: {
    en: "At Least 8 Characters",
    my: "အနည်းဆုံး ၈ လုံး",
  },
  authPasswordRuleLower: {
    en: "One Lowercase Letter (a–z)",
    my: "စာလုံးသေး တစ်လုံး (a–z)",
  },
  authPasswordRuleUpper: {
    en: "One Uppercase Letter (A–Z)",
    my: "စာလုံးကြီး တစ်လုံး (A–Z)",
  },
  authPasswordRuleDigit: {
    en: "One Number (0–9)",
    my: "ဂဏန်း တစ်လုံး (0–9)",
  },
  authPasswordRuleSpecial: {
    en: "One Symbol (!@#$…)",
    my: "သင်္ကေတ တစ်လုံး (!@#$…)",
  },
  authTrustLine: {
    en: "Passwords are hashed on our servers. We never email your password.",
    my: "စကားဝှက်ကို လုံခြုံအောင် သိမ်းပါတယ်။ အီးမေးလ်နဲ့ မပို့ပါ။",
  },
  accountQuoteLinkSafety: {
    en: "Only open quote or deposit links from An Việt or your email.",
    my: "စာရင်း/အပ်ငွေ လင့်ကို An Việt သို့မဟုတ် သင့်အီးမေးလ်ကနေပဲ ဖွင့်ပါ။",
  },
  authConfirmPassword: { en: "Confirm Password", my: "စကားဝှက် ထပ်ရိုက်" },
  authPasswordMismatch: {
    en: "Passwords Do Not Match.",
    my: "စကားဝှက် မတူဘူး။",
  },
  authPasswordMatch: {
    en: "Passwords Match.",
    my: "စကားဝှက် တူညီပါတယ်။",
  },
  authTermsRequired: {
    en: "Please accept the terms to create an account.",
    my: "အကောင့်ဖွင့်ဖို့ စည်းကမ်း လက်ခံပေးပါ။",
  },
  authErrNameRequired: {
    en: "Please enter your full name.",
    my: "အမည် ဖြည့်ပေးပါ။",
  },
  authErrEmailRequired: {
    en: "Please Enter Your Email.",
    my: "အီးမေးလ် ဖြည့်ပေးပါ။",
  },
  authErrEmailInvalid: {
    en: "Enter a valid email address.",
    my: "မှန်တဲ့ အီးမေးလ် ထည့်ပေးပါ။",
  },
  authErrPhoneInvalid: {
    en: "Enter a valid phone number (at least 8 digits).",
    my: "မှန်တဲ့ ဖုန်းနံပါတ် ထည့်ပေးပါ (အနည်းဆုံး ၈ လုံး)။",
  },
  authErrPasswordRequired: {
    en: "Please Enter Your Password.",
    my: "စကားဝှက် ဖြည့်ပေးပါ။",
  },
  authErrPasswordShort: {
    en: "Password must be at least 8 characters.",
    my: "စကားဝှက် အနည်းဆုံး ၈ လုံး ရှိရပါမယ်။",
  },
  authErrPasswordWeak: {
    en: "Use 8+ characters with upper, lower, number, and a symbol.",
    my: "စာလုံးကြီး/သေး၊ ဂဏန်း၊ သင်္ကေတ ပါအောင် ၈ လုံးနှင့်အထက် သုံးပါ။",
  },
  authErrConfirmRequired: {
    en: "Please Confirm Your Password.",
    my: "စကားဝှက် ထပ်အတည်ပြုပေးပါ။",
  },
  authErrInvalidCredentials: {
    en: "Incorrect Email or Password.",
    my: "အီးမေးလ် သို့မဟုတ် စကားဝှက် မှားနေတယ်။",
  },
  authErrEmailTaken: {
    en: "That email is already registered. Try signing in.",
    my: "ဒီအီးမေးလ်နဲ့ အကောင့်ရှိပြီးသား။ ဝင်ကြည့်ပါ။",
  },
  authErrGeneric: {
    en: "Something went wrong. Please try again.",
    my: "တစ်ခုခု မမှန်ဘူး။ ပြန်စမ်းပါ။",
  },
  authShowPassword: { en: "Show Password", my: "စကားဝှက်ပြမယ်" },
  authHidePassword: { en: "Hide Password", my: "စကားဝှက်ဖျောက်မယ်" },
  authClose: { en: "Close", my: "ပိတ်မယ်" },
  authTabsLabel: { en: "Account Options", my: "အကောင့်ရွေးချယ်မှု" },
  authSignIn: { en: "Sign In", my: "အကောင့်ဝင်မယ်" },
  authRegister: { en: "Create Account", my: "အကောင့်ဖွင့်မယ်" },
  authHaveAccount: { en: "Already Have an Account?", my: "အကောင့်ရှိပြီးသားလား?" },
  authNeedAccount: { en: "New Here?", my: "အသစ်လား?" },
  authSwitchRegister: { en: "Create One", my: "ဖွင့်မယ်" },
  authSwitchSignIn: { en: "Sign In", my: "အကောင့်ဝင်မယ်" },
  bookingUsePoints: { en: "Apply Approved Discount", my: "အတည်ပြုလျှော့ဈေး သုံးမယ်" },
  bookingNoRedeem: { en: "No Approved Redemption", my: "အတည်ပြုလျှော့ဈေး မရှိသေး" },
  savedTitle: { en: "Saved", my: "သိမ်းထားတာများ" },
  savedSupport: {
    en: "Stays and tours you tapped ♡ on — synced when signed in.",
    my: "♡ နှိပ်ထားတဲ့ နေစရာနဲ့ ခရီးစဉ် — ဝင်ထားရင် sync လုပ်ပါတယ်။",
  },
  savedEmpty: {
    en: "Nothing saved yet. Tap ♡ on a stay or tour to keep it here.",
    my: "မသိမ်းရသေးပါ။ နေစရာ သို့မဟုတ် ခရီးပေါ်က ♡ ကို နှိပ်ပါ။",
  },
  savedStays: { en: "Stays", my: "နေစရာ" },
  savedTours: { en: "Tours", my: "ခရီးစဉ်" },

  viewList: { en: "List", my: "စာရင်း" },
  viewMap: { en: "Map", my: "မြေပုံ" },
  showMap: { en: "Show Map", my: "မြေပုံပြမယ်" },
  showList: { en: "Show List", my: "စာရင်းပြမယ်" },
  mapLoading: { en: "Loading Map…", my: "မြေပုံ ဖွင့်နေတယ်…" },
  mapUnavailable: {
    en: "Interactive map is resting — pins listed below.",
    my: "မြေပုံ ခဏမရသေး — အောက်မှာ နေရာစာရင်း ရှိပါတယ်။",
  },
  mapUnavailableConfig: {
    en: "Map tiles not configured — browse stays by area below.",
    my: "မြေပုံ မပြင်ရသေးပါ — အောက်မှာ ဒေသအလိုက် ကြည့်ပါ။",
  },
  loadStatusWaking: {
    en: "Waking API… Loading Catalog",
    my: "ဆာဗာ နိုးနေတယ်… စာရင်း ဖွင့်နေပါတယ်",
  },

  tourRegion: { en: "Region", my: "ဒေသ" },
  tourAllRegions: { en: "All Regions", my: "ဒေသအားလုံး" },
  tourLength: { en: "Duration", my: "ကြာချိန်" },
  tourAnyLength: { en: "Any Length", my: "ကြာချိန်မရွေး" },
  tourShort: { en: "Up to 3 Days", my: "၃ ရက်အထိ" },
  tourMedium: { en: "4–5 Days", my: "၄–၅ ရက်" },
  tourLong: { en: "6+ Days", my: "၆ ရက်နဲ့အထက်" },
  tourSort: { en: "Sort", my: "စီမယ်" },
  tourSortPopular: { en: "Recommended", my: "အကြံပြု" },
  tourSortPriceLow: { en: "Price: Low–High", my: "ဈေးနည်း → များ" },
  tourSortPriceHigh: { en: "Price: High–Low", my: "ဈေးများ → နည်း" },
  tourSortShortest: { en: "Shortest Duration", my: "ရက်တို အရင်" },
  toursFound: { en: "Tours", my: "ခရီးစဉ်" },
  resetFilters: { en: "Reset Filters", my: "စစ်ထုတ်မှု ပြန်ချမယ်" },
  filters: { en: "Filters", my: "စစ်ထုတ်" },
  showTours: { en: "Show Tours", my: "ခရီးစဉ်ပြမယ်" },
  aiSearchPlaceholder: {
    en: "Try: beach family stay near airport",
    my: "ဥပမာ — ကမ်းခြေ မိသားစု နေစရာ",
  },
  aiSearchToursPlaceholder: {
    en: "Try: day tour from Da Nang",
    my: "ဥပမာ — ဒါနန်းကနေ တစ်နေ့ခရီး",
  },
  aiSearchUnderstood: { en: "Understood", my: "နားလည်ထားတာ" },
  aiSearchSearching: { en: "Reading Your Request…", my: "တောင်းဆိုချက် ဖတ်နေတယ်…" },
  aiSearchCta: { en: "Search with AI", my: "AI နဲ့ ရှာမယ်" },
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
