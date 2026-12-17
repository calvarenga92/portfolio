import type { StackGroup } from "./types";

/*
 * O texto de abertura mora aqui, e nao no componente: conteudo nao conhece
 * layout. A ordem dos grupos tambem e conteudo — ela diz o que vem primeiro.
 */
export const stackLead =
  "Entrego dos dois lados, do desenho ao deploy. No Rango, a API em Java com Spring Boot é minha do desenho ao deploy, com as transições de status validadas no servidor, Redis para cache, limite de requisições, idempotência e reserva com prazo, 106 testes entre unitários e de integração, Oracle 23ai, Redis e RabbitMQ testados em contêiner na esteira e duas interfaces no ar sobre ela, em React e em Angular. No Kudo, a API em NestJS com PostgreSQL também é minha e está no ar, com 86 testes que incluem compras simultâneas num banco real. Antes disso, Java e Spring no e-commerce da Raia Drogasil, Java e Python em projeto para a AlmaViva, e Python em automação própria.";

export const stack: StackGroup[] = [
  {
    title: "Front-end",
    accent: "signal",
    icon: "interface",
    items: ["React", "Angular", "Next.js", "TypeScript", "Tailwind", "React Native", "Design Systems", "Figma"],
  },
  {
    title: "Back-end",
    accent: "signal",
    icon: "codigo",
    items: ["Java", "Spring", "NestJS", "Node.js", "PostgreSQL", "Oracle", "Redis", "SQL", "JPA e Hibernate", "JWT e autenticação", "Socket.IO", "Docker", "Python"],
  },
  {
    title: "Dados e estado",
    accent: "signal",
    icon: "dados",
    items: ["TanStack Query", "APIs REST", "Context e hooks", "GTM e dataLayer"],
  },
  {
    title: "Qualidade",
    accent: "signal",
    icon: "qualidade",
    items: ["Playwright", "Jest", "React Testing Library", "Acessibilidade (WCAG)", "Code review"],
  },
  {
    title: "Entrega",
    accent: "signal",
    icon: "entrega",
    items: ["Vercel", "Render", "Git e GitHub", "Feature flags", "Micro-frontends"],
  },
  {
    title: "Aprendendo agora",
    items: ["Prisma", "AWS", "Inglês falado"],
    muted: true,
  },
];
