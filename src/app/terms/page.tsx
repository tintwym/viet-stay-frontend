"use client";

import { LegalDocument } from "@/components/legal-document";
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
      <section className="relative z-10 mx-auto -mt-8 max-w-3xl px-4 pb-16 sm:-mt-10 sm:px-6 sm:pb-20">
        <LegalDocument
          sections={termsSections(locale)}
          footnote={tx(copy.legalUpdated)}
        />
      </section>
    </>
  );
}