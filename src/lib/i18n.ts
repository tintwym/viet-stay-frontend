export type Locale = "en" | "my";

export const LOCALE_COOKIE = "anviet-locale";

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
  navHomestays: { en: "Stays", my: "တည်းခိုရာများ" },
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

  reviewsTitle: { en: "Guest reviews", my: "ဧည့်သည် သုံးသပ်ချက်များ" },
  reviewsShowing: { en: "Showing", my: "ပြသထားသည်" },
  reviewsOf: { en: "of", my: "/" },
  reviewsLabel: { en: "reviews", my: "သုံးသပ်ချက်" },
  reviewsSampleNote: {
    en: "Featured sample reviews while we collect more guest feedback.",
    my: "ဧည့်သည် သုံးသပ်ချက်များ ပိုစုဆောင်းနေစဉ် ပြသထားသော နမူနာများ ဖြစ်သည်။",
  },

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
  authTitle: { en: "Welcome back", my: "ပြန်လည်ကြိုဆိုပါတယ်" },
  authRegisterTitle: { en: "Create account", my: "အကောင့်ဖွင့်ရန်" },
  authSupport: {
    en: "Sign in to sync saved stays and earn An Points on confirmed trips.",
    my: "သိမ်းထားသည်များ ချိတ်ဆက်ရန်နှင့် confirmed ခရီးများအတွက် An Points ရရန် ဝင်ပါ။",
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
  authConfirmPassword: { en: "Confirm password", my: "စကားဝှက် ထပ်ရိုက်ရန်" },
  authPasswordMismatch: {
    en: "Passwords do not match.",
    my: "စကားဝှက်များ မတူပါ။",
  },
  authTerms: {
    en: "I agree to be contacted about my inquiries and to An Việt’s guest terms.",
    my: "မေးမြန်းမှုများအတွက် ဆက်သွယ်ခြင်းနှင့် An Việt ဧည့်သည် စည်းကမ်းများကို သဘောတူပါသည်။",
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
