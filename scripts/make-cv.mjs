// Builds public/curriculo.pdf from the portfolio data with no dependencies.
// Replace the output with your own designed CV whenever you like.
import { writeFileSync } from "node:fs";

const lines = [
  ["H1", "Raphael Nobuyuki Haga Okuyama"],
  ["B", "Desenvolvedor Full-Stack — APIs, integrações e IA"],
  ["T", "São Paulo, Brasil · Disponível para CLT, PJ ou freelance"],
  ["T", "raphaelokuyama123@gmail.com · linkedin.com/in/raphael-okuyama · github.com/RaphaelOkuyama"],
  ["S", ""],
  ["H2", "Resumo"],
  ["T", "Comecei como operador de caixa de supermercado; hoje construo o back-end de uma plataforma"],
  ["T", "médica de telecardiologia. Busco um time em que eu possa construir produtos de ponta a ponta."],
  ["S", ""],
  ["H2", "Experiência"],
  ["B", "IMACARDIOS — Desenvolvedor Full-Stack (mai/2025 – atual, freelance em paralelo)"],
  ["T", "• Construí com um sócio a plataforma B2B de telelaudos: 42+ clínicas, 2.000+ laudos/mês."],
  ["T", "• 2FA obrigatório para médicos e admins; dados sensíveis isolados (LGPD)."],
  ["T", "• NestJS, Prisma, PostgreSQL, Next.js, Swagger, Jest."],
  ["B", "Prefeitura de Mairinque — Estagiário de Desenvolvimento e TI (fev/2025 – atual)"],
  ["T", "• Automatizei a geração de contratos com Python (-70% de tempo)."],
  ["T", "• Reduzi os chamados GLPI em ~83% (de 60+ para menos de 10 por mês)."],
  ["T", "• Administração de servidores, rede e imagem Windows customizada."],
  ["B", "Supermercado Mairinque — Técnico de TI e Analista de Dados (abr/2022 – fev/2025)"],
  ["T", "• Suporte a 40+ PDVs, self-checkouts, scanners e balanças por três anos, sem interrupções críticas."],
  ["T", "• Relatórios em Power BI e Excel."],
  ["S", ""],
  ["H2", "Projetos"],
  ["T", "IMACARDIOS · Saeko Artes · ARCA · GLOW LASER · FIT.AI — todos em github.com/RaphaelOkuyama"],
  ["S", ""],
  ["H2", "Formação"],
  ["T", "Bacharelado em Engenharia de Computação — Centro Universitário Facens (conclusão prevista: dez/2026)"],
  ["S", ""],
  ["H2", "Tecnologias"],
  ["T", "Linguagens: TypeScript, JavaScript, Python, SQL"],
  ["T", "Front-end & 3D: React, Next.js, Tailwind CSS, Shadcn/ui, Vite, GSAP, Three.js, React Three Fiber, Zustand"],
  ["T", "Back-end: Node.js, NestJS, Express, Fastify, Swagger/OpenAPI, Stripe, Gemini API, multi-tenancy"],
  ["T", "Dados: PostgreSQL, MySQL, MongoDB, Prisma, Power BI"],
  ["T", "Testes & Segurança: Jest, Vitest, Playwright, Supertest, Zod, JWT, OAuth, 2FA/OTP, RBAC, Argon2, Helmet"],
  ["T", "DevOps: Docker, Git, GitHub Actions, Vercel, ESLint, Prettier"],
];

const style = { H1: ["F2", 22, 30], H2: ["F2", 13, 22], B: ["F2", 10.5, 17], T: ["F1", 9.2, 14], S: ["F1", 10, 8] };
// WinAnsi: map the few non-Latin-1 characters we use
const enc = (s) =>
  Buffer.from(
    s.replace(/[\\()]/g, (c) => "\\" + c).replace(/—/g, "\x97").replace(/–/g, "\x96").replace(/•/g, "\x95"),
    "latin1",
  ).toString("latin1");

let y = 800;
let ops = "0.08 0.07 0.05 rg\n";
for (const [k, text] of lines) {
  const [font, size, lead] = style[k];
  y -= lead;
  if (k === "H2") ops += `0.72 0.2 0.1 rg\n`;
  if (text) ops += `BT /${font} ${size} Tf 50 ${y} Td (${enc(text)}) Tj ET\n`;
  if (k === "H2") ops += `0.08 0.07 0.05 rg\n`;
}

const objs = [
  "<< /Type /Catalog /Pages 2 0 R >>",
  "<< /Type /Pages /Kids [3 0 R] /Count 1 >>",
  "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 4 0 R /F2 5 0 R >> >> /Contents 6 0 R >>",
  "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>",
  "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>",
  `<< /Length ${Buffer.byteLength(ops, "latin1")} >>\nstream\n${ops}endstream`,
];
let pdf = "%PDF-1.4\n";
const offsets = objs.map((o, i) => {
  const at = Buffer.byteLength(pdf, "latin1");
  pdf += `${i + 1} 0 obj\n${o}\nendobj\n`;
  return at;
});
const xref = Buffer.byteLength(pdf, "latin1");
pdf += `xref\n0 ${objs.length + 1}\n0000000000 65535 f \n${offsets.map((o) => String(o).padStart(10, "0") + " 00000 n \n").join("")}`;
pdf += `trailer\n<< /Size ${objs.length + 1} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF\n`;
writeFileSync(new URL("../public/curriculo.pdf", import.meta.url), Buffer.from(pdf, "latin1"));
console.log("public/curriculo.pdf written");
