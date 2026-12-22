export const langs = ["pt", "en"] as const;
export type Lang = (typeof langs)[number];
export const isLang = (v: string): v is Lang => (langs as readonly string[]).includes(v);

export const links = {
  email: "raphaelokuyama123@gmail.com",
  whatsapp: "https://wa.me/5511992117230",
  linkedin: "https://www.linkedin.com/in/raphael-okuyama",
  github: "https://github.com/RaphaelOkuyama",
  repos: "https://github.com/RaphaelOkuyama?tab=repositories",
  cv: { pt: "/curriculo.pdf", en: "/resume.pdf" } satisfies Record<Lang, string>,
};

export const sectionIds = ["inicio", "projetos", "experiencia", "sobre", "stack", "formacao", "contato"] as const;
export type SectionId = (typeof sectionIds)[number];

/** Kanji that marks each station of the river. */
export const stationKanji: Record<SectionId, string> = {
  inicio: "源",
  projetos: "橋",
  experiencia: "流",
  sobre: "人",
  stack: "石",
  formacao: "学",
  contato: "海",
};

export const nameJp = "ラファエル 信幸 芳賀 奥山";

const pt = {
  meta: {
    title: "Raphael Okuyama | Desenvolvedor Full-Stack em São Paulo",
    description:
      "Desenvolvo, em dupla, a plataforma de telecardiologia usada por 53 clínicas. TypeScript, Next.js, NestJS, PostgreSQL e Python. Disponível para CLT, PJ ou freelance.",
  },
  skip: "Pular para o conteúdo",
  nav: {
    inicio: "Início",
    projetos: "Projetos",
    experiencia: "Experiência",
    sobre: "Sobre",
    stack: "Tecnologias",
    formacao: "Formação",
    contato: "Contato",
  } satisfies Record<SectionId, string>,
  navLabel: "Navegação principal",
  menu: "Menu",
  close: "Fechar",
  langSwitch: "Read in English",
  hero: {
    eyebrow: "奥山 · a montanha profunda, onde o rio nasce",
    first: "Raphael",
    last: "Okuyama",
    full: "Raphael Nobuyuki Haga Okuyama",
    role: "Desenvolvedor Full-Stack",
    proof: "Desenvolvo, em dupla, a plataforma de telecardiologia usada por 53 clínicas, com mais de 5.000 laudos por mês.",
    location: "São Paulo, Brasil",
    availability: "Disponível para CLT, PJ ou freelance",
    cta: "Ver projetos",
    scroll: "Desça o rio",
  },
  projects: {
    title: "Projetos",
    lead: "Um produto em produção, um jogo que roda no navegador e um TCC com dados reais de metrô.",
    problem: "Problema",
    part: "Minha parte",
    decision: "Decisão técnica",
    others: "Também construí",
    all: "Ver todos no GitHub",
    more: "Ver detalhes",
    less: "Ver menos",
    play: "Reproduzir vídeo",
    pause: "Pausar vídeo",
  },
  experience: {
    title: "Experiência",
    lead: "Mais de 4 anos em TI, do suporte a um produto em produção.",
  },
  about: {
    title: "Todo rio começa pequeno",
    lead: "Comecei como padeiro e operador de caixa de supermercado. Cerca de um ano depois, fui promovido à TI. Hoje desenvolvo a plataforma médica que 53 clínicas usam.",
    body: [
      "Sou descendente de japoneses. Meu sobrenome, Okuyama, significa “montanha profunda”: é dela que nasce o rio deste site.",
      "Procuro um time em que eu possa construir produtos de ponta a ponta, do modelo de dados à interface que alguém usa de verdade.",
    ],
    interestsTitle: "Fora do código",
    interests: ["Anime", "Jogos online", "Futebol"],
  },
  stack: {
    title: "Tecnologias",
    lead: "O que uso nos projetos desta página.",
  },
  education: {
    title: "Formação",
    degree: "Bacharelado em Engenharia de Computação",
    school: "Centro Universitário Facens, Sorocaba",
    when: "Concluído em dezembro de 2026",
    languages: "Português nativo, inglês intermediário (B1)",
    certsTitle: "Certificados",
    view: "ver certificado",
    more: "Ver os outros no LinkedIn",
  },
  contact: {
    title: "Todo rio chega ao mar",
    lead: "Procuro vaga CLT, PJ ou projeto freelance, presencial, híbrido ou remoto. Escreva direto para mim.",
    write: "Escrever e-mail",
    copy: "Copiar e-mail",
    copied: "E-mail copiado",
    cv: "Baixar currículo",
  },
  footer: {
    navTitle: "Navegar",
    rights: "Todos os direitos reservados.",
    credits:
      "Paisagens pintadas com IA (Nano Banana); pinceladas e texturas geradas por código. Fontes Shippori Mincho e Zen Kaku Gothic New sob licença SIL Open Font License.",
    top: "Voltar à nascente",
  },
};

