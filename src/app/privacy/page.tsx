"use client";

import { LegalDocument } from "@/components/legal-document";
import { PageHero } from "@/components/page-hero";
import { useLocale } from "@/components/locale-provider";
import { privacySections } from "@/lib/legal-sections";

export default function PrivacyPage() {
  const { locale, copy, tx } = useLocale();

  return (
    <>
      <PageHero
        title={tx(copy.privacyTitle)}
        support={tx(copy.privacySupport)}
        image="/images/hoi-an.jpg"
        imageAlt="Lantern-lit streets in Hoi An"
        compact
      />
      <section className="relative z-10 mx-auto -mt-8 max-w-3xl px-4 pb-16 sm:-mt-10 sm:px-6 sm:pb-20">
        <LegalDocument
          sections={privacySections(locale)}
          footnote={tx(copy.legalUpdated)}
        />
      </section>
    </>
  );
}