import type { LucideIcon } from "lucide-react";
import {
  Bike,
  Building2,
  Camera,
  Car,
  Coffee,
  Landmark,
  MapPinned,
  Mountain,
  Plane,
  Sailboat,
  Shirt,
  Sparkles,
  Sunrise,
  Trees,
  UtensilsCrossed,
  Waves,
} from "lucide-react";

/** Pick a Lucide icon from day / block copy (EN). */
export function itineraryIconFor(text: string): LucideIcon {
  const t = text.toLowerCase();
  if (/boat|sampan|ferry|mekong|river|sail|lagoon|bay|ha long/.test(t)) return Sailboat;
  if (/bike|cycle|cycling/.test(t)) return Bike;
  if (/cook|kitchen|food|market|cao lầu|dinner|lunch|brunch|fruit|supper|cafe|café|coffee/.test(t))
    return UtensilsCrossed;
  if (/tailor|ao dai|fitting|silk|shirt/.test(t)) return Shirt;
  if (/citadel|imperial|heritage|temple|pagoda|mausoleum|bridge|lantern|old town|hue|hoi an/.test(t))
    return Landmark;
  if (/cable|summit|hill|mountain|sapa|terrace|ba na|marble/.test(t)) return Mountain;
  if (/beach|coast|sand|my khe|non nuoc/.test(t)) return Waves;
  if (/drive|transfer|highway|road|car|pickup|drop/.test(t)) return Car;
  if (/airport|flight|arrive|depart|handoff|farewell/.test(t)) return Plane;
  if (/garden|countryside|orchard|herb|nature|forest|jungle/.test(t)) return Trees;
  if (/photo|viewpoint|viewpoint|sunrise|dusk|dawn/.test(t)) return Camera;
  if (/city|saigon|hanoi|urban|hotel/.test(t)) return Building2;
  if (/morning|breakfast/.test(t)) return Sunrise;
  if (/rest|settle|homestay|stay/.test(t)) return Coffee;
  if (/walk|orientation|stroll/.test(t)) return MapPinned;
  return Sparkles;
}

/** Soft image accent for a day — reuses existing public photos. */
export function itineraryImageFor(text: string, fallback = "/images/hoi-an.jpg"): string {
  const t = text.toLowerCase();
  if (/sapa|terrace|mountain|cable|ba na|marble/.test(t)) return "/images/sapa.jpg";
  if (/mekong|sampan|floating|orchard|cai be|cai rang/.test(t)) return "/images/mekong-boat.jpg";
  if (/ha long|bay|cruise|limestone/.test(t)) return "/images/ha-long.jpg";
  if (/beach|my khe|da nang|coast|son tra/.test(t)) return "/images/stays/da-nang-hero.jpg";
  if (/hue|citadel|imperial|perfume/.test(t)) return "/images/hoi-an-house.jpg";
  if (/hoi an|lantern|tailor|thu bon|countryside|heritage/.test(t)) return "/images/hoi-an.jpg";
  if (/homestay|garden house/.test(t)) return "/images/sapa-homestay.jpg";
  return fallback;
}

/** Strip redundant “Day N” when the UI already shows a day badge. */
export function stripDayPrefix(title: string, day: number): string {
  let next = title.trim();
  const patterns = [
    new RegExp(`^day\\s*${day}\\s*[-–—:|·.]\\s*`, "i"),
    new RegExp(`^day\\s*${day}\\s+`, "i"),
    new RegExp(`\\s*[-–—]\\s*day\\s*${day}\\s*$`, "i"),
    new RegExp(`\\s*-\\s*နေ့\\s*${day}\\s*$`, "i"),
    new RegExp(`^ngày\\s*${day}\\s*[-–—:|·.]\\s*`, "i"),
    new RegExp(`\\s*-\\s*ngày\\s*${day}\\s*$`, "i"),
  ];
  for (const pattern of patterns) {
    next = next.replace(pattern, "").trim();
  }
  return next || title.trim();
}