export type Dict = typeof pt;

const en: Dict = {
  meta: {
    title: "Raphael Okuyama | Full-Stack Developer in São Paulo",
    description:
      "In a team of two, I build the telecardiology platform used by 53 clinics. TypeScript, Next.js, NestJS, PostgreSQL and Python. Open to full-time, contract or freelance work.",
  },
  skip: "Skip to content",
  nav: {
    inicio: "Home",
    projetos: "Projects",
    experiencia: "Experience",
    sobre: "About",
    stack: "Stack",
    formacao: "Education",
    contato: "Contact",
  },
  navLabel: "Main navigation",
  menu: "Menu",
  close: "Close",
  langSwitch: "Ler em português",
  hero: {
    eyebrow: "奥山 · the deep mountain, where the river begins",
    first: "Raphael",
    last: "Okuyama",
    full: "Raphael Nobuyuki Haga Okuyama",
    role: "Full-Stack Developer",
    proof: "In a team of two, I build the telecardiology platform used by 53 clinics, with more than 5,000 reports a month.",
    location: "São Paulo, Brazil",
    availability: "Open to full-time, contract or freelance",
    cta: "View projects",
    scroll: "Follow the river",
  },
  projects: {
    title: "Projects",
    lead: "A product in production, a game that runs in the browser and a capstone on real metro data.",
    problem: "Problem",
    part: "My part",
    decision: "Technical decision",
    others: "I also built",
    all: "See everything on GitHub",
    more: "See details",
    less: "See less",
    play: "Play video",
    pause: "Pause video",
  },
  experience: {
    title: "Experience",
    lead: "More than 4 years in IT, from support to a product in production.",
  },
  about: {
    title: "Every river starts small",
    lead: "I started as a supermarket baker and cashier. About a year later I was promoted to IT. Today I build the medical platform 53 clinics rely on.",
    body: [
      "I'm of Japanese descent. My surname, Okuyama, means “deep mountain”: that is where the river on this site begins.",
      "I'm looking for a team where I can build products end to end, from the data model to the interface someone actually uses.",
    ],
    interestsTitle: "Away from code",
    interests: ["Anime", "Online games", "Football"],
  },
  stack: {
    title: "Stack",
    lead: "What I use in the projects on this page.",
  },
  education: {
    title: "Education",
    degree: "Bachelor's in Computer Engineering",
    school: "Centro Universitário Facens, Sorocaba, Brazil",
    when: "Graduated in December 2026",
    languages: "Native Portuguese, intermediate English (B1)",
    certsTitle: "Certificates",
    view: "view certificate",
    more: "See the others on LinkedIn",
  },
  contact: {
    title: "Every river reaches the sea",
    lead: "I'm looking for full-time, contract or freelance work, on-site, hybrid or remote. Write to me directly.",
    write: "Write an email",
    copy: "Copy email",
    copied: "Email copied",
    cv: "Download résumé",
  },
  footer: {
    navTitle: "Navigate",
    rights: "All rights reserved.",
    credits:
      "Landscapes painted with AI (Nano Banana); brushstrokes and textures generated in code. Shippori Mincho and Zen Kaku Gothic New fonts under the SIL Open Font License.",
    top: "Back to the source",
  },
};

export const dict: Record<Lang, Dict> = { pt, en };

type L = Record<Lang, string>;
type Link = { label: L; url: string };

export const stack: { kanji: string; title: L; items: string[] }[] = [
  { kanji: "画", title: { pt: "Front-end", en: "Front end" }, items: ["TypeScript", "React", "Next.js"] },
  { kanji: "構", title: { pt: "Back-end", en: "Back end" }, items: ["Node.js", "NestJS", "Python", "FastAPI"] },
  { kanji: "蔵", title: { pt: "Dados", en: "Data" }, items: ["PostgreSQL", "Prisma", "Redis"] },
  { kanji: "智", title: { pt: "Integrações e IA", en: "Integrations and AI" }, items: ["Stripe", "Gemini API", "MCP"] },
  { kanji: "守", title: { pt: "Testes e entrega", en: "Testing and delivery" }, items: ["Jest", "Playwright", "Docker", "GitHub Actions"] },
];

