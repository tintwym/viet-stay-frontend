"use client";

import { CustomPolicy, useSiteConfig } from "@/components/site-config";
import { LegalDocument } from "@/components/legal-document";
import { PageContainer } from "@/components/page-container";
import { PageHero } from "@/components/page-hero";
import { useLocale } from "@/components/locale-provider";
import { privacySections } from "@/lib/legal-sections";
import { localeAlt } from "@/lib/locale-alt";

export default function PrivacyPage() {
  const { locale, copy, tx } = useLocale();
  const config = useSiteConfig();

  return (
    <>
      <PageHero
        title={tx(copy.privacyTitle)}
        support={tx(copy.privacySupport)}
        image="/images/hoi-an.jpg"
        imageAlt={localeAlt(locale, "Lantern-lit streets in Hoi An", "ဟွိုင်အန်ရှိ မီးပုံးလမ်းများ", "Phố đèn lồng ở Hội An")}
        compact
      />
      <PageContainer as="section" pull>
        <div className="mx-auto max-w-3xl">
          {config.privacyText?.trim() ? (
            <CustomPolicy text={config.privacyText} />
          ) : (
            <LegalDocument
              sections={privacySections(locale)}
              footnote={tx(copy.legalUpdated)}
            />
          )}
        </div>
      </PageContainer>
    </>
  );
}
