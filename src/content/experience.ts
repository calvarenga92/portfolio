import type { Experience } from "./types";

export const experiences: Experience[] = [
  {
    company: "Gengi Soluções",
    role: "Desenvolvedor Full-stack — PJ",
    period: "mar 2024 — hoje",
    startISO: "2024-03",
    location: "São Paulo, remoto",
    summary:
      "Produtos completos para clientes e projetos próprios: modelo o domínio, escrevo a API, desenho a tela e publico.",
    highlights: [
      "API REST em Java 21 com Spring Boot, Spring Data JPA e Spring Security (JWT) no Rango, com migrações Flyway e testes contra Oracle 23ai na esteira de CI.",
      "Back-end em NestJS com PostgreSQL no Kudo: travamento de linha (FOR UPDATE) e idempotência no pagamento para não cobrar duas vezes.",
      "Atende AI em produção: API, painel e widget com 105 testes automatizados.",
      "Interfaces em React, Next.js, TypeScript e Angular entregues ponta a ponta, do protótipo ao deploy.",
      "QA de jornada ponta a ponta com Playwright, com massa de dados própria e roteiro reaproveitável.",
      "Gengi Captação, ferramenta própria de prospecção: NestJS com JWT no Render, React no Vercel e Postgres no Supabase; acha negócios por bairro, faz um raio-X do site de cada um e deixa a proposta pronta.",
      "TreinologIA no ar: app de treinos com motor de progressão em TypeScript puro e testado, Expo (React Native) e pagamentos pelo Mercado Pago.",
      "Tradução de chamada em tempo real, 100% local: áudio do sistema, Whisper, LLM no Ollama e voz sintetizada entregue num microfone virtual.",
      "Esteiras de vídeo em Python: corte automático de pausas e repetições, enquadramento e publicação no YouTube com o banco atualizado no fim — 47 vídeos de uma cliente processados de ponta a ponta.",
    ],
    stack: ["Java", "Spring Boot", "NestJS", "PostgreSQL", "Oracle", "Supabase", "React", "Next.js", "TypeScript", "React Native", "Python", "Playwright"],
  },
  {
    company: "XP Inc.",
    role: "Desenvolvedor Front-end",
    period: "mar 2018 — fev 2024",
    startISO: "2018-03",
    endISO: "2024-02",
    location: "São Paulo, híbrido",
    summary:
      "Seis anos em plataforma de investimentos, onde erro de interface tem custo financeiro direto.",
    figures: [
      { label: "Anos de React Native no aplicativo", value: "3", numeric: true },
    ],
    highlights: [
      "Substituição de monolito Angular por micro-frontends, migrando jornada a jornada com legado e novo em produção ao mesmo tempo.",
      "Feature flags por jornada depois de um incidente de big-bang, permitindo desligar uma jornada sem deploy.",
      "Design Systems usados por várias squads — componentes, estados, acessibilidade e consistência entre jornadas.",
      "Instrumentação de jornadas com GTM e dataLayer para ler funil real e sustentar decisão de interface com dado.",
      "React Native por cerca de três anos no aplicativo, além do front web.",
      "Testes com Jest e React Testing Library como parte do fluxo, não como etapa final.",
    ],
    stack: [
      "React",
      "TypeScript",
      "Micro-frontends",
      "React Native",
      "Design Systems",
      "Jest",
      "RTL",
      "GTM",
    ],
  },
  {
    company: "Raia Drogasil",
    role: "Web Designer e Desenvolvedor",
    period: "fev 2014 — mar 2018",
    startISO: "2014-02",
    endISO: "2018-03",
    location: "São Paulo, presencial",
    summary:
      "Onde a transição de web design para desenvolvimento aconteceu, dentro do e-commerce DrogaRaia e Drogasil.",
    figures: [
      { label: "Bandeiras de e-commerce atendidas", value: "2", numeric: true },
    ],
    highlights: [
      "Front-end e integrações no e-commerce das duas bandeiras, com tráfego de varejo nacional.",
      "Java com PrimeFaces e Spring Faces no lado servidor das telas.",
      "Transição gradual de web design para desenvolvimento — a origem em UX que ainda orienta como eu desenho.",
    ],
    stack: ["JavaScript", "HTML", "CSS", "Java", "PrimeFaces", "WordPress"],
  },
];
