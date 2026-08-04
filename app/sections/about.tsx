"use client";

import { useLanguage } from "@/hooks/use-language";

export function About() {
  const { t } = useLanguage();

  return (
    <section id="about" className="py-24 px-6">
      <div className="mx-auto max-w-4xl">
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight mb-12">
          {t.about.title}
        </h2>
        <div className="space-y-4 text-base text-text-muted leading-relaxed max-w-2xl">
          {t.about.paragraphs.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
      </div>
    </section>
  );
}
