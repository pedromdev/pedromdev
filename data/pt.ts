import type { Dict } from "./types";

export const pt: Dict = {
  nav: {
    about: "Sobre",
    experience: "Experiência",
    projects: "Projetos",
    skills: "Habilidades",
    contact: "Contato",
    language: "EN",
  },
  hero: {
    greeting: "Olá, eu sou",
    role: "Engenheiro de Software Full Stack",
    tagline: "React • Angular • TypeScript • AWS",
    cta: "Conheça meu trabalho",
    contact: "Entre em contato",
  },
  about: {
    title: "Sobre",
    paragraphs: [
      "Há mais de 10 anos no desenvolvimento de ponta a ponta, sendo os últimos 5 como engenheiro de software. Minha especialidade é transformar interfaces complexas em experiências fluidas e performáticas usando React, Angular, TypeScript e boas práticas de estado.",
      "Trabalhei em govtech, healthtech, marketing tech e agências digitais — sempre buscando soluções que equilibram qualidade técnica e impacto real no negócio. Tenho proatividade para identificar problemas, pesquisar soluções e validar ideias antes mesmo de serem demandadas.",
    ],
  },
  experience: {
    title: "Experiência",
    jobs: [
      {
        role: "Engenheiro de Software Pleno",
        company: "Aprova Digital (GovTech)",
        period: "Jul 2021 – Mai 2026",
        items: [
          "Implementei NgRx reduzindo requisições ao backend em 72%",
          "Desenvolvi fluxo de assinatura digital do zero",
          "Construí API OCR com Flask e SQS processando PDFs em lotes",
          "Mantive microfrontend com Module Federation",
          "Colaborei com design system e Storybook",
        ],
      },
      {
        role: "Desenvolvedor Full Stack & DevOps",
        company: "Febracis Coaching",
        period: "Set 2019 – Jul 2021",
        items: [
          "Desenhei aplicativo React Native com suporte offline-first",
          "Construí pipeline CI/CD push-to-deploy na AWS",
          "Migrei API para AWS Lambda eliminando custos ociosos",
          "Reduzi custos de nuvem em 91%",
        ],
      },
      {
        role: "Desenvolvedor Full Stack",
        company: "Bannet",
        period: "Jan 2019 – Set 2019",
        items: [
          "Construí app React SSR que viabilizou expansão para 4 segmentos em 2 meses",
          "Refatorei PWA extraindo componentes reutilizáveis",
          "Implementei Redux para formulários complexos",
        ],
      },
      {
        role: "Desenvolvedor Full Stack",
        company: "Clínica MED",
        period: "Jul 2018 – Dez 2018",
        items: [
          "Construí sistema de gestão clínica em CodeIgniter 4",
          "Implementei integração com equipamentos médicos",
        ],
      },
      {
        role: "Desenvolvedor Full Stack",
        company: "Bannet",
        period: "Mar 2015 – Mar 2017",
        items: [
          "Otimizei consulta SQL crítica reduzindo execução de instável para <5s",
          "Construí API de distribuição centralizada com Apigility",
          "Implementei pipeline de entrega automatizado",
        ],
      },
      {
        role: "Desenvolvedor Front-end Web",
        company: "Teia Digital",
        period: "Set 2013 – Fev 2015",
        items: [
          "Desenvolvi temas WordPress personalizados",
          "Criei interfaces responsivas e performáticas",
        ],
      },
    ],
  },
  projects: {
    title: "Projetos",
    list: [
      {
        name: "Otimização NgRx",
        desc: "Refatorei o gerenciamento de estado Angular/NgRx, reduzindo requisições ao backend em 72%. Implementei estratégias de cache e otimizei seletores para minimizar chamadas de API redundantes.",
      },
      {
        name: "Microfrontend Module Federation",
        desc: "Mantive repositório remoteEntry para migrar componentes para versões recentes do Angular enquanto o shell permanecia na v15. Migração incremental sem reescrita completa.",
      },
      {
        name: "Sistema de Busca TSVECTOR",
        desc: "Otimizei sistema de busca migrando API para PostgreSQL com TSVECTOR. Eliminei 100% das reclamações de performance e reduzi custos de banco em 80%.",
      },
      {
        name: "Fluxo de Assinatura Digital",
        desc: "Desenvolvi funcionalidade de assinatura digital com modelagem de dados, frontend Angular e ETL para sincronização.",
      },
      {
        name: "API OCR com Flask e SQS",
        desc: "Construí API OCR de produção processando PDFs via SQS. Processamento em lotes para busca de termos em anexos de processos.",
      },
      {
        name: "Geração Documentos Step Functions",
        desc: "Orquestração serverless com Step Functions para geração e renderização de documentos com templates configuráveis.",
      },
    ],
  },
  skills: {
    title: "Habilidades",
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
        name: "Banco de Dados",
        items: ["PostgreSQL", "MySQL", "MongoDB", "Redis"],
      },
      {
        name: "Cloud & DevOps",
        items: ["AWS (ECS, Lambda, SQS, S3, RDS)", "Docker", "CI/CD", "Linux"],
      },
      {
        name: "Testes",
        items: ["Playwright", "Jest", "Testing Library", "Jasmine"],
      },
      {
        name: "Ferramentas",
        items: ["Git", "SCRUM", "Figma", "Prometheus", "Grafana", "Sentry"],
      },
    ],
  },
  contact: {
    title: "Contato",
    subtitle: "Vamos conversar? Estou disponível para novas oportunidades.",
    email: "pedromarcelodesaalves@gmail.com",
    phone: "+55 45 99859-2225",
    location: "Eusébio, CE, Brasil",
    linkedin: "linkedin.com/in/pedromdev",
    github: "github.com/pedromdev",
  },
  footer: {
    built: "Construído com",
    by: "por Pedro Alves",
  },
} as const;
