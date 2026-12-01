/* =========================================================
   CONTEÚDO DO PORTFÓLIO — edite só este arquivo.
   ========================================================= */

const GITHUB = "https://github.com/Luciocosta1302";

/* Trabalhos selecionados: aparecem com miniatura.
   image: 1200x750 (16:10) em assets/projects/
   slug: endereço da página do projeto (projetos/slug.html); o texto completo fica em content/projetos.js
   alt: descrição da imagem para quem não enxerga e para o Google */
const WORK = [
  {
    title: "lu.ricos",
    slug: "lu-ricos",
    chip: "E-COMMERCE · IA",
    role: "Fundador · Design & Desenvolvimento",
    year: "2024 —",
    desc: "E-commerce de relógios com estética editorial, carrinho com checkout pelo WhatsApp e o LU.BOT, assistente de vendas com IA.",
    tags: ["HTML", "CSS", "JavaScript", "LLM"],
    image: "assets/projects/luricos.webp",
    alt: "Página inicial da loja lu.ricos, com o logotipo em letras grandes e a foto de um relógio de aço",
    live: "https://storeluricos.netlify.app/",
    code: `${GITHUB}/Lu.Ricos`,
  },
  {
    title: "Gabarita",
    slug: "gabarita",
    chip: "EDTECH · IA",
    role: "Produto completo · Design & Desenvolvimento",
    year: "2026",
    desc: "App de estudo com IA: o aluno manda o material e a data da prova e recebe um plano até o dia, questões com a página de onde saíram, gabarito conferido e caderno de erros.",
    tags: ["Next.js", "TypeScript", "Supabase", "Gemini", "pgvector"],
    image: "assets/projects/gabarita.webp",
    alt: "Página inicial do Gabarita, app de estudos com IA, com o título “Seu caderno de selos até o dia da prova”",
    live: "https://gabarita-6wt6.vercel.app",
    code: `${GITHUB}/Gabarita`,
  },
  {
    title: "Atlas AI",
    slug: "atlas-ai",
    chip: "AGENTE DE IA",
    role: "Agente de IA · Back-end",
    year: "2026",
    desc: "Agente que escolhe ferramentas, executa e observa. Memória em SQLite, streaming SSE e 103 testes automatizados.",
    tags: ["Python", "LangGraph", "FastAPI", "Gemini"],
    image: "assets/projects/atlas.webp",
    alt: "Conversa no Atlas AI mostrando o agente usando as ferramentas de calculadora, data e hora e relatório",
    code: `${GITHUB}/atlas-ai-agent`,
  },
  {
    title: "Cumaru Interiores",
    slug: "cumaru-interiores",
    chip: "3D · CONCEITO",
    role: "Landing page conceito",
    year: "2026",
    desc: "Marcenaria amazônica fictícia com mesa 3D interativa. O modelo foi otimizado de 8,9 MB para 295 KB em Python.",
    tags: ["Three.js", "Python", "Offline-first"],
    image: "assets/projects/cumaru.webp",
    alt: "Landing page da Cumaru Interiores, marcenaria fictícia, com uma mesa de madeira em destaque",
    live: "https://agent-6a5f7e967b61331e4893f5--cumaru-interioires.netlify.app/",
    code: `${GITHUB}/cumaru-interiores`,
  },
  {
    title: "Patas Vet",
    slug: "patas-vet",
    chip: "SITE · CLIENTE",
    role: "Site institucional",
    year: "2026",
    desc: "Site para clínica veterinária em Belém, com serviços, depoimentos e agendamento direto pelo WhatsApp.",
    tags: ["HTML", "CSS", "JavaScript"],
    image: "assets/projects/patas-vet.webp",
    alt: "Site da clínica veterinária Patas Vet com a foto de um cachorro e o botão de agendar pelo WhatsApp",
    live: "https://luciocosta1302.github.io/patas-vet/",
    code: `${GITHUB}/patas-vet`,
  },
  {
    title: "LivrosEbook",
    slug: "livros-ebook",
    chip: "AGENTE LITERÁRIO",
    role: "Agente literário · Claude Code",
    year: "2026",
    desc: "Agente de escrita de ficção com subagente, comandos próprios e bíblia do livro como memória entre capítulos.",
    tags: ["Prompt engineering", "Agents", "Claude"],
    image: "assets/projects/livros-ebook.webp",
    alt: "Tela do LivrosEbook com a página de um capítulo e a lista de comandos do agente literário",
    code: `${GITHUB}/LivrosEbook`,
  },
];

