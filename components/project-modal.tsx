"use client";

import { useEffect, useRef, type KeyboardEvent } from "react";
import { projectAssets } from "@/data/projects";
import type { Project, ProjectModalLabels } from "@/data/types";

interface ProjectModalProps {
  project: Project | null;
  labels: ProjectModalLabels;
  onDismiss: () => void;
}

export function ProjectModal({
  project,
  labels,
  onDismiss,
}: ProjectModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (project && !dialog.open) {
      dialog.showModal();
    } else if (!project && dialog.open) {
      dialog.close();
    }
  }, [project]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => onDismiss();
    dialog.addEventListener("close", handleClose);
    return () => dialog.removeEventListener("close", handleClose);
  }, [onDismiss]);

  useEffect(() => {
    if (!project) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [project]);

  const close = () => {
    dialogRef.current?.close();
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDialogElement>) => {
    if (event.key !== "Tab") return;

    const dialog = dialogRef.current;
    if (!dialog) return;

    const focusable = Array.from(
      dialog.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
      ),
    ).filter((element) => element.getClientRects().length > 0);

    if (focusable.length === 0) return;

    const first = focusable[0];
    const last = focusable[focusable.length - 1];

    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  };

  const assets = project ? projectAssets[project.slug] : null;

  return (
    <dialog
      ref={dialogRef}
      onKeyDown={handleKeyDown}
      onClick={(event) => {
        if (event.target === event.currentTarget) close();
      }}
      aria-labelledby="project-modal-title"
      className="project-dialog m-auto w-[calc(100%-1.5rem)] max-w-3xl overflow-hidden rounded-sm border border-border bg-bg p-0 text-text"
    >
      {project && assets && (
        <div className="relative">
          <button
            type="button"
            onClick={close}
            aria-label={labels.close}
            className="absolute right-4 top-4 z-20 inline-flex h-9 w-9 items-center justify-center rounded-sm border border-white/10 bg-bg/75 text-text-muted backdrop-blur-sm transition-colors hover:border-brand/40 hover:text-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/60"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.5}
              strokeLinecap="round"
              className="h-4 w-4"
            >
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>

          <div className="max-h-[90dvh] overflow-y-auto">
            <div className="relative aspect-[16/10] overflow-hidden border-b border-border bg-surface">
              <img
                src={assets.hero}
                alt={project.heroAlt}
                width={assets.heroWidth}
                height={assets.heroHeight}
                className="absolute inset-0 h-full w-full object-cover object-top"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-bg/60 via-transparent to-transparent"
              />
            </div>

            <div className="space-y-8 p-6 sm:p-8">
              <div>
                <div className="flex flex-wrap items-center gap-3">
                  <img
                    src={assets.logo}
                    alt=""
                    width={32}
                    height={32}
                    className="h-8 w-8"
                    aria-hidden="true"
                  />
                  <h2
                    id="project-modal-title"
                    className="text-2xl font-bold tracking-tight sm:text-3xl"
                  >
                    {project.name}
                  </h2>
                  <span className="inline-flex items-center gap-2 rounded-full border border-border px-3 py-1 text-[10px] font-medium uppercase tracking-widest text-text-muted">
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 rounded-full bg-emerald-400"
                    />
                    {project.status}
                  </span>
                </div>
                <p className="mt-2 text-sm text-text-muted">{project.tagline}</p>
              </div>

              <section>
                <h3 className="mb-3 text-xs font-semibold uppercase tracking-widest text-text-muted">
                  {labels.overview}
                </h3>
                <div className="space-y-3">
                  {project.overview.map((paragraph) => (
                    <p
                      key={paragraph}
                      className="text-sm leading-relaxed text-text-muted"
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>
              </section>

              <div className="grid gap-4 border-y border-border py-5 sm:grid-cols-3">
                {project.highlights.map((highlight) => (
                  <div key={highlight.label}>
                    <p className="text-lg font-semibold text-text">
                      {highlight.value}
                    </p>
                    <p className="mt-1 text-[11px] leading-relaxed text-text-muted">
                      {highlight.label}
                    </p>
                  </div>
                ))}
              </div>

              <section>
                <h3 className="mb-3 text-xs font-semibold uppercase tracking-widest text-text-muted">
                  {labels.motivation}
                </h3>
                <div className="space-y-3">
                  {project.motivation.map((paragraph) => (
                    <p
                      key={paragraph}
                      className="text-sm leading-relaxed text-text-muted"
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>
              </section>

              <section>
                <h3 className="mb-3 text-xs font-semibold uppercase tracking-widest text-text-muted">
                  {labels.challenges}
                </h3>
                <div className="space-y-4">
                  {project.challenges.map((challenge) => (
                    <div
                      key={challenge.title}
                      className="rounded-sm border border-border bg-surface/30 p-5"
                    >
                      <h4 className="text-sm font-semibold text-text">
                        {challenge.title}
                      </h4>
                      <dl className="mt-3 space-y-3 text-sm leading-relaxed">
                        <div>
                          <dt className="text-[10px] font-semibold uppercase tracking-widest text-brand">
                            {labels.problem}
                          </dt>
                          <dd className="mt-1 text-text-muted">
                            {challenge.problem}
                          </dd>
                        </div>
                        <div>
                          <dt className="text-[10px] font-semibold uppercase tracking-widest text-accent-light">
                            {labels.solution}
                          </dt>
                          <dd className="mt-1 text-text-muted">
                            {challenge.solution}
                          </dd>
                        </div>
                      </dl>
                      <div className="mt-4 flex flex-wrap gap-2">
                        {challenge.tech.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-sm border border-border px-2.5 py-1 text-[11px] text-text-muted"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              <section>
                <h3 className="mb-3 text-xs font-semibold uppercase tracking-widest text-text-muted">
                  {labels.stack}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-sm border border-border px-2.5 py-1 text-[11px] text-text-muted"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </section>

              <section>
                <h3 className="mb-3 text-xs font-semibold uppercase tracking-widest text-text-muted">
                  {labels.links}
                </h3>
                <div className="flex flex-wrap gap-3">
                  {project.links.map((link, index) => (
                    <a
                      key={link.href}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={
                        index === 0
                          ? "inline-flex items-center gap-2 rounded-sm bg-brand px-4 py-2.5 text-xs font-medium text-white transition-colors hover:bg-brand-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/60 focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
                          : "inline-flex items-center gap-2 rounded-sm border border-border px-4 py-2.5 text-xs font-medium text-text-muted transition-colors hover:border-text-muted hover:text-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/60 focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
                      }
                    >
                      {link.label}
                      <span aria-hidden="true">↗</span>
                    </a>
                  ))}
                </div>
              </section>
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}
