export const langs = ["pt", "en"] as const;
export type Lang = (typeof langs)[number];
export const isLang = (v: string): v is Lang => (langs as readonly string[]).includes(v);

export const links = {
  email: "raphaelokuyama123@gmail.com",
  linkedin: "https://www.linkedin.com/in/raphael-okuyama",
  github: "https://github.com/RaphaelOkuyama",
  repos: "https://github.com/RaphaelOkuyama?tab=repositories",
  backstage: "https://github.com/RaphaelOkuyama?tab=repositories",
  cv: "/curriculo.pdf",
};

export const sectionIds = ["inicio", "sobre", "stack", "projetos", "experiencia", "formacao", "contato"] as const;
export type SectionId = (typeof sectionIds)[number];

/** Kanji that marks each station of the river. */
export const stationKanji: Record<SectionId, string> = {
  inicio: "源",
  sobre: "人",
  stack: "石",
  projetos: "橋",
  experiencia: "流",
  formacao: "学",
  contato: "海",
};

export const nameJp = "ラファエル 信幸 芳賀 奥山";

const pt = {
  meta: {
    title: "Raphael Okuyama — Desenvolvedor Full-Stack · APIs, integrações e IA",
    description:
      "Portfólio de Raphael Nobuyuki Haga Okuyama, desenvolvedor full-stack em São Paulo focado em APIs, integrações e IA. Disponível para CLT, PJ ou freelance.",
  },
  skip: "Pular para o conteúdo",
  nav: {
    inicio: "Início",
    sobre: "Sobre",
    stack: "Tecnologias",
    projetos: "Projetos",
    experiencia: "Experiência",
    formacao: "Formação",
    contato: "Contato",
  } satisfies Record<SectionId, string>,
  navLabel: "Navegação principal",
  progressLabel: "Progresso da jornada",
  langSwitch: { label: "Read in English", short: "EN" },
  hero: {
    eyebrow: "奥山 — a montanha profunda, onde o rio nasce",
    first: "Raphael",
    last: "Okuyama",
    full: "Raphael Nobuyuki Haga Okuyama",
    role: "Desenvolvedor Full-Stack",
    focus: "APIs, integrações e IA",
    location: "São Paulo, Brasil",
    availability: "Disponível para CLT, PJ ou freelance",
    cta: "Vamos conversar",
    scroll: "Desça o rio",
  },
  about: {
    title: "Todo rio começa pequeno",
    lead:
      "Comecei como operador de caixa de supermercado. Hoje construo o back-end de uma plataforma médica que assina milhares de laudos por mês.",
    body: [
      "Sou descendente de japoneses — meu sobrenome, Okuyama, significa “montanha profunda”. Gosto da ideia de que tudo nasce de algo pequeno e silencioso e ganha força pelo caminho.",
      "Estudo Engenharia de Computação na FACENS, em Sorocaba, com conclusão prevista para dezembro de 2026.",
      "Procuro um time em que eu possa construir produtos de ponta a ponta: do modelo de dados à interface que alguém usa de verdade.",
    ],
    interestsTitle: "Fora do código",
    interests: ["Anime", "Jogos online", "Futebol"],
  },
  stack: {
    title: "Pedras do leito",
    lead: "As ferramentas que o rio poliu com o tempo.",
  },
  projects: {
    title: "Pontes",
    lead: "Cada projeto conecta duas margens: um problema real e quem precisa dele resolvido.",
    featured: "Em destaque",
    inProduction: "Em produção",
    metrics: [
      { value: "42+", label: "clínicas atendidas" },
      { value: "2.000+", label: "laudos assinados por mês" },
    ],
    all: "Ver todos os projetos no GitHub",
  },
  experience: {
    title: "Correnteza",
    lead: "Onde o rio ganhou força.",
  },
  education: {
    title: "Formação",
    degree: "Bacharelado em Engenharia de Computação",
    school: "Centro Universitário Facens — Sorocaba",
    when: "Conclusão prevista: dezembro de 2026",
    certsTitle: "Certificados",
    view: "ver certificado",
  },
  contact: {
    title: "Todo rio chega ao mar",
    lead: "Se você tem um produto para construir de ponta a ponta, vamos conversar.",
    form: {
      company: "Empresa",
      name: "Nome",
      email: "E-mail",
      message: "Mensagem",
      send: "Enviar mensagem",
      hint: "O envio abre seu aplicativo de e-mail com a mensagem pronta.",
      chars: "caracteres",
      subject: "Contato pelo portfólio",
    },
    direct: "Ou direto",
    cv: "Baixar currículo",
  },
  footer: {
    tagline: "Desenvolvedor Full-Stack — APIs, integrações e IA.",
    navTitle: "Navegar",
    moreTitle: "Mais",
    certificates: "Certificados",
    backstage: "Bastidores",
    socialTitle: "Redes",
    rights: "Todos os direitos reservados.",
    credits:
      "Montanhas e pinheiro pintados com IA (Nano Banana); texturas e pinceladas geradas por código (SVG). Fontes Shippori Mincho e Zen Kaku Gothic New sob licença SIL Open Font License.",
    top: "Voltar à nascente",
  },
};

