"use client";

import { useLanguage } from "@/hooks/use-language";
import { ThemeLine } from "@/components/theme-line";

export function Experience() {
  const { t } = useLanguage();

  return (
    <section id="experience" className="py-24 px-6">
      <div className="mx-auto max-w-4xl">
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight mb-12">
          {t.experience.title}
        </h2>

        <div className="space-y-12">
          {t.experience.jobs.map((job, i) => (
            <div key={i}>
              <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-4 mb-3">
                <h3 className="text-base font-semibold text-text">
                  {job.role}
                </h3>
                <span className="text-sm text-text-muted">
                  &middot; {job.company}
                </span>
                <span className="text-xs text-text-muted/60 sm:ml-auto shrink-0">
                  {job.period}
                </span>
              </div>
              <ul className="space-y-1.5">
                {job.items.map((item, j) => (
                  <li key={j} className="text-sm text-text-muted pl-4 relative leading-relaxed">
                    <span className="absolute left-0 top-[0.6em] w-1 h-1 rounded-full bg-brand/60" />
                    {item}
                  </li>
                ))}
              </ul>
              {i < t.experience.jobs.length - 1 && (
                <ThemeLine className="mt-8" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
