/** Central contact seed — env overrides digits/handles for deployments. */
const seed = {
  email: "tintwaiyanmin.sg@gmail.com",
  phoneDisplay: "+84 354 896 597",
  phoneTel: "+84354896597",
  whatsapp: "84354896597",
  telegram: "anviettravel",
} as const;

const whatsappDigits =
  process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.replace(/\D/g, "") ?? seed.whatsapp;

export const CONTACT = {
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? seed.email,
  phoneDisplay: process.env.NEXT_PUBLIC_CONTACT_PHONE_DISPLAY ?? seed.phoneDisplay,
  phoneTel: process.env.NEXT_PUBLIC_CONTACT_PHONE_TEL ?? seed.phoneTel,
  whatsapp: whatsappDigits,
  telegram: process.env.NEXT_PUBLIC_TELEGRAM_HANDLE ?? seed.telegram,
} as const;