const FOOD_BY_REGION: {
  test: RegExp;
  tips: { en: string; my: string; vi: string }[];
}[] = [
  {
    test: /hoi an|hội an|hue|huế|central|lantern|cao lầu/,
    tips: [
      {
        en: "Try cao lầu or white rose dumplings near the Japanese Bridge, then a quiet riverfront walk.",
        my: "ဂျပန်တံတားအနီး ကောင်လော် သို့မဟုတ် အဖြူရောင် ဒမ်းပလင်း — ပြီးရင် မြစ်ကမ်း လမ်းလျှောက်။",
        vi: "Thử cao lầu hoặc bánh bao bánh vạc gần Chùa Cầu, rồi đi bộ yên bên sông.",
      },
      {
        en: "Ask the host for a Tra Que herb-garden table, or banh mi from a side-street stall.",
        my: "ထရာကွေ့ ဟင်းသီးဥယျာဉ်စားပွဲ သို့မဟုတ် လမ်းဘေး ဘန်းမီကို အိမ်ရှင်မေးပါ။",
        vi: "Nhờ chủ nhà chỉ bàn ăn ở vườn rau Trà Quế, hoặc bánh mì ở quán hẻm.",
      },
      {
        en: "Hue-style bun bo or a citadel-area cafe dinner before an early night.",
        my: "ဟွေ ဘွန်ဘို သို့မဟုတ် နန်းတော်အနီး ကော်ဖီ/ညစာ — စောစောအနားယူ။",
        vi: "Ăn bún bò kiểu Huế hoặc tối ở quán gần Đại Nội, rồi nghỉ sớm.",
      },
      {
        en: "Share a Hoi An seafood hotpot away from the busiest lantern streets.",
        my: "မီးပုံးလမ်းမကြီးက ခွာပြီး ဟွိုင်အန် ပင်လယ်စာဟော့ပေါ့ မျှစားပါ။",
        vi: "Ăn lẩu hải sản Hội An ở chỗ vắng hơn các phố đèn lồng đông nhất.",
      },
      {
        en: "Look for mi Quang and a lime soda at a Hai Chau neighborhood stall.",
        my: "ဟိုင်ချောင် ရပ်ကွက်ဆိုင်မှာ မီကွမ်နဲ့ သံပုရာဆိုဒါ စားပါ။",
        vi: "Tìm mì Quảng và soda chanh ở quán khu Hải Châu.",
      },
    ],
  },
  {
    test: /ha long|hạ long|sapa|sa pa|north/,
    tips: [
      {
        en: "Bay seafood on the junk deck, away from the pier snack stalls.",
        my: "ဆိပ်ကမ်းမုန့်ဆိုင်က ခွာပြီး လှေပေါ် ပင်လယ်စာ စားပါ။",
        vi: "Ăn hải sản trên boong thuyền, tránh các quầy ăn vặt ở bến.",
      },
      {
        en: "Look for grilled squid and a quiet drink after the kayak session.",
        my: "ကယပ်ပြီးရင် ပြည်ကြီးကင်နဲ့ အေးဆေးအချိုရည် ရှာပါ။",
        vi: "Sau khi chèo kayak, tìm mực nướng và một ly nước yên.",
      },
      {
        en: "In Sa Pa, try mountain herbs, smoked pork, and a family homestay table.",
        my: "ဆာပါမှာ တောင်ပေါ်ဟင်းသီး၊ ဝက်အရိုက်၊ နေအိမ်စားပွဲ စမ်းပါ။",
        vi: "Ở Sa Pa, thử rau rừng, thịt lợn hun khói và bữa cơm nhà tại homestay.",
      },
      {
        en: "Share a hotpot in Sa Pa town before the mountain night turns cold.",
        my: "တောင်ညအေးမလာခင် ဆာပါမြို့မှာ ဟော့ပေါ့ မျှစားပါ။",
        vi: "Ăn lẩu ở thị trấn Sa Pa trước khi đêm núi trở lạnh.",
      },
      {
        en: "Finish with My Khe grilled seafood once you reach Da Nang.",
        my: "ဒါနန်းရောက်ရင် မီခေ ပင်လယ်စာကင်နဲ့ ပိတ်ပါ။",
        vi: "Khi tới Đà Nẵng, kết thúc bằng hải sản nướng ở Mỹ Khê.",
      },
    ],
  },
  {
    test: /mekong|delta|cai be|cai rang/,
    tips: [
      {
        en: "Riverside fruit plate or elephant-ear fish at a homestay table — keep dinner early.",
        my: "မြစ်ကမ်း သစ်သီးပန်းကန် သို့မဟုတ် နေအိမ် စားပွဲက ဆင်နားငါး — ညစာ စောစော။",
        vi: "Ăn đĩa trái cây bên sông hoặc cá tai tượng ở bàn homestay — nên ăn tối sớm.",
      },
      {
        en: "Try banh xeo and coconut candy from a canal-side kitchen.",
        my: "တူးမြောင်းဘေး မီးဖိုချောင်က ဘန်းရှဲနဲ့ အုန်းချို စမ်းပါ။",
        vi: "Thử bánh xèo và kẹo dừa từ bếp bên kênh.",
      },
      {
        en: "Ask for grilled snakehead with rice paper and a lime dip.",
        my: "ငါးရံ့ကင်၊ ထမင်းချပ်၊ သံပုရာဆော့စ် မေးပါ။",
        vi: "Gọi cá lóc nướng cuốn bánh tráng, chấm nước chanh.",
      },
      {
        en: "Share a hotpot of local greens and river fish with the host family.",
        my: "အိမ်ရှင်မိသားစုနဲ့ ဒေသဟင်းသီးနဲ့ မြစ်ငါး ဟော့ပေါ့ မျှစားပါ။",
        vi: "Ăn lẩu rau địa phương và cá sông cùng gia đình chủ nhà.",
      },
      {
        en: "Look for pomelo salad and a quiet riverside dessert stall.",
        my: "ကျွဲကောသီးသုပ်နဲ့ မြစ်ကမ်း အချိုဆိုင် ရှာပါ။",
        vi: "Tìm gỏi bưởi và quán chè yên bên sông.",
      },
    ],
  },
  {
    test: /da nang|đà nẵng|my khe|beach|son tra/,
    tips: [
      {
        en: "My Khe grilled seafood or mi Quang near Hai Chau — grab early.",
        my: "မီခေ ပင်လယ်စာကင် သို့မဟုတ် ဟိုင်ချောင် မီကွမ် — စောစောသွားပါ။",
        vi: "Hải sản nướng Mỹ Khê hoặc mì Quảng gần Hải Châu — nên đi sớm.",
      },
      {
        en: "Try banh mi and a salt coffee on a quieter An Thuong side street.",
        my: "အန်ထွောင် လမ်းငယ်မှာ ဘန်းမီနဲ့ ဆားကော်ဖီ စမ်းပါ။",
        vi: "Thử bánh mì và cà phê muối ở một hẻm yên hơn tại An Thượng.",
      },
      {
        en: "Look for bun cha ca and a Han River evening walk after dinner.",
        my: "ညစာပြီး ဘွန်းချက်ကာနဲ့ ဟန်မြစ် လမ်းလျှောက်ပါ။",
        vi: "Ăn bún chả cá, rồi đi bộ bên sông Hàn sau bữa tối.",
      },
      {
        en: "Ask the host for a Son Tra seafood spot away from the night market.",
        my: "ညဈေးက ခွာပြီး ဆွန်ထရာ ပင်လယ်စာဆိုင်ကို အိမ်ရှင်မေးပါ။",
        vi: "Nhờ chủ nhà chỉ quán hải sản Sơn Trà, tránh chợ đêm đông.",
      },
      {
        en: "Share banh xeo and fresh rolls at a local family kitchen.",
        my: "ဒေသမိသားစုမီးဖိုချောင်မှာ ဘန်းရှဲနဲ့ လိပ်စား မျှစားပါ။",
        vi: "Ăn bánh xèo và cuốn tươi ở bếp gia đình địa phương.",
      },
    ],
  },
];

