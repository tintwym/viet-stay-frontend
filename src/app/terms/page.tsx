"use client";

import { LegalDocument } from "@/components/legal-document";
import { PageContainer } from "@/components/page-container";
import { PageHero } from "@/components/page-hero";
import { useLocale } from "@/components/locale-provider";
import { termsSections } from "@/lib/legal-sections";

export default function TermsPage() {
  const { locale, copy, tx } = useLocale();

  return (
    <>
      <PageHero
        title={tx(copy.termsTitle)}
        support={tx(copy.termsSupport)}
        image="/images/ha-long.jpg"
        imageAlt="Ha Long Bay mist and limestone islets"
        compact
      />
      <PageContainer as="section" pull>
        <div className="mx-auto max-w-3xl">
          <LegalDocument
            sections={termsSections(locale)}
            footnote={tx(copy.legalUpdated)}
          />
        </div>
      </PageContainer>
    </>
  );
}
