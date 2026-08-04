"use client";

import { useLanguage } from "@/hooks/use-language";

export function Hero() {
  const { t } = useLanguage();

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="min-h-screen flex flex-col justify-center px-6">
      <div className="mx-auto max-w-4xl w-full pt-14">
        <p className="text-sm text-text-muted mb-3 tracking-widest uppercase">
          {t.hero.greeting}
        </p>
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight leading-tight">
          Pedro Alves
        </h1>
        <p className="text-lg sm:text-xl text-text-muted mt-4 max-w-xl leading-relaxed">
          {t.hero.role}
        </p>
        <p className="text-sm text-brand mt-2 tracking-wide">
          {t.hero.tagline}
        </p>

        <div className="flex flex-wrap gap-4 mt-10">
          <button
            onClick={() => scrollTo("projects")}
            className="inline-flex items-center gap-2 bg-brand text-white px-6 py-3 text-sm font-medium rounded-sm hover:bg-brand-dark transition-colors"
          >
            {t.hero.cta}
            <span aria-hidden="true" className="text-base">&darr;</span>
          </button>
          <button
            onClick={() => scrollTo("contact")}
            className="inline-flex items-center gap-2 border border-border text-text-muted px-6 py-3 text-sm font-medium rounded-sm hover:border-text-muted hover:text-text transition-colors"
          >
            {t.hero.contact}
          </button>
        </div>
      </div>
    </section>
  );
}
