"use client";

import { CustomPolicy, useSiteConfig } from "@/components/site-config";
import { LegalDocument } from "@/components/legal-document";
import { PageContainer } from "@/components/page-container";
import { PageHero } from "@/components/page-hero";
import { useLocale } from "@/components/locale-provider";
import { termsSections } from "@/lib/legal-sections";
import { localeAlt } from "@/lib/locale-alt";

export default function TermsPage() {
  const { locale, copy, tx } = useLocale();
  const config = useSiteConfig();

  return (
    <>
      <PageHero
        title={tx(copy.termsTitle)}
        support={tx(copy.termsSupport)}
        image="/images/ha-long.jpg"
        imageAlt={localeAlt(locale, "Ha Long Bay mist and limestone islets", "ဟာလောင်ပင်လယ်ကွေ့ မြူနှင့် ကျောက်တောင်ကျွန်းများ", "Sương vịnh Hạ Long và đảo đá vôi")}
        compact
      />
      <PageContainer as="section" pull>
        <div className="mx-auto max-w-3xl">
          {config.termsText?.trim() ? (
            <CustomPolicy text={config.termsText} />
          ) : (
            <LegalDocument
              sections={termsSections(locale)}
              footnote={tx(copy.legalUpdated)}
            />
          )}
          {config.cancellationText?.trim() ? (
            <div className="mt-8 space-y-4">
              <h2 className="font-[family-name:var(--font-display),family-name:var(--font-myanmar)] text-2xl text-[var(--jade-deep)]">
                {localeAlt(locale, "Cancellation policy", "ပယ်ဖျက်ခြင်းမူဝါဒ", "Chính sách hủy")}
              </h2>
              <CustomPolicy text={config.cancellationText} />
            </div>
          ) : null}
        </div>
      </PageContainer>
    </>
  );
}
