export type ProjectSlug = "openoju";

export interface ProjectChallenge {
  title: string;
  problem: string;
  solution: string;
  tech: string[];
}

export interface ProjectLink {
  label: string;
  href: string;
}

export interface ProjectHighlight {
  value: string;
  label: string;
}

export interface Project {
  slug: ProjectSlug;
  name: string;
  tagline: string;
  description: string;
  status: string;
  heroAlt: string;
  overview: string[];
  motivation: string[];
  highlights: ProjectHighlight[];
  challenges: ProjectChallenge[];
  stack: string[];
  cardTech: string[];
  links: ProjectLink[];
}

export interface ProjectModalLabels {
  close: string;
  overview: string;
  motivation: string;
  challenges: string;
  stack: string;
  links: string;
  problem: string;
  solution: string;
}

export interface ProjectAsset {
  preview: string;
  previewWidth: number;
  previewHeight: number;
  hero: string;
  heroWidth: number;
  heroHeight: number;
  logo: string;
}

export interface Dict {
  nav: {
    about: string;
    experience: string;
    projects: string;
    skills: string;
    contact: string;
    language: string;
  };
  hero: {
    greeting: string;
    role: string;
    tagline: string;
    cta: string;
    contact: string;
  };
  about: {
    title: string;
    paragraphs: string[];
  };
  experience: {
    title: string;
    jobs: {
      role: string;
      company: string;
      period: string;
      items: string[];
    }[];
  };
  projects: {
    title: string;
    intro: string;
    viewDetails: string;
    comingSoonTitle: string;
    comingSoonText: string;
    modal: ProjectModalLabels;
    list: Project[];
  };
  skills: {
    title: string;
    categories: {
      name: string;
      items: string[];
    }[];
  };
  contact: {
    title: string;
    subtitle: string;
    email: string;
    phone: string;
    location: string;
    linkedin: string;
    github: string;
  };
  footer: {
    built: string;
    by: string;
  };
}