/* Outros projetos: lista compacta, sem miniatura. */
const OTHER = [
  { title: "Áurea Estética", desc: "Site para clínica de estética", stack: "HTML · CSS · JS", year: "2024" },
  { title: "Detector de golpes", desc: "Análise de mensagens suspeitas com LLM", stack: "JS · LLM API", year: "2025" },
  { title: "Ciclo do Nitrogênio", desc: "Modelagem em grafos com BFS e Dijkstra · UNIFESSPA", stack: "Java", year: "2025" },
];

/* icon: chave em icons.js */
const STACK = [
  { group: "Front-end", items: [
    ["HTML", "html5"], ["CSS", "css3"], ["JavaScript", "javascript"], ["TypeScript", "typescript"],
    ["React", "react"], ["Next.js", "nextdotjs"], ["Three.js", "threedotjs"],
  ] },
  { group: "IA & Dados", items: [
    ["Claude", "claude"], ["Gemini", "googlegemini"], ["ChatGPT", "openai"], ["LangChain · LangGraph", "langchain"],
    ["RAG", "brain-circuit"], ["Engenharia de prompts", "message-square-code"],
    ["PostgreSQL · pgvector", "postgresql"], ["Supabase", "supabase"], ["SQL · SQLite", "sqlite"],
  ] },
  { group: "Back-end", items: [
    ["Python", "python"], ["FastAPI", "fastapi"], ["Pydantic", "pydantic"], ["Java", "openjdk"],
    ["Estruturas de dados", "binary"], ["Git", "git"], ["GitHub", "github"], ["Netlify", "netlify"],
  ] },
  { group: "TI & Ferramentas", items: [
    ["Hardware", "cpu"], ["Redes", "network"], ["Sistemas operacionais", "monitor"], ["Linux", "linux"],
    ["Troubleshooting", "wrench"], ["Excel avançado", "file-spreadsheet"], ["Canva", "canva"], ["LGPD", "shield-check"],
  ] },
];

/* type: "open" = vaga futura (pontilhado). Troque quando conseguir o emprego. */
const EXPERIENCE = [
  { type: "open", period: "Próximo", role: "Estágio em TI / Desenvolvimento", place: "Aberto a oportunidades" },
  { period: "2024 —", role: "Fundador & Desenvolvedor", place: "lu.ricos · Marabá, PA / Remoto" },
  { period: "2024 —", role: "Desenvolvedor Web Freelance", place: "Negócios locais · Marabá, PA" },
  { period: "2026 —", role: "Criador do Gabarita", place: "Projeto pessoal · app de estudos com IA" },
];

const EDUCATION = [
  { period: "2026 — 2029", role: "Bacharelado em Sistemas de Informação", place: "UNIFESSPA · Marabá, PA", logo: "assets/img/unifesspa.png" },
];

/* status: "done" | "progress" | "soon". Adicione url para a credencial. */
const CERTS = [
  { title: "Claude 101", issuer: "Anthropic", year: "2026", status: "done", url: "https://verify.skilljar.com/c/en7nvct9noaw" },
  { title: "AI Fluency for Students", issuer: "Anthropic", year: "2026", status: "done", url: "https://verify.skilljar.com/c/7m5sweobzpdd" },
  { title: "Foundations: Data, Data, Everywhere", issuer: "Google · Coursera", year: "2026", status: "done", url: "https://www.coursera.org/account/accomplishments/records/RBBSDJBRRH0E" },
  { title: "Excel [40 horas]", issuer: "Curso em Vídeo", year: "2026", status: "done", url: "https://www.cursoemvideo.com/certificates/certificado/?course_id=25933&cert-nonce=3921245bac" },
  { title: "Fundamentos de Suporte Técnico em TI", issuer: "Google · Coursera", year: "2026", status: "done", url: "https://www.coursera.org/account/accomplishments/records/52X20KLGHLWO" },
  { title: "IBM Front-End Developer Professional Certificate", issuer: "IBM · Coursera", year: "", status: "progress", url: "" },
  { title: "Google Data Analytics", issuer: "Google · Coursera", year: "", status: "progress", url: "" },
];
