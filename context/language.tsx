"use client";

import { createContext, useState, useEffect, useCallback, type ReactNode } from "react";
import { pt } from "@/data/pt";
import { en } from "@/data/en";
import type { Dict } from "@/data/types";

type Lang = "pt" | "en";

interface LanguageContextType {
  lang: Lang;
  t: Dict;
  toggle: () => void;
}

export const LanguageContext = createContext<LanguageContextType | null>(null);

function detectLanguage(): Lang {
  if (typeof window === "undefined") return "pt";
  const stored = localStorage.getItem("lang") as Lang | null;
  if (stored === "pt" || stored === "en") return stored;
  return navigator.language.startsWith("pt") ? "pt" : "en";
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>("pt");

  useEffect(() => {
    setLang(detectLanguage());
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang === "pt" ? "pt-BR" : "en";
  }, [lang]);

  const toggle = useCallback(() => {
    setLang((prev) => {
      const next = prev === "pt" ? "en" : "pt";
      localStorage.setItem("lang", next);
      return next;
    });
  }, []);

  const t = lang === "pt" ? pt : en;

  return (
    <LanguageContext value={{ lang, t, toggle }}>
      {children}
    </LanguageContext>
  );
}
