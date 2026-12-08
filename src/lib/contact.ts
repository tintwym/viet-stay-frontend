/** Central contact seed — env overrides demo digits/handles for deployments. */
const seed = {
  email: "hello@anviet.travel",
  phoneDisplay: "+84 905 112 334",
  phoneTel: "+84905112334",
  whatsapp: "84905112334",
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
