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
    list: {
      name: string;
      desc: string;
    }[];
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
