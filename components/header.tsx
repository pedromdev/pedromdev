"use client";

import { useLanguage } from "@/hooks/use-language";
import { ThemeLine } from "@/components/theme-line";

export function Header() {
  const { t, lang, toggle } = useLanguage();

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const links = [
    { label: t.nav.about, id: "about" },
    { label: t.nav.experience, id: "experience" },
    { label: t.nav.projects, id: "projects" },
    { label: t.nav.skills, id: "skills" },
    { label: t.nav.contact, id: "contact" },
  ];

  return (
    <header className="fixed top-0 inset-x-0 z-50 bg-bg/80 backdrop-blur-sm">
      <div className="mx-auto max-w-4xl px-6 h-14 flex items-center justify-between">
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="text-sm font-medium tracking-tight text-text-muted hover:text-text transition-colors"
        >
          PA
        </button>

        <nav className="hidden sm:flex items-center gap-6">
          {links.map((link) => (
            <button
              key={link.id}
              onClick={() => scrollTo(link.id)}
              className="text-sm text-text-muted hover:text-text transition-colors"
            >
              {link.label}
            </button>
          ))}
          <button
            onClick={toggle}
            className="text-xs font-medium text-brand hover:text-brand-light transition-colors border border-brand/30 hover:border-brand/60 rounded-sm px-2 py-1"
            aria-label={`Switch language to ${lang === "pt" ? "English" : "Português"}`}
          >
            {t.nav.language}
          </button>
        </nav>

        <button
          onClick={toggle}
          className="sm:hidden text-xs font-medium text-brand border border-brand/30 rounded-sm px-2 py-1"
          aria-label={`Switch language to ${lang === "pt" ? "English" : "Português"}`}
        >
          {t.nav.language}
        </button>
      </div>
      <ThemeLine />
    </header>
  );
}
