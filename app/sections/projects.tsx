"use client";

import { useLanguage } from "@/hooks/use-language";

export function Projects() {
  const { t } = useLanguage();

  return (
    <section id="projects" className="py-24 px-6">
      <div className="mx-auto max-w-4xl">
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight mb-12">
          {t.projects.title}
        </h2>

        <div className="grid gap-6 sm:grid-cols-2">
          {t.projects.list.map((project, i) => (
            <div
              key={i}
              className="border border-border rounded-sm p-6 hover:border-brand/40 transition-colors group"
            >
              <h3 className="text-sm font-semibold text-text mb-2 group-hover:text-brand transition-colors">
                {project.name}
              </h3>
              <p className="text-sm text-text-muted leading-relaxed">
                {project.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
