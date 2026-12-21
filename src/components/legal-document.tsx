"use client";

import { FadeIn } from "@/components/fade-in";

export function LegalDocument({
  sections,
  footnote,
}: {
  sections: { title: string; body: string }[];
  footnote?: string;
}) {
  return (
    <FadeIn>
      <article className="rounded-[1.75rem] border border-[var(--ink-soft)]/10 bg-white p-6 text-center shadow-[0_18px_50px_-28px_rgba(18,63,54,0.45)] sm:p-8 md:p-10">
        <div className="space-y-8 md:space-y-10">
          {sections.map((section) => (
            <section key={section.title}>
              <h2 className="font-[family-name:var(--font-display),family-name:var(--font-myanmar)] text-lg text-[var(--jade-deep)] md:text-xl">
                {section.title}
              </h2>
              <div className="mt-2.5 space-y-3 text-sm leading-relaxed text-[var(--ink-soft)] md:text-[0.9375rem]">
                {section.body.split("\n\n").map((paragraph) => (
                  <p key={paragraph.slice(0, 48)}>{paragraph}</p>
                ))}
              </div>
            </section>
          ))}
          {footnote ? (
            <p className="border-t border-[var(--jade)]/10 pt-6 text-xs text-[var(--ink-soft)]/90">
              {footnote}
            </p>
          ) : null}
        </div>
      </article>
    </FadeIn>
  );
}