/** Repeated in globals.css, where the picture takes its proportions. */
export const phoneScreen = "(max-width: 640px) and (orientation: portrait)";

export type Case = {
  name: string;
  tag: L;
  problem: L;
  part: L;
  decision: L;
  results: { value: L; label: L }[];
  stack: string[];
  image: { src: string; width: number; height: number; alt: L };
  /** Muted loop shown over the image, same aspect ratio. */
  clip?: string;
  /** What `phoneScreen` shows instead: the product as a phone sees it, so its text is readable. No clip, no loop there. */
  phone?: { src: string; width: number; height: number; clip?: string };
  links: Link[];
};

export const cases: Case[] = [
  {
    name: "IMACARDIOS",
    tag: { pt: "Telecardiologia B2B, em produção", en: "B2B telecardiology, in production" },
    problem: {
      pt: "Clínicas enviam exames e cardiologistas laudam e assinam à distância. São dados de saúde, protegidos pela LGPD.",
      en: "Clinics upload exams, and cardiologists report and sign remotely. This is health data, protected by Brazil's LGPD.",
    },
    part: {
      pt: "Em dupla, o front-end em Next.js e a API em NestJS, Prisma e PostgreSQL. Isolei os dados de cada clínica, separei CPF e diagnóstico do banco principal e documentei a API em Swagger.",
      en: "In a team of two, the Next.js front end and the API in NestJS, Prisma and PostgreSQL. I isolated each clinic's data, moved taxpayer ID and diagnosis out of the main database and documented the API in Swagger.",
    },
    decision: {
      pt: "O próprio PostgreSQL barra o acesso entre clínicas, com Row-Level Security, e o 2FA é obrigatório para médicos e administradores.",
      en: "PostgreSQL itself blocks access between clinics, with Row-Level Security, and 2FA is mandatory for doctors and administrators.",
    },
    results: [
      { value: { pt: "53", en: "53" }, label: { pt: "clínicas atendidas", en: "clinics served" } },
      { value: { pt: "5.000+", en: "5,000+" }, label: { pt: "laudos assinados por mês", en: "reports signed per month" } },
      { value: { pt: "870+", en: "870+" }, label: { pt: "testes automatizados", en: "automated tests" } },
    ],
    stack: ["Next.js", "NestJS", "Prisma", "PostgreSQL", "Jest", "GitHub Actions"],
    image: {
      src: "/work/imacardios-exames.webp",
      width: 2160,
      height: 1350,
      alt: {
        pt: "Página pública da IMACARDIOS: a lista de exames, do eletrocardiograma ao Holter, cada um com o seu traçado.",
        en: "IMACARDIOS public page, in Portuguese: the list of exams, from electrocardiogram to Holter, each with its trace.",
      },
    },
    clip: "/work/imacardios-exames.mp4",
    phone: { src: "/work/imacardios-celular.webp", width: 1170, height: 1338, clip: "/work/imacardios-celular.mp4" },
    links: [{ label: { pt: "Abrir a IMACARDIOS", en: "Open IMACARDIOS" }, url: "https://app.imacardios.com" }],
  },
  {
    name: "Dungeon.exe",
    tag: { pt: "Jogo de navegador, projeto individual", en: "Browser game, solo project" },
    problem: {
      pt: "Ensinar programação jogando: o herói só luta, coleta e explora se o código do jogador rodar.",
      en: "Teach programming through play: the hero only fights, gathers and explores if the player's code runs.",
    },
    part: {
      pt: "O jogo inteiro, do motor determinístico à interface em React e Phaser.",
      en: "The whole game, from the deterministic engine to the React and Phaser interface.",
    },
    decision: {
      pt: "Interpretadores próprios em TypeScript, sem eval e sem servidor. Python, JavaScript, Java, C#, Go, C, C++ e Rust rodam dentro do navegador.",
      en: "Custom interpreters in TypeScript, with no eval and no server. Python, JavaScript, Java, C#, Go, C, C++ and Rust run inside the browser.",
    },
    results: [
      { value: { pt: "8", en: "8" }, label: { pt: "linguagens interpretadas", en: "languages interpreted" } },
      { value: { pt: "1.100+", en: "1,100+" }, label: { pt: "testes automatizados", en: "automated tests" } },
    ],
    stack: ["TypeScript", "React", "Phaser", "Vitest", "Playwright"],
    image: {
      src: "/work/dungeon-exe.webp",
      width: 1440,
      height: 860,
      alt: {
        pt: "Dungeon.exe: um guerreiro em pixel art derrota um slime enquanto o editor mostra o código Python que o comanda.",
        en: "Dungeon.exe: a pixel-art warrior defeats a slime while the editor shows the Python code that controls him.",
      },
    },
    clip: "/work/dungeon-exe.mp4",
    links: [
      { label: { pt: "Jogar no navegador", en: "Play in the browser" }, url: "https://dungeon-exe.vercel.app" },
      { label: { pt: "Ver código", en: "View code" }, url: "https://github.com/RaphaelOkuyama/dungeon-exe" },
    ],
  },
  {
    name: "PredictIQ",
    tag: { pt: "TCC em trio, Facens 2026", en: "Capstone, team of three, Facens 2026" },
    problem: {
      pt: "Detectar falhas nos compressores de ar de trens do metrô do Porto, em tempo real, com dados reais de sensores.",
      en: "Detect faults in the air compressors of Porto metro trains, in real time, on real sensor data.",
    },
    part: {
      pt: "Front-end, API, treino dos modelos ONNX e o assistente de manutenção com RAG via MCP e LLM local.",
      en: "Front end, API, training of the ONNX models and the maintenance assistant: RAG over MCP on a local LLM.",
    },
    decision: {
      pt: "Com divisão aleatória, o modelo marca 0,99 de PR-AUC. Testado só em dados posteriores ao treino, 0,44. Publicamos o segundo.",
      en: "On a random split the model scores 0.99 PR-AUC. Tested only on data from after its training period, 0.44. We published the second number.",
    },
    results: [
      {
        value: { pt: "30 a 40 min", en: "30 to 40 min" },
        label: { pt: "antes do alarme do próprio trem, num vazamento de ar que os modelos nunca tinham visto", en: "ahead of the train's own alarm, on an air leak the models had never seen" },
      },
    ],
    stack: ["Python", "FastAPI", "ONNX", "MCP", "Next.js", "PostgreSQL", "Docker"],
    image: {
      src: "/work/predictiq.webp",
      width: 1920,
      height: 1200,
      alt: {
        pt: "Painel do PredictIQ com falha crítica detectada no compressor do trem 042 e a pressão lida em tempo real.",
        en: "PredictIQ dashboard with a critical fault detected in the compressor of train 042 and its live pressure reading.",
      },
    },
    clip: "/work/predictiq.mp4",
    phone: { src: "/work/predictiq-celular.webp", width: 780, height: 776 },
    links: [
      { label: { pt: "Ver demonstração completa (3 min)", en: "Watch the full demo (3 min)" }, url: "https://github.com/RaphaelOkuyama/projeto-tcc#-demonstração-em-vídeo" },
      { label: { pt: "Ver código", en: "View code" }, url: "https://github.com/RaphaelOkuyama/projeto-tcc" },
    ],
  },
];

