/* =========================================================
   CONFIGURAÇÃO DE SEO DO SITE
   Lido só pelo gerador (node tools/build.mjs). Depois de mudar
   algo aqui, rode o gerador de novo.
   ========================================================= */

const SITE = {
  // endereço público, sempre com a barra no fim
  url: "https://luciocosta1302.github.io/Portif-lio-/",

  // nome público da marca (use sempre este)
  name: "Lúcio Costa",

  // Google Search Console: cole aqui só o código do atributo content da tag
  // <meta name="google-site-verification" content="ESTE-CÓDIGO" />
  // e rode o gerador. Deixe "" enquanto não tiver o código.
  googleSiteVerification: "eXrxrTQhZHLIQT6fTWXuuj-_0hZThDWf1Wcb2G3pwr4",

  email: "luciohrcosta@gmail.com",

  // perfis reais (viram "sameAs" nos dados estruturados)
  sameAs: [
    "https://github.com/Luciocosta1302",
    "https://www.linkedin.com/in/luciohrcosta",
  ],

  image: "assets/img/lucio-formal.webp",
  ogImage: { src: "assets/og-image.jpg", width: 1200, height: 627 },

  address: { locality: "Marabá", region: "PA", country: "BR" },
  university: { name: "Universidade Federal do Sul e Sudeste do Pará (UNIFESSPA)", url: "https://www.unifesspa.edu.br/" },

  knowsAbout: [
    "Desenvolvimento de software", "Desenvolvimento web", "Inteligência artificial", "Agentes de IA",
    "Engenharia de prompts", "RAG", "JavaScript", "TypeScript", "Python", "Next.js", "FastAPI", "LangGraph",
  ],
  knowsAboutEn: [
    "Software development", "Web development", "Artificial intelligence", "AI agents",
    "Prompt engineering", "RAG", "JavaScript", "TypeScript", "Python", "Next.js", "FastAPI", "LangGraph",
  ],

  /* Títulos e descrições de cada página.
     Título: até ~60 caracteres. Descrição: até ~155 caracteres. */
  pages: {
    home: {
      pt: {
        title: "Lúcio Costa | Desenvolvedor de Software, Web e IA",
        description: "Lúcio Costa, desenvolvedor de software, web e IA em Marabá (PA) e estudante de Sistemas de Informação na UNIFESSPA. Projetos, experiência e certificados.",
        jobTitle: "Desenvolvedor de Software, Web e IA",
        bio: "Desenvolvedor de software, web e IA, estudante de Sistemas de Informação na UNIFESSPA, fundador da lu.ricos e desenvolvedor freelance para negócios locais.",
      },
      en: {
        title: "Lúcio Costa | Software, Web & AI Developer",
        description: "Lúcio Costa is a software, web and AI developer from Marabá, Brazil, and an Information Systems student at UNIFESSPA. Projects, experience and certificates.",
        jobTitle: "Software, Web & AI Developer",
        bio: "Software, web and AI developer, Information Systems student at UNIFESSPA, founder of lu.ricos and freelance developer for local businesses.",
      },
    },
    projects: {
      pt: {
        title: "Projetos de Lúcio Costa | Web, E-commerce e Agentes de IA",
        description: "Todos os projetos de Lúcio Costa: e-commerce com assistente de IA, app de estudos com IA, agentes em Python, landing pages e sites para negócios locais.",
      },
      en: {
        title: "Lúcio Costa's Projects | Web, E-commerce & AI Agents",
        description: "All of Lúcio Costa's projects: an e-commerce store with an AI assistant, an AI study app, Python AI agents, landing pages and websites for local businesses.",
      },
    },
    articles: {
      pt: {
        title: "Artigos de Lúcio Costa | Desenvolvimento e IA",
        description: "Artigos de Lúcio Costa sobre desenvolvimento de software, web, inteligência artificial e a construção dos seus projetos.",
      },
      en: {
        title: "Lúcio Costa's Articles | Development & AI",
        description: "Articles by Lúcio Costa about software and web development, artificial intelligence and how his projects were built.",
      },
    },
  },
};
