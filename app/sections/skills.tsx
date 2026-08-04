"use client";

import { useLanguage } from "@/hooks/use-language";

export function Skills() {
  const { t } = useLanguage();

  return (
    <section id="skills" className="py-24 px-6">
      <div className="mx-auto max-w-4xl">
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight mb-12">
          {t.skills.title}
        </h2>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {t.skills.categories.map((cat, i) => (
            <div key={i}>
              <h3 className="text-xs font-semibold tracking-widest uppercase text-text-muted mb-3">
                {cat.name}
              </h3>
              <div className="flex flex-wrap gap-2">
                {cat.items.map((skill, j) => (
                  <span
                    key={j}
                    className="text-xs px-3 py-1.5 border border-border rounded-sm text-text-muted hover:border-accent hover:text-accent-light transition-colors"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
