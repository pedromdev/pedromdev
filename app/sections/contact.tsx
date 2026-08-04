"use client";

import { useLanguage } from "@/hooks/use-language";

export function Contact() {
  const { t } = useLanguage();

  const links = [
    { label: "Email", href: `mailto:${t.contact.email}`, value: t.contact.email },
    { label: "Phone", href: `tel:${t.contact.phone}`, value: t.contact.phone },
    { label: "LinkedIn", href: `https://${t.contact.linkedin}`, value: t.contact.linkedin },
    { label: "GitHub", href: `https://${t.contact.github}`, value: t.contact.github },
  ];

  return (
    <section id="contact" className="py-24 px-6">
      <div className="mx-auto max-w-4xl">
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight mb-3">
          {t.contact.title}
        </h2>
        <p className="text-sm text-text-muted mb-10 max-w-md leading-relaxed">
          {t.contact.subtitle}
        </p>

        <div className="flex flex-wrap gap-6">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target={link.href.startsWith("http") ? "_blank" : undefined}
              rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
              className="group"
            >
              <span className="text-xs font-semibold tracking-widest uppercase text-text-muted block mb-1">
                {link.label}
              </span>
              <span className="text-sm text-text group-hover:text-brand transition-colors">
                {link.value}
              </span>
            </a>
          ))}
        </div>
        <p className="text-xs text-text-muted/60 mt-8">
          {t.contact.location}
        </p>
      </div>
    </section>
  );
}