/** The first link opens from the whole row. */
/** `image` floats beside the pointer while its row is hovered: 960x600, in public/work. */
export const otherProjects: { name: string; image: string; description: L; links: Link[] }[] = [
  {
    name: "Totem de Autoatendimento",
    image: "/work/totem.webp",
    description: {
      pt: "Pedidos para restaurantes com pagamento por cartão. Webhooks do Stripe confirmam a compra de forma assíncrona.",
      en: "Self-service ordering for restaurants with card payment. Stripe webhooks confirm the purchase asynchronously.",
    },
    links: [
      { label: { pt: "Abrir o totem", en: "Open the kiosk" }, url: "https://totem-autoatendimento.vercel.app" },
      { label: { pt: "Ver código", en: "View code" }, url: "https://github.com/RaphaelOkuyama/totem-autoatendimento" },
    ],
  },
  {
    name: "Saeko Artes",
    image: "/work/saeko-artes.webp",
    description: {
      pt: "Catálogo de um ateliê de crochê de Mairinque. Carrinho, frete calculado pelo CEP no Melhor Envio e pedido fechado no WhatsApp.",
      en: "Catalog for a crochet studio in Mairinque, Brazil. Cart, shipping quoted by postcode through Melhor Envio and orders closed on WhatsApp.",
    },
    links: [
      { label: { pt: "Abrir o catálogo", en: "Open the catalog" }, url: "https://catalago-amigurumis.vercel.app" },
      { label: { pt: "Ver código", en: "View code" }, url: "https://github.com/RaphaelOkuyama/catalago-amigurumis" },
    ],
  },
  {
    name: "FIT.AI",
    image: "/work/fit-ai.webp",
    description: {
      pt: "Coach de treinos com chat em streaming no Gemini, login Google e client de API gerado do schema OpenAPI.",
      en: "Workout coach with streaming chat on Gemini, Google login and an API client generated from the OpenAPI schema.",
    },
    links: [
      { label: { pt: "Ver telas e código", en: "See screens and code" }, url: "https://github.com/RaphaelOkuyama/gestao-de-treino-frontend" },
      { label: { pt: "Ver API", en: "View API" }, url: "https://github.com/RaphaelOkuyama/gestao-de-treino-api" },
    ],
  },
  {
    name: "Apartamento 3D",
    image: "/work/apartamento-3d.webp",
    description: {
      pt: "Passeio por um apartamento de 30 m², da planta em PDF aos cômodos mobiliados. Three.js com luz pré-calculada no Blender.",
      en: "A walk through a 30 m² apartment, from the PDF floor plan to furnished rooms. Three.js with light baked in Blender.",
    },
    links: [
      { label: { pt: "Abrir o passeio", en: "Open the tour" }, url: "https://apartamento-3d-khaki.vercel.app" },
      { label: { pt: "Ver código", en: "View code" }, url: "https://github.com/RaphaelOkuyama/apartamento-3d" },
    ],
  },
];

