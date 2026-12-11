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
        role: "Senior Software Engineer",
        company: "Squid Creators",
        period: "Dec 2026 – Present",
        items: [],
      },
      {
        role: "Senior Full Stack Developer",
        company: "Grupo Portfolio · Pague Menos",
        period: "Sep 2026 – Nov 2026",
        items: [
          "Built .NET backend APIs and services with PostgreSQL for Pague Menos' CRM campaign platform",
          "Built the backoffice and public campaign page in React + TypeScript, with corporate authentication and design system integration",
          "Worked end to end — contract, database, async services, frontends, AWS, and operations — with a focus on reliability and privacy",
          "Implemented automated tests and end-to-end validation for signup, consent, and tracking flows",
        ],
      },
      {
        role: "Software Engineer",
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
    intro: "Products I build end to end.",
    viewDetails: "View details",
    comingSoonTitle: "Next projects",
    comingSoonText:
      "New personal products land here as they are ready.",
    modal: {
      close: "Close project details",
      overview: "About the project",
      motivation: "Motivation",
      challenges: "Challenges & solutions",
      stack: "Stack",
      links: "Links",
      problem: "Problem",
      solution: "Solution",
    },
    list: [
      {
        slug: "openoju",
        name: "OpenOju",
        tagline: "Open eyes on what the camera saw.",
        description:
          "Self-hosted, open-source platform to analyze motion in security camera footage and review events in a multi-organization UI.",
        status: "Open source · Apache-2.0",
        heroAlt:
          "OpenOju video detail screen with player, timeline and detected events.",
        overview: [
          "OpenOju ingests security camera footage, generates browser-friendly proxy videos and analyzes motion asynchronously. The result is a reviewable event with a midpoint thumbnail, clip, score and status — all self-hosted, with media under the operator's control.",
          "The platform is multi-organization: opaque sessions and CSRF, OIDC SSO, API keys, local permissions, S3/MinIO storage, signed webhooks, retention and LGPD/Marco Civil flows. It ships under Apache-2.0 and can be provisioned on Kubernetes across AWS, GCP, Azure or Magalu Cloud.",
        ],
        motivation: [
          "Security cameras record hours of footage, but the useful signal is rare. Finding motion events manually is slow, and market alternatives usually require sending footage to a third-party cloud. I wanted a tool that ran on my own infrastructure, with no facial recognition and clear retention and privacy controls.",
          "OpenOju started as a local single-user application and evolved into a self-hosted platform a company can operate as an internal product — from Docker Compose to multi-cloud Kubernetes. It was also a way to exercise the full engineering cycle: product, backend, frontend, video analysis, infrastructure, compliance and documentation.",
        ],
        highlights: [
          { value: "~2.4×", label: "faster VAAPI decode" },
          { value: "3", label: "documentation languages" },
          { value: "Apache-2.0", label: "open-source license" },
        ],
        challenges: [
          {
            title: "Find motion in hours of footage",
            problem:
              "Security cameras generate hours of recording, but useful signal is rare. Manual review is slow and does not scale.",
            solution:
              "An OpenCV pipeline with MOG2 and frame differencing, per-camera masks, global brightness-change suppression and temporal aggregation with hysteresis. Decoding uses VAAPI when available with a CPU fallback — about 2.4× faster in the benchmark.",
            tech: ["OpenCV", "FFmpeg", "VAAPI"],
          },
          {
            title: "Process videos without blocking the API",
            problem:
              "Video analysis is heavy and cannot compete with catalog requests.",
            solution:
              "A Postgres-backed job queue, a dedicated worker and real-time progress over SSE. A transactional outbox feeds signed webhooks with HMAC, retries and SSRF protection.",
            tech: ["FastAPI", "PostgreSQL", "SSE"],
          },
          {
            title: "Isolate organizations and protect sensitive data",
            problem:
              "The product had to serve multiple organizations without mixing media, metadata or permissions.",
            solution:
              "Opaque HttpOnly sessions with CSRF, Argon2id passwords, HMAC-SHA256 API keys and local permission groups. Every query is scoped by organization; audit and access logs complete the trail.",
            tech: ["FastAPI", "PostgreSQL", "OIDC"],
          },
          {
            title: "Run on any cloud or on-premises",
            problem:
              "Every customer has different infrastructure, and the product could not depend on a single provider.",
            solution:
              "MinIO/S3 with presigned multipart and native Azure Blob. Deployment ranges from Docker Compose to a hardened Helm chart, with Terraform stacks for AWS, GCP, Azure and Magalu plus a wizard that generates values, tfvars, a Secret and a runbook.",
            tech: ["Docker", "Kubernetes", "Helm", "Terraform", "MinIO/S3"],
          },
          {
            title: "Meet LGPD and Marco Civil requirements",
            problem:
              "Camera footage is sensitive data and requires retention, traceability and data-subject response.",
            solution:
              "Configurable retention by data type, legal hold, DSR with a public form and versioned ROPA, RIPD, DPA and subprocessor documentation in the repository.",
            tech: ["PostgreSQL", "FastAPI"],
          },
          {
            title: "Document in three languages",
            problem:
              "Documentation had to follow the product in pt-BR, English and Chinese without duplicating maintenance.",
            solution:
              "An Astro/Starlight site with 43 pages per locale, per-locale Pagefind search and screenshots generated from an isolated demo with synthetic footage. GitHub Actions deploys it to Pages.",
            tech: ["Astro", "Starlight", "Pagefind", "GitHub Actions"],
          },
        ],
        stack: [
          "Angular 22",
          "TypeScript",
          "Tailwind CSS v4",
          "FastAPI",
          "Python 3.12",
          "OpenCV",
          "FFmpeg",
          "PostgreSQL",
          "SQLAlchemy",
          "Alembic",
          "MinIO/S3",
          "OIDC",
          "Docker",
          "Kubernetes",
          "Helm",
          "Terraform",
          "GitHub Actions",
          "Astro/Starlight",
        ],
        cardTech: ["Angular", "FastAPI", "OpenCV", "PostgreSQL", "Kubernetes"],
        links: [
          {
            label: "Documentation",
            href: "https://pedromdev.github.io/openoju/",
          },
          {
            label: "GitHub",
            href: "https://github.com/pedromdev/openoju",
          },
        ],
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
