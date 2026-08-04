import type { Dict } from "./types";

export const en: Dict = {
  nav: {
    about: "About",
    experience: "Experience",
    projects: "Projects",
    skills: "Skills",
    contact: "Contact",
    language: "PT",
  },
  hero: {
    greeting: "Hello, I'm",
    role: "Full Stack Software Engineer",
    tagline: "React • Angular • TypeScript • AWS",
    cta: "See my work",
    contact: "Get in touch",
  },
  about: {
    title: "About",
    paragraphs: [
      "With over 10 years of end-to-end development — the last 5 as a software engineer — I specialize in transforming complex interfaces into fluid, performant experiences using React, Angular, TypeScript, and state management best practices.",
      "I've worked across govtech, healthtech, marketing tech, and digital agencies, always seeking solutions that balance technical quality with real business impact. I'm proactive at identifying problems, researching solutions, and validating ideas before they're requested.",
    ],
  },
  experience: {
    title: "Experience",
    jobs: [
      {
        role: "Software Engineer II",
        company: "Aprova Digital (GovTech)",
        period: "Jul 2021 – May 2026",
        items: [
          "Implemented NgRx reducing backend requests by 72%",
          "Built digital signature flow from scratch",
          "Built OCR API with Flask and SQS processing PDFs in batches",
          "Maintained microfrontend with Module Federation",
          "Contributed to design system and Storybook",
        ],
      },
      {
        role: "Full Stack Developer & DevOps",
        company: "Febracis Coaching",
        period: "Sep 2019 – Jul 2021",
        items: [
          "Designed React Native app with offline-first support",
          "Built push-to-deploy CI/CD pipeline on AWS",
          "Migrated API to AWS Lambda eliminating idle costs",
          "Reduced cloud costs by 91%",
        ],
      },
      {
        role: "Full Stack Developer",
        company: "Bannet",
        period: "Jan 2019 – Sep 2019",
        items: [
          "Built React SSR app enabling expansion to 4 segments in 2 months",
          "Refactored PWA extracting reusable components",
          "Implemented Redux for complex forms",
        ],
      },
      {
        role: "Full Stack Developer",
        company: "Clínica MED",
        period: "Jul 2018 – Dec 2018",
        items: [
          "Built clinic management system in CodeIgniter 4",
          "Integrated with medical exam equipment",
        ],
      },
      {
        role: "Full Stack Developer",
        company: "Bannet",
        period: "Mar 2015 – Mar 2017",
        items: [
          "Optimized critical SQL query from unstable to <5s",
          "Built centralized distribution API with Apigility",
          "Implemented automated delivery pipeline",
        ],
      },
      {
        role: "Front-end Web Developer",
        company: "Teia Digital",
        period: "Sep 2013 – Feb 2015",
        items: [
          "Developed custom WordPress themes",
          "Created responsive, performant interfaces",
        ],
      },
    ],
  },
  projects: {
    title: "Projects",
    list: [
      {
        name: "NgRx State Optimization",
        desc: "Refactored Angular state management, reducing backend requests by 72%. Implemented cache strategies and optimized selectors to minimize redundant API calls.",
      },
      {
        name: "Microfrontend Module Federation",
        desc: "Maintained remoteEntry repo to migrate components to newer Angular versions while shell stayed on v15. Incremental migration without full rewrite.",
      },
      {
        name: "TSVECTOR Search System",
        desc: "Optimized search system migrating API to PostgreSQL with TSVECTOR. Eliminated 100% of performance complaints and reduced database costs by 80%.",
      },
      {
        name: "Digital Signature Flow",
        desc: "Developed digital signature feature with data modeling, Angular frontend and ETL for synchronization.",
      },
      {
        name: "OCR API with Flask and SQS",
        desc: "Built production OCR API processing PDFs via SQS. Batch processing for term search in document attachments.",
      },
      {
        name: "Step Functions Document Generation",
        desc: "Serverless orchestration with Step Functions for document generation and rendering with configurable templates.",
      },
    ],
  },
  skills: {
    title: "Skills",
    categories: [
      {
        name: "Frontend",
        items: ["Angular", "React", "TypeScript", "JavaScript", "HTML5", "CSS3", "SASS", "Vue.js", "Tailwind CSS"],
      },
      {
        name: "Mobile",
        items: ["React Native", "Expo", "Flutter"],
      },
      {
        name: "Backend",
        items: ["Node.js", "NestJS", "Express", "Python", "Flask", "PHP"],
      },
      {
        name: "Database",
        items: ["PostgreSQL", "MySQL", "MongoDB", "Redis"],
      },
      {
        name: "Cloud & DevOps",
        items: ["AWS (ECS, Lambda, SQS, S3, RDS)", "Docker", "CI/CD", "Linux"],
      },
      {
        name: "Testing",
        items: ["Playwright", "Jest", "Testing Library", "Jasmine"],
      },
      {
        name: "Tools",
        items: ["Git", "SCRUM", "Figma", "Prometheus", "Grafana", "Sentry"],
      },
    ],
  },
  contact: {
    title: "Contact",
    subtitle: "Let's talk? I'm available for new opportunities.",
    email: "pedromarcelodesaalves@gmail.com",
    phone: "+55 45 99859-2225",
    location: "Eusébio, CE, Brazil",
    linkedin: "linkedin.com/in/pedromdev",
    github: "github.com/pedromdev",
  },
  footer: {
    built: "Built with",
    by: "by Pedro Alves",
  },
} as const;
