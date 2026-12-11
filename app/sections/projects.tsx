"use client";

import { useRef, useState } from "react";
import { useLanguage } from "@/hooks/use-language";
import { ProjectCard } from "@/components/project-card";
import { ProjectModal } from "@/components/project-modal";
import type { Project, ProjectSlug } from "@/data/types";

export function Projects() {
  const { t } = useLanguage();
  const [selectedSlug, setSelectedSlug] = useState<ProjectSlug | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  const selectedProject =
    selectedSlug !== null
      ? t.projects.list.find((project) => project.slug === selectedSlug) ?? null
      : null;

  const openProject = (project: Project, trigger: HTMLButtonElement) => {
    triggerRef.current = trigger;
    setSelectedSlug(project.slug);
  };

  const closeProject = () => {
    setSelectedSlug(null);
    requestAnimationFrame(() => triggerRef.current?.focus());
  };

  return (
    <section id="projects" className="py-24 px-6">
      <div className="mx-auto max-w-4xl">
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight mb-3">
          {t.projects.title}
        </h2>
        <p className="mb-12 max-w-2xl text-sm leading-relaxed text-text-muted">
          {t.projects.intro}
        </p>

        <div className="grid gap-6 sm:grid-cols-2">
          {t.projects.list.map((project) => (
            <ProjectCard
              key={project.slug}
              project={project}
              viewDetails={t.projects.viewDetails}
              onOpen={openProject}
            />
          ))}

          {t.projects.list.length % 2 === 1 && (
            <div className="hidden min-h-full flex-col items-center justify-center rounded-sm border border-dashed border-border bg-surface/10 p-6 text-center sm:flex">
              <span className="text-[10px] font-medium uppercase tracking-widest text-text-muted/70">
                {t.projects.comingSoonTitle}
              </span>
              <p className="mt-3 max-w-[16rem] text-sm leading-relaxed text-text-muted">
                {t.projects.comingSoonText}
              </p>
            </div>
          )}
        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        labels={t.projects.modal}
        onDismiss={closeProject}
      />
    </section>
  );
}
