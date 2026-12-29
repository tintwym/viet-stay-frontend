export type TravelPhrase = {
  id: string;
  en: string;
  my: string;
  vi: string;
  /** Approximate English pronunciation of the Vietnamese line. */
  pronounce: string;
};

/** Handy phrases for guests around Đà Nẵng — with pronunciation. */
export const TRAVEL_PHRASES: TravelPhrase[] = [
  { id: "hello", en: "Hello", my: "မင်္ဂလာပါ", vi: "Xin chào", pronounce: "sin chao" },
  { id: "thanks", en: "Thank you", my: "ကျေးဇူးတင်ပါတယ်", vi: "Cảm ơn", pronounce: "kahm uhn" },
  { id: "please", en: "Please", my: "ကျေးဇူးပြု၍", vi: "Làm ơn", pronounce: "lahm uhn" },
  { id: "sorry", en: "Sorry", my: "တောင်းပန်ပါတယ်", vi: "Xin lỗi", pronounce: "sin loy" },
  { id: "yes-no", en: "Yes / No", my: "ဟုတ်ကဲ့ / မဟုတ်ပါ", vi: "Dạ / Không", pronounce: "yah / khom" },
  { id: "howmuch", en: "How much?", my: "ဘယ်လောက်လဲ?", vi: "Bao nhiêu tiền?", pronounce: "bao nyew tee-en" },
  { id: "bill", en: "The bill, please", my: "ငွေတောင်းခံလွှာ ပေးပါ", vi: "Tính tiền giúp tôi", pronounce: "ting tee-en zoop toy" },
  { id: "water", en: "Water, please", my: "ရေ ပေးပါ", vi: "Cho tôi nước", pronounce: "cho toy nuok" },
  { id: "taxi", en: "Go to this address", my: "ဤလိပ်စာသို့ သွားပါ", vi: "Đi đến địa chỉ này", pronounce: "dee den dee-a chee nai" },
  { id: "beach", en: "Which way to the beach?", my: "သဲသာပြင်ဘယ်ဘက်?", vi: "Ra biển đi đường nào?", pronounce: "ra bee-en dee duong nao" },
  { id: "help", en: "I need help", my: "အကူအညီ လိုပါတယ်", vi: "Giúp tôi với", pronounce: "zoop toy vuh-ee" },
  { id: "bye", en: "Goodbye", my: "သွားတော့မယ်", vi: "Tạm biệt", pronounce: "tahm bee-et" },
];
