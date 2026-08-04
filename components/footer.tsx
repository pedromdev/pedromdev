"use client";

import { useLanguage } from "@/hooks/use-language";

export function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="border-t border-border">
      <div className="mx-auto max-w-4xl px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-2">
        <p className="text-sm text-text-muted">
          &copy; {new Date().getFullYear()} Pedro Alves
        </p>
        <p className="text-sm text-text-muted">
          {t.footer.built} Next.js &middot; {t.footer.by}
        </p>
      </div>
    </footer>
  );
}
