"use client";

import { Hero } from "./sections/hero";
import { About } from "./sections/about";
import { Experience } from "./sections/experience";
import { Projects } from "./sections/projects";
import { Skills } from "./sections/skills";
import { Contact } from "./sections/contact";
import { ThemeLine } from "@/components/theme-line";

export function PageContent() {
  return (
    <>
      <Hero />
      <ThemeLine className="max-w-4xl mx-auto px-6" />
      <About />
      <ThemeLine className="max-w-4xl mx-auto px-6" />
      <Experience />
      <ThemeLine className="max-w-4xl mx-auto px-6" />
      <Projects />
      <ThemeLine className="max-w-4xl mx-auto px-6" />
      <Skills />
      <ThemeLine className="max-w-4xl mx-auto px-6" />
      <Contact />
    </>
  );
}