const FOOD_FALLBACK = [
  {
    en: "Ask the host for a neighborhood favorite — pho, fresh rolls, and a local coffee.",
    my: "ရပ်ကွက်အကြိုက်ဆိုင်ကို အိမ်ရှင်မေးပါ — ဖို၊ လိပ်စား၊ ဒေသကော်ဖီ။",
    vi: "Nhờ chủ nhà chỉ quán quen trong khu — phở, cuốn tươi và cà phê địa phương.",
  },
  {
    en: "Try a side-street bun stall and skip the busiest tourist menus.",
    my: "လမ်းငယ် ဘွန်းဆိုင် စမ်းပြီး ခရီးသွားမီနူးအကျော်တွေ ရှောင်ပါ။",
    vi: "Thử quán bún trong hẻm và bỏ qua thực đơn du lịch đông nhất.",
  },
  {
    en: "Look for grilled seafood and herbs close to where you sleep.",
    my: "အိပ်မယ့်နေရာနားမှာ ပင်လယ်စာကင်နဲ့ ဟင်းသီး ရှာပါ။",
    vi: "Tìm hải sản nướng và rau thơm gần chỗ bạn ở.",
  },
];

export function foodTipFor(
  context: string,
  day = 1,
): { en: string; my: string; vi: string } {
  const t = context.toLowerCase();
  for (const row of FOOD_BY_REGION) {
    if (row.test.test(t)) {
      return row.tips[Math.abs(day - 1) % row.tips.length];
    }
  }
  return FOOD_FALLBACK[Math.abs(day - 1) % FOOD_FALLBACK.length];
}