export type Dict = typeof pt;

const en: Dict = {
  meta: {
    title: "Raphael Okuyama — Full-Stack Developer · APIs, integrations & AI",
    description:
      "Portfolio of Raphael Nobuyuki Haga Okuyama, a São Paulo full-stack developer focused on APIs, integrations and AI. Open to full-time, contract or freelance work.",
  },
  skip: "Skip to content",
  nav: {
    inicio: "Home",
    sobre: "About",
    stack: "Stack",
    projetos: "Projects",
    experiencia: "Experience",
    formacao: "Education",
    contato: "Contact",
  },
  navLabel: "Main navigation",
  progressLabel: "Journey progress",
  langSwitch: { label: "Ler em português", short: "PT" },
  hero: {
    eyebrow: "奥山 — the deep mountain, where the river begins",
    first: "Raphael",
    last: "Okuyama",
    full: "Raphael Nobuyuki Haga Okuyama",
    role: "Full-Stack Developer",
    focus: "APIs, integrations & AI",
    location: "São Paulo, Brazil",
    availability: "Open to full-time (CLT), contract (PJ) or freelance",
    cta: "Let's talk",
    scroll: "Follow the river",
  },
  about: {
    title: "Every river starts small",
    lead:
      "I started as a supermarket cashier. Today I build the back end of a medical platform that signs thousands of reports every month.",
    body: [
      "I'm of Japanese descent — my surname, Okuyama, means “deep mountain”. I like the idea that everything begins small and quiet, and gains strength along the way.",
      "I'm studying Computer Engineering at FACENS, in Sorocaba, Brazil, graduating in December 2026.",
      "I'm looking for a team where I can build products end to end: from the data model to the interface someone actually uses.",
    ],
    interestsTitle: "Away from code",
    interests: ["Anime", "Online games", "Football"],
  },
  stack: {
    title: "Riverbed stones",
    lead: "The tools the river has polished over time.",
  },
  projects: {
    title: "Bridges",
    lead: "Every project connects two banks: a real problem and the people who need it solved.",
    featured: "Featured",
    inProduction: "In production",
    metrics: [
      { value: "42+", label: "clinics served" },
      { value: "2,000+", label: "reports signed per month" },
    ],
    all: "See every project on GitHub",
  },
  experience: {
    title: "Current",
    lead: "Where the river gained strength.",
  },
  education: {
    title: "Education",
    degree: "Bachelor's in Computer Engineering",
    school: "Centro Universitário Facens — Sorocaba, Brazil",
    when: "Expected graduation: December 2026",
    certsTitle: "Certificates",
    view: "view certificate",
  },
  contact: {
    title: "Every river reaches the sea",
    lead: "If you have a product to build end to end, let's talk.",
    form: {
      company: "Company",
      name: "Name",
      email: "Email",
      message: "Message",
      send: "Send message",
      hint: "Sending opens your email app with the message ready to go.",
      chars: "characters",
      subject: "Contact from portfolio",
    },
    direct: "Or directly",
    cv: "Download résumé",
  },
  footer: {
    tagline: "Full-Stack Developer — APIs, integrations & AI.",
    navTitle: "Navigate",
    moreTitle: "More",
    certificates: "Certificates",
    backstage: "Behind the scenes",
    socialTitle: "Social",
    rights: "All rights reserved.",
    credits:
      "Mountains and pine painted with AI (Nano Banana); textures and brushstrokes generated in code (SVG). Shippori Mincho and Zen Kaku Gothic New fonts under the SIL Open Font License.",
    top: "Back to the source",
  },
};

export const dict: Record<Lang, Dict> = { pt, en };

type L = Record<Lang, string>;

export const stack: { kanji: string; title: L; items: string[] }[] = [
  { kanji: "言", title: { pt: "Linguagens", en: "Languages" }, items: ["TypeScript", "JavaScript", "Python", "SQL"] },
  {
    kanji: "画",
    title: { pt: "Front-end & 3D", en: "Front-end & 3D" },
    items: ["React", "Next.js", "Tailwind CSS", "Shadcn/ui", "Vite", "GSAP", "Three.js", "React Three Fiber", "Zustand"],
  },
  {
    kanji: "構",
    title: { pt: "Back-end & Arquitetura", en: "Back-end & Architecture" },
    items: ["Node.js", "NestJS", "Express", "Fastify", "Swagger/OpenAPI", "Stripe", "Gemini API", "Multi-tenancy"],
  },
  { kanji: "蔵", title: { pt: "Dados", en: "Data" }, items: ["PostgreSQL", "MySQL", "MongoDB", "Prisma", "Power BI"] },
  {
    kanji: "守",
    title: { pt: "Testes & Segurança", en: "Testing & Security" },
    items: ["Jest", "Vitest", "Playwright", "Supertest", "Zod", "JWT", "OAuth", "2FA/OTP", "RBAC", "Argon2", "Helmet", "Rate limiting"],
  },
  {
    kanji: "運",
    title: { pt: "DevOps & Processo", en: "DevOps & Process" },
    items: ["Docker", "Git", "GitHub Actions", "Vercel", "ESLint", "Prettier"],
  },
];