/** Shown in Formação; credentials live on Google Drive (linked from LinkedIn). */
export const certificates: { name: L; issuer: string; url?: string }[] = [
  {
    name: { pt: "Bootcamp Gestão de Treinos com IA", en: "Bootcamp: Workout Management with AI" },
    issuer: "Full Stack Club, 2026",
    url: "https://drive.google.com/file/d/1gluZITKLl67R8j4oVN8QurlOF9EzMZXY/view",
  },
  {
    name: { pt: "Bootcamp Self Checkout", en: "Bootcamp: Self Checkout" },
    issuer: "Full Stack Club, 2026",
    url: "https://drive.google.com/file/d/1qGPGox8LHMQvd20dD4pstXmW2VPXht_y/view",
  },
  {
    name: { pt: "Formação Fullstack JavaScript", en: "Full-Stack JavaScript program" },
    issuer: "OneBitCode, 2025",
    url: "https://drive.google.com/file/d/1P_JxOakam_Lco3Tv2MNo66Vv5jGSCI-C/view",
  },
  { name: { pt: "Inteligência Artificial: Fundamentos", en: "Artificial Intelligence Fundamentals" }, issuer: "Fundação Bradesco" },
];

export const experience: { company: L; role: L; period: L; points: Record<Lang, string[]> }[] = [
  {
    company: { pt: "IMACARDIOS", en: "IMACARDIOS" },
    role: { pt: "Desenvolvedor Full-Stack, freelance", en: "Full-Stack Developer, freelance" },
    period: { pt: "mai/2026 até hoje", en: "May 2026 to present" },
    points: {
      pt: [
        "Plataforma de telecardiologia levada à produção em dupla, do front-end à API.",
        "API coberta por testes no GitHub Actions e documentada em Swagger.",
      ],
      en: [
        "Telecardiology platform taken to production in a team of two, from front end to API.",
        "API covered by tests on GitHub Actions and documented in Swagger.",
      ],
    },
  },
  {
    company: { pt: "Prefeitura de Mairinque", en: "Mairinque City Hall" },
    role: { pt: "Estagiário de Desenvolvimento e TI", en: "Development and IT Intern" },
    period: { pt: "fev/2025 a dez/2026", en: "Feb 2025 to Dec 2026" },
    points: {
      pt: [
        "Automatizei a geração de contratos com Python: cerca de 70% menos tempo.",
        "Reduzi os chamados no GLPI de mais de 60 para menos de 10 por mês, atacando causas recorrentes e padronizando a imagem do Windows.",
      ],
      en: [
        "Automated contract generation with Python: about 70% less time.",
        "Cut GLPI tickets from more than 60 to fewer than 10 a month by fixing recurring causes and standardizing the Windows image.",
      ],
    },
  },
  {
    company: { pt: "Supermercado Mairinque", en: "Supermercado Mairinque" },
    role: { pt: "Técnico de TI e Analista de Dados", en: "IT Technician and Data Analyst" },
    period: { pt: "abr/2022 a fev/2025", en: "Apr 2022 to Feb 2025" },
    points: {
      pt: [
        "Eliminei mais de 5.000 cadastros errados do ERP, localizados com dashboards em Power BI e Excel.",
        "Mantive mais de 40 PDVs e self-checkouts sem interrupção crítica por quase 3 anos.",
      ],
      en: [
        "Removed more than 5,000 wrong records from the ERP, found with Power BI and Excel dashboards.",
        "Kept more than 40 points of sale and self-checkouts running with no critical outage for almost 3 years.",
      ],
    },
  },
];
