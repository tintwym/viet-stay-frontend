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
  navHomestays: { en: "Stays", my: "တည်းခို" },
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
  planViewStay: { en: "View stay", my: "တည်းခိုကြည့်ရန်" },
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
    en: "Vietnam day tours plus Airbnb-style stays focused on Da Nang.",
    my: "ဗီယက်နမ်နေ့စဉ်ခရီးများနှင့် ဒါနန်းအဓိက Airbnb ပုံစံ တည်းခိုများ။",
  },
  heroCtaTours: { en: "Browse tours", my: "ခရီးစဉ်များကြည့်ရန်" },
  heroCtaHomestays: { en: "Find a Da Nang stay", my: "ဒါနန်းတည်းခိုရှာရန်" },
  featuredLabel: { en: "Routes", my: "လမ်းကြောင်းများ" },
  stayLabel: { en: "Da Nang", my: "ဒါနန်း" },
  featuredTours: { en: "Featured tours", my: "အထူးခရီးစဉ်များ" },
  featuredToursSupport: {
    en: "Clear day schedules you can follow without guesswork.",
    my: "နေ့အလိုက် ရှင်းလင်းသော အစီအစဉ်ဖြင့် လိုက်ပါနိုင်သည်။",
  },
  featuredHomestays: { en: "Stays in Da Nang", my: "ဒါနန်းရှိ တည်းခိုများ" },
  featuredHomestaysSupport: {
    en: "Search apartments, houses, and rooms by neighborhood — My Khe to Son Tra.",
    my: "ရပ်ကွက်အလိုက် တိုက်ခန်း၊ အိမ်နှင့် အခန်းများ ရှာပါ — မိုင်ခေမှ ဆွန်ထရာအထိ။",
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
  bookThisStay: { en: "Inquire about this stay", my: "ဤတည်းခိုကို မေးမြန်းရန်" },
  amenities: { en: "Amenities", my: "အဆောက်အအုံ / အဆင်ပြေမှုများ" },
  hostNotes: { en: "Host notes", my: "အိမ်ရှင်မှတ်ချက်" },
  bedrooms: { en: "bedrooms", my: "အိပ်ခန်း" },
  beds: { en: "beds", my: "အိပ်ရာ" },
  bathrooms: { en: "baths", my: "ရေချိုးခန်း" },
  reviews: { en: "reviews", my: "သုံးသပ်ချက်" },
  inquiryOnlyHint: {
    en: "Send an inquiry — we confirm availability. No payment on the site yet.",
    my: "မေးမြန်းချက်ပို့ပါ — ရရှိနိုင်မှုကို အတည်ပြုပေးမည်။ ဒီမှာ ငွေချေရန် မလိုသေးပါ။",
  },
  searchStay: { en: "Search stays", my: "တည်းခိုရှာရန်" },
  searchStayPlaceholder: {
    en: "Beach loft, river view, family villa…",
    my: "ကမ်းခြေ loft၊ မြစ်မြင်ကွင်း၊ မိသားစုဗီလာ…",
  },
  searchCta: { en: "Search", my: "ရှာရန်" },
  searching: { en: "Searching…", my: "ရှာနေသည်…" },
  staysFound: { en: "stays in Da Nang", my: "ဒါနန်းရှိ တည်းခိုများ" },
  neighborhood: { en: "Neighborhood", my: "ရပ်ကွက်" },
  anyNeighborhood: { en: "Any neighborhood", my: "ရပ်ကွက်အားလုံး" },
  filterAll: { en: "All", my: "အားလုံး" },
  filterBeach: { en: "Beach", my: "ကမ်းခြေ" },
  filterCityCenter: { en: "City center", my: "မြို့လယ်" },
  filterAirport: { en: "Near airport", my: "လေဆိပ်အနီး" },
  filterFamily: { en: "Family", my: "မိသားစု" },
  filterWifi: { en: "Wi‑Fi", my: "Wi‑Fi" },
  filterAc: { en: "A/C", my: "လေအေး" },
  toursTitle: { en: "Vietnam tours", my: "ဗီယက်နမ် ခရီးစဉ်များ" },
  toursSupport: {
    en: "Guided routes with a planner-clean day schedule.",
    my: "လမ်းညွှန်ပါ ခရီးလမ်းကြောင်းများနှင့် ရှင်းလင်းသော နေ့စဉ်အစီအစဉ်။",
  },
  homestaysTitle: { en: "Stays in Da Nang", my: "ဒါနန်းရှိ တည်းခိုများ" },
  homestaysSupport: {
    en: "Airbnb-style search for apartments, houses, and rooms across Da Nang.",
    my: "ဒါနန်းတစ်မြို့လုံးရှိ တိုက်ခန်း၊ အိမ်နှင့် အခန်းများကို Airbnb ပုံစံဖြင့် ရှာပါ။",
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
  formTypeHomestay: { en: "Da Nang stay", my: "ဒါနန်းတည်းခို" },
  formTypeBoth: { en: "Tour + stay", my: "ခရီး + တည်းခို" },
  formSelection: { en: "Tour or stay", my: "ခရီး သို့မဟုတ် တည်းခို" },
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
  emptyHomestays: {
    en: "No Da Nang stays match these filters yet.",
    my: "ဤစစ်ထုတ်ချက်နှင့် ကိုက်ညီသော ဒါနန်းတည်းခို မတွေ့သေးပါ။",
  },
  notFound: { en: "Not found", my: "မတွေ့ပါ" },
  backToTours: { en: "Back to tours", my: "ခရီးစဉ်များသို့" },
  backToHomestays: { en: "Back to stays", my: "တည်းခိုများသို့" },
  morning: { en: "Morning", my: "နံနက်" },
  afternoon: { en: "Afternoon", my: "နေ့လည်" },
  evening: { en: "Evening", my: "ညနေ" },
  footerTagline: {
    en: "An Việt — Vietnam tours and Da Nang stays, planned with a clear schedule.",
    my: "အန်ဗီယက် — ဗီယက်နမ်ခရီးများနှင့် ဒါနန်းတည်းခိုများ၊ အစီအစဉ်ရှင်းရှင်း။",
  },
  howItWorks: { en: "How it works", my: "ဘယ်လိုအလုပ်လုပ်သလဲ" },
  step1Title: { en: "Pick a tour or Da Nang stay", my: "ခရီး သို့မဟုတ် ဒါနန်းတည်းခို ရွေးပါ" },
  step1Body: {
    en: "Browse day tours across Vietnam, then search Da Nang apartments and homes.",
    my: "ဗီယက်နမ်ခရီးစဉ်များကို ကြည့်ပြီး ဒါနန်းတိုက်ခန်း/အိမ်များကို ရှာပါ။",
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
