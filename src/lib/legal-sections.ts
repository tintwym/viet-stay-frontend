import { ui, t, type Locale, type LocalizedString } from "@/lib/i18n";

type SectionKey = { title: keyof typeof ui; body: keyof typeof ui };

const termsKeys: SectionKey[] = [
  { title: "termsSecPurposeTitle", body: "termsSecPurposeBody" },
  { title: "termsSecInquiryTitle", body: "termsSecInquiryBody" },
  { title: "termsSecAccountTitle", body: "termsSecAccountBody" },
  { title: "termsSecPointsTitle", body: "termsSecPointsBody" },
  { title: "termsSecConductTitle", body: "termsSecConductBody" },
  { title: "termsSecChangesTitle", body: "termsSecChangesBody" },
];

const privacyKeys: SectionKey[] = [
  { title: "privacySecOverviewTitle", body: "privacySecOverviewBody" },
  { title: "privacySecCollectTitle", body: "privacySecCollectBody" },
  { title: "privacySecUseTitle", body: "privacySecUseBody" },
  { title: "privacySecCookiesTitle", body: "privacySecCookiesBody" },
  { title: "privacySecShareTitle", body: "privacySecShareBody" },
  { title: "privacySecChoicesTitle", body: "privacySecChoicesBody" },
  { title: "privacySecContactTitle", body: "privacySecContactBody" },
];

function resolveSections(keys: SectionKey[], locale: Locale) {
  return keys.map(({ title, body }) => ({
    title: t(ui[title] as LocalizedString, locale),
    body: t(ui[body] as LocalizedString, locale),
  }));
}

export function termsSections(locale: Locale) {
  return resolveSections(termsKeys, locale);
}

export function privacySections(locale: Locale) {
  return resolveSections(privacyKeys, locale);
}