export type TravelPhrase = {
  id: string;
  en: string;
  my: string;
  vi: string;
};

/** Handy phrases for guests around Đà Nẵng — text only. */
export const TRAVEL_PHRASES: TravelPhrase[] = [
  { id: "hello", en: "Hello", my: "မင်္ဂလာပါ", vi: "Xin chào" },
  { id: "thanks", en: "Thank you", my: "ကျေးဇူးတင်ပါတယ်", vi: "Cảm ơn" },
  { id: "please", en: "Please", my: "ကျေးဇူးပြု၍", vi: "Làm ơn" },
  { id: "sorry", en: "Sorry", my: "တောင်းပန်ပါတယ်", vi: "Xin lỗi" },
  { id: "yes-no", en: "Yes / No", my: "ဟုတ်ကဲ့ / မဟုတ်ပါ", vi: "Vâng / Không" },
  { id: "howmuch", en: "How much?", my: "ဘယ်လောက်လဲ?", vi: "Bao nhiêu tiền?" },
  { id: "bill", en: "The bill, please", my: "ငွေတောင်းခံလွှာ ပေးပါ", vi: "Tính tiền giúp em" },
  { id: "water", en: "Water, please", my: "ရေ ပေးပါ", vi: "Cho em nước" },
  { id: "taxi", en: "Go to this address", my: "ဤလိပ်စာသို့ သွားပါ", vi: "Đi đến địa chỉ này" },
  { id: "beach", en: "Which way to the beach?", my: "သဲသာပြင်ဘယ်ဘက်?", vi: "Đi biển đi đường nào?" },
  { id: "help", en: "I need help", my: "အကူအညီ လိုပါတယ်", vi: "Giúp em với" },
  { id: "bye", en: "Goodbye", my: "သွားတော့မယ်", vi: "Tạm biệt" },
];
