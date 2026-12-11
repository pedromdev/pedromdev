"use client";

import { projectAssets } from "@/data/projects";
import type { Project } from "@/data/types";

interface ProjectCardProps {
  project: Project;
  viewDetails: string;
  onOpen: (project: Project, trigger: HTMLButtonElement) => void;
}

export function ProjectCard({
  project,
  viewDetails,
  onOpen,
}: ProjectCardProps) {
  const assets = projectAssets[project.slug];

  return (
    <button
      type="button"
      onClick={(event) => onOpen(project, event.currentTarget)}
      aria-haspopup="dialog"
      aria-label={`${project.name} — ${project.description} ${viewDetails}`}
      className="group flex h-full w-full flex-col overflow-hidden rounded-sm border border-border bg-surface/30 text-left transition-colors hover:border-brand/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/60 focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
    >
      <span className="relative block aspect-[4/3] overflow-hidden border-b border-border bg-bg">
        <img
          src={assets.preview}
          alt=""
          width={assets.previewWidth}
          height={assets.previewHeight}
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
        />
        <span
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-bg/70 via-transparent to-transparent"
        />
        <span className="absolute bottom-4 left-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-bg/75 px-3 py-1 text-[10px] font-medium uppercase tracking-widest text-text-muted backdrop-blur-sm">
          <span
            aria-hidden="true"
            className="h-1.5 w-1.5 rounded-full bg-emerald-400"
          />
          {project.status}
        </span>
      </span>

      <span className="flex flex-1 flex-col p-6">
        <span className="flex items-center gap-3">
          <img
            src={assets.logo}
            alt=""
            width={28}
            height={28}
            className="h-7 w-7"
            aria-hidden="true"
          />
          <span className="text-lg font-semibold tracking-tight text-text transition-colors group-hover:text-brand">
            {project.name}
          </span>
        </span>

        <span className="mt-3 block text-sm leading-relaxed text-text-muted">
          {project.description}
        </span>

        <span className="mt-5 flex flex-wrap gap-2">
          {project.cardTech.map((tech) => (
            <span
              key={tech}
              className="rounded-sm border border-border px-2.5 py-1 text-[11px] text-text-muted"
            >
              {tech}
            </span>
          ))}
        </span>

        <span className="mt-auto flex items-center gap-2 pt-6 text-xs font-medium text-brand">
          {viewDetails}
          <span
            aria-hidden="true"
            className="transition-transform group-hover:translate-x-1 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0"
          >
            &rarr;
          </span>
        </span>
      </span>
    </button>
  );
}