export const featuredProject = {
  name: "IMACARDIOS",
  kanji: "心",
  description: {
    pt: "Plataforma B2B de telecardiologia e telelaudos em produção. Clínicas enviam exames, cardiologistas laudam e assinam à distância — com 2FA obrigatório e dados sensíveis isolados para conformidade com a LGPD.",
    en: "A B2B telecardiology and remote-reporting platform in production. Clinics upload exams, cardiologists report and sign remotely — with mandatory 2FA and isolated sensitive data for LGPD compliance.",
  },
  stack: ["Next.js", "React", "NestJS", "Prisma", "PostgreSQL"],
  url: "https://app.imacardios.com",
};

export const projects: { name: string; num: string; description: L; stack: string[]; url: string; repo: string }[] = [
  {
    name: "PredictIQ",
    num: "二",
    description: {
      pt: "TCC na FACENS: detecta falhas em compressores de ar de trens do metrô em tempo real, com modelos ONNX validados sem vazamento de dados e um assistente de manutenção RAG via MCP rodando com LLM local.",
      en: "My FACENS capstone: real-time fault detection for metro train air compressors, with ONNX models validated without data leakage and a RAG maintenance assistant over MCP running on a local LLM.",
    },
    stack: ["Python", "FastAPI", "ONNX", "MCP", "Ollama", "Next.js", "TimescaleDB"],
    url: "https://github.com/RaphaelOkuyama/projeto-tcc",
    repo: "https://github.com/RaphaelOkuyama/projeto-tcc",
  },
  {
    name: "FIT.AI",
    num: "三",
    description: {
      pt: "Coach de treinos com IA: chat em streaming com Gemini 2.5 Flash, login Google OAuth via Better Auth e client de API tipado gerado do schema OpenAPI.",
      en: "An AI workout coach: streaming chat on Gemini 2.5 Flash, Google OAuth login via Better Auth and a typed API client generated from the OpenAPI schema.",
    },
    stack: ["Next.js", "Fastify", "Prisma", "PostgreSQL", "Gemini"],
    url: "https://gestao-de-treino-frontend.onrender.com",
    repo: "https://github.com/RaphaelOkuyama/gestao-de-treino-api",
  },
  {
    name: "Totem de Autoatendimento",
    num: "四",
    description: {
      pt: "Totem de pedidos para restaurantes com cardápio dinâmico e checkout por cartão: Stripe Checkout Session e Webhooks confirmam o pagamento de forma assíncrona.",
      en: "A self-service ordering kiosk for restaurants with a dynamic menu and card checkout: Stripe Checkout Sessions and webhooks confirm payment asynchronously.",
    },
    stack: ["Next.js", "Prisma", "PostgreSQL", "Stripe"],
    url: "https://totem-autoatendimento.vercel.app",
    repo: "https://github.com/RaphaelOkuyama/totem-autoatendimento",
  },
  {
    name: "Dungeon.exe",
    num: "五",
    description: {
      pt: "RPG incremental em que você comanda aventureiros só escrevendo código, em Python, JavaScript, Java ou C#. Os interpretadores rodam offline no navegador.",
      en: "An incremental RPG where you command adventurers only by writing code, in Python, JavaScript, Java or C#. The interpreters run offline in the browser.",
    },
    stack: ["React", "TypeScript", "Phaser", "Monaco"],
    url: "https://dungeon-exe.vercel.app",
    repo: "https://github.com/RaphaelOkuyama/dungeon-exe",
  },
  {
    name: "Aether Space Agency",
    num: "六",
    description: {
      pt: "Landing page imersiva: uma viagem 3D do Sol a Netuno guiada pela rolagem, com shaders GLSL.",
      en: "An immersive landing page: a 3D journey from the Sun to Neptune driven by scroll, with GLSL shaders.",
    },
    stack: ["React", "three.js", "GLSL", "Vite"],
    url: "https://aether-space-agency.vercel.app",
    repo: "https://github.com/RaphaelOkuyama/aether-space-agency",
  },
];

