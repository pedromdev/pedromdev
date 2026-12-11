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
        role: "Engenheiro de Software Sênior",
        company: "Squid Creators",
        period: "Dez 2026 – Atual",
        items: [],
      },
      {
        role: "Desenvolvedor Full Stack Sênior",
        company: "Grupo Portfolio · Pague Menos",
        period: "Set 2026 – Nov 2026",
        items: [
          "Desenvolvi APIs e serviços backend em .NET com PostgreSQL para a plataforma de campanhas de CRM da Pague Menos",
          "Construí o backoffice e a página pública das campanhas em React + TypeScript, com autenticação corporativa e design system",
          "Atuei de ponta a ponta — contrato, banco, serviços assíncronos, frontends, AWS e operação — com foco em confiabilidade e privacidade",
          "Implementei testes automatizados e validações ponta a ponta dos fluxos de cadastro, consentimento e acompanhamento",
        ],
      },
      {
        role: "Engenheiro de Software",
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
    intro: "Produtos que desenvolvo de ponta a ponta.",
    viewDetails: "Ver detalhes",
    comingSoonTitle: "Próximos projetos",
    comingSoonText:
      "Novos produtos próprios entram aqui conforme ficam prontos.",
    modal: {
      close: "Fechar detalhes do projeto",
      overview: "Sobre o projeto",
      motivation: "Motivação",
      challenges: "Desafios e soluções",
      stack: "Stack",
      links: "Links",
      problem: "Problema",
      solution: "Solução",
    },
    list: [
      {
        slug: "openoju",
        name: "OpenOju",
        tagline: "Olhos abertos para o que a câmera viu.",
        description:
          "Plataforma self-hosted e open-source para analisar movimentação em vídeos de câmeras de segurança e revisar eventos em uma UI multi-organização.",
        status: "Open source · Apache-2.0",
        heroAlt:
          "Tela de detalhe do vídeo no OpenOju, com player, linha do tempo e eventos detectados.",
        overview: [
          "O OpenOju recebe vídeos de câmeras de segurança, gera proxies para playback no navegador e analisa movimentação de forma assíncrona. O resultado são eventos revisáveis com thumbnail no ponto médio, clipe, score e status — tudo self-hosted, com a mídia sob controle de quem opera.",
          "A plataforma é multi-organização: sessão opaca e CSRF, SSO OIDC, API keys, permissões locais, storage S3/MinIO, webhooks assinados, retenção e fluxos de LGPD/Marco Civil. É distribuída sob Apache-2.0 e provisionável em Kubernetes na AWS, GCP, Azure ou Magalu Cloud.",
        ],
        motivation: [
          "Câmeras de segurança gravam horas de vídeo, mas o sinal útil é raro. Encontrar os momentos de movimento manualmente é lento, e as alternativas de mercado normalmente exigem enviar gravações para a nuvem de terceiros. Eu queria uma ferramenta que rodasse na minha própria infraestrutura, sem reconhecimento facial e com controles claros de retenção e privacidade.",
          "O OpenOju começou como uma aplicação local single-user e evoluiu para uma plataforma self-hosted que uma empresa consiga operar como produto interno — do Docker Compose ao Kubernetes multi-cloud. Foi também uma forma de exercitar o ciclo completo de engenharia: produto, backend, frontend, análise de vídeo, infraestrutura, compliance e documentação.",
        ],
        highlights: [
          { value: "~2,4×", label: "mais rápido no decode com VAAPI" },
          { value: "3", label: "idiomas na documentação" },
          { value: "Apache-2.0", label: "licença open source" },
        ],
        challenges: [
          {
            title: "Encontrar movimento em horas de vídeo",
            problem:
              "Câmeras de segurança geram horas de gravação, mas o sinal útil é raro. Procurar manualmente é lento e não escala.",
            solution:
              "Pipeline em OpenCV com MOG2 e diferença entre frames, máscaras por perfil de câmera, supressão de mudança global de luz e agregação temporal com histerese. O decode usa VAAPI quando disponível, com fallback para CPU — cerca de 2,4× mais rápido no benchmark.",
            tech: ["OpenCV", "FFmpeg", "VAAPI"],
          },
          {
            title: "Processar vídeos sem bloquear a API",
            problem:
              "Análise de vídeo é pesada e não pode competir com as requisições do catálogo.",
            solution:
              "Fila de jobs no Postgres, worker dedicado e progresso em tempo real via SSE. O outbox transacional alimenta webhooks assinados com HMAC, retry e proteção SSRF.",
            tech: ["FastAPI", "PostgreSQL", "SSE"],
          },
          {
            title: "Isolar organizações e proteger dados sensíveis",
            problem:
              "O produto precisava servir várias organizações sem misturar mídia, metadados ou permissões.",
            solution:
              "Sessão opaca com cookie HttpOnly e CSRF, senha em Argon2id, API keys com HMAC-SHA256 e grupos de permissão locais. Todas as queries são escopadas por organização; audit logs e access logs completam a rastreabilidade.",
            tech: ["FastAPI", "PostgreSQL", "OIDC"],
          },
          {
            title: "Rodar em qualquer nuvem ou on-premise",
            problem:
              "Cada cliente tem uma infraestrutura diferente, e o produto não podia depender de um único provedor.",
            solution:
              "MinIO/S3 com multipart presigned e Azure Blob nativo. O deploy vai de Docker Compose a um chart Helm endurecido, com stacks Terraform para AWS, GCP, Azure e Magalu e um wizard que gera values, tfvars, Secret e runbook.",
            tech: ["Docker", "Kubernetes", "Helm", "Terraform", "MinIO/S3"],
          },
          {
            title: "Atender LGPD e Marco Civil",
            problem:
              "Vídeos de câmeras são dados sensíveis e exigem retenção, rastreabilidade e resposta ao titular.",
            solution:
              "Retenção configurável por tipo de dado, legal hold, DSR com formulário público e documentação de ROPA, RIPD, DPA e subprocessadores versionada no repositório.",
            tech: ["PostgreSQL", "FastAPI"],
          },
          {
            title: "Documentar em três idiomas",
            problem:
              "A documentação precisava acompanhar o produto em pt-BR, inglês e chinês sem duplicar manutenção.",
            solution:
              "Site Astro/Starlight com 43 páginas por locale, busca Pagefind segmentada e prints gerados de uma demo isolada com mídia sintética. O deploy no GitHub Pages roda no Actions.",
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
            label: "Documentação",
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