/** Shown in Formação; credentials live on Google Drive (linked from LinkedIn). */
export const certificates: { name: string; issuer: string; year: string; url?: string }[] = [
  { name: "Bootcamp — Gestão de Treinos com IA", issuer: "Full Stack Club", year: "2026", url: "https://drive.google.com/file/d/1gluZITKLl67R8j4oVN8QurlOF9EzMZXY/view" },
  { name: "Bootcamp — Self Checkout", issuer: "Full Stack Club", year: "2026", url: "https://drive.google.com/file/d/1qGPGox8LHMQvd20dD4pstXmW2VPXht_y/view" },
  { name: "Formação Fullstack JavaScript", issuer: "OneBitCode", year: "2025", url: "https://drive.google.com/file/d/1P_JxOakam_Lco3Tv2MNo66Vv5jGSCI-C/view" },
  { name: "Projeto EAD inspirado na Netflix", issuer: "OneBitCode", year: "2025", url: "https://drive.google.com/file/d/1J4_pW5k-evrK_8dXGEmkQQbfwGxRMTEU/view" },
  { name: "Curso de Next.js", issuer: "OneBitCode", year: "2025", url: "https://drive.google.com/file/d/1I7Jr9McP_IQKRmEDMO2j2A3WGVGGT77e/view" },
  { name: "SQL no Node.js e Prisma ORM", issuer: "OneBitCode", year: "2025", url: "https://drive.google.com/file/d/1X9EpEiLNA7LZc08FDdAZXLUlyt4jxBl7/view" },
  { name: "Node.js — aplicações web", issuer: "OneBitCode", year: "2025", url: "https://drive.google.com/file/d/1YBDj_Hz9bAF7C5Z9ZYs8T3DeVdFNsWi2/view" },
  { name: "Banco de Dados SQL", issuer: "OneBitCode", year: "2025", url: "https://drive.google.com/file/d/1Wob8BdSy3bIvIGk_is74AgBpmS9hNsew/view" },
  { name: "Curso de Node.js", issuer: "OneBitCode", year: "2025", url: "https://drive.google.com/file/d/1jMbrhElEAFEOHY5ph5wtRQOCDQSz74mE/view" },
  { name: "Curso de React", issuer: "OneBitCode", year: "2025", url: "https://drive.google.com/file/d/143jdZvzdgUTiT0R6_V_ZCymxu0Is5Vpt/view" },
  { name: "Inteligência Artificial: Fundamentos", issuer: "Fundação Bradesco", year: "" },
];

export const experience: {
  company: string;
  role: L;
  period: L;
  points: Record<Lang, string[]>;
  stack?: string[];
}[] = [
  {
    company: "IMACARDIOS",
    role: { pt: "Desenvolvedor Full-Stack", en: "Full-Stack Developer" },
    period: { pt: "mai/2025 — atual · freelance em paralelo", en: "May 2025 — present · freelancing alongside" },
    points: {
      pt: [
        "Construí a plataforma com um sócio, do zero à produção.",
        "2FA obrigatório para médicos e administradores.",
        "Dados sensíveis isolados para conformidade com a LGPD.",
      ],
      en: [
        "Built the platform with a partner, from zero to production.",
        "Mandatory 2FA for doctors and administrators.",
        "Sensitive data isolated for LGPD compliance.",
      ],
    },
    stack: ["NestJS", "Prisma", "PostgreSQL", "Next.js", "Swagger", "Jest"],
  },
  {
    company: "Prefeitura de Mairinque",
    role: { pt: "Estagiário de Desenvolvimento e TI", en: "Development & IT Intern — Mairinque City Hall" },
    period: { pt: "fev/2025 — atual", en: "Feb 2025 — present" },
    points: {
      pt: [
        "Automatizei a geração de contratos com Python: −70% de tempo.",
        "Reduzi os chamados GLPI em ~83%: de 60+ para menos de 10 por mês.",
        "Administração de servidores, rede e imagem Windows customizada.",
      ],
      en: [
        "Automated contract generation with Python: 70% less time.",
        "Cut GLPI tickets by ~83%: from 60+ to fewer than 10 a month.",
        "Server and network administration, plus a custom Windows image.",
      ],
    },
    stack: ["Python", "GLPI", "Windows Server"],
  },
  {
    company: "Supermercado Mairinque",
    role: { pt: "Técnico de TI e Analista de Dados", en: "IT Technician & Data Analyst" },
    period: { pt: "abr/2022 — fev/2025", en: "Apr 2022 — Feb 2025" },
    points: {
      pt: [
        "Suporte a 40+ PDVs, self-checkouts, scanners e balanças por três anos, sem interrupções críticas.",
        "Relatórios em Power BI e Excel.",
      ],
      en: [
        "Supported 40+ POS terminals, self-checkouts, scanners and scales for three years with no critical outages.",
        "Reporting in Power BI and Excel.",
      ],
    },
    stack: ["Power BI", "Excel"],
  },
];
