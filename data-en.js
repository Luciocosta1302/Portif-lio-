/* =========================================================
   CONTEÚDO DO PORTFÓLIO EM INGLÊS (en.html e projects.html).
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
    role: "Founder · Design & Development",
    year: "2024 —",
    desc: "Watch e-commerce with an editorial look, a cart with WhatsApp checkout and LU.BOT, an AI sales assistant.",
    tags: ["HTML", "CSS", "JavaScript", "LLM"],
    image: "assets/projects/luricos.webp",
    alt: "lu.ricos store home page, with the logo in large letters and a photo of a steel watch",
    live: "https://storeluricos.netlify.app/",
    code: `${GITHUB}/Lu.Ricos`,
  },
  {
    title: "Gabarita",
    slug: "gabarita",
    chip: "EDTECH · IA",
    role: "Full product · Design & Development",
    year: "2026",
    desc: "AI study app: students upload their material and exam date and get a study plan up to the day, questions linked to the source page, checked answer keys and a mistakes notebook.",
    tags: ["Next.js", "TypeScript", "Supabase", "Gemini", "pgvector"],
    image: "assets/projects/gabarita.webp",
    alt: "Gabarita home page, an AI study app, with a large serif headline and the app mascots",
    live: "https://gabarita-6wt6.vercel.app",
    code: `${GITHUB}/Gabarita`,
  },
  {
    title: "Atlas AI",
    slug: "atlas-ai",
    chip: "AI AGENT",
    role: "AI agent · Back-end",
    year: "2026",
    desc: "An agent that picks tools, runs them and observes the result. SQLite memory, SSE streaming and 103 automated tests.",
    tags: ["Python", "LangGraph", "FastAPI", "Gemini"],
    image: "assets/projects/atlas.webp",
    alt: "Atlas AI chat showing the agent using its calculator, date and time and report tools",
    code: `${GITHUB}/atlas-ai-agent`,
  },
  {
    title: "Cumaru Interiores",
    slug: "cumaru-interiores",
    chip: "3D · CONCEPT",
    role: "Concept landing page",
    year: "2026",
    desc: "A fictional Amazonian woodworking studio with an interactive 3D table. I optimized the model from 8.9 MB to 295 KB with Python.",
    tags: ["Three.js", "Python", "Offline-first"],
    image: "assets/projects/cumaru.webp",
    alt: "Cumaru Interiores landing page, a fictional woodworking studio, featuring a wooden table",
    live: "https://agent-6a5f7e967b61331e4893f5--cumaru-interioires.netlify.app/",
    code: `${GITHUB}/cumaru-interiores`,
  },
  {
    title: "Patas Vet",
    slug: "patas-vet",
    chip: "WEBSITE · CLIENT",
    role: "Business website",
    year: "2026",
    desc: "Website for a veterinary clinic in Belém, with services, testimonials and booking straight through WhatsApp.",
    tags: ["HTML", "CSS", "JavaScript"],
    image: "assets/projects/patas-vet.webp",
    alt: "Patas Vet veterinary clinic website with a photo of a dog and a WhatsApp booking button",
    live: "https://luciocosta1302.github.io/patas-vet/",
    code: `${GITHUB}/patas-vet`,
  },
  {
    title: "LivrosEbook",
    slug: "livros-ebook",
    chip: "WRITING AGENT",
    role: "Writing agent · Claude Code",
    year: "2026",
    desc: "Fiction-writing agent with a subagent, custom commands and a story bible used as memory between chapters.",
    tags: ["Prompt engineering", "Agents", "Claude"],
    image: "assets/projects/livros-ebook.webp",
    alt: "LivrosEbook screen with a chapter page and the list of the writing agent's commands",
    code: `${GITHUB}/LivrosEbook`,
  },
];

/* Outros projetos */
const OTHER = [
  { title: "Áurea Estética", desc: "Website for a beauty clinic", stack: "HTML · CSS · JS", year: "2024" },
  { title: "Scam detector", desc: "Checks suspicious messages with an LLM", stack: "JS · LLM API", year: "2025" },
  { title: "Nitrogen Cycle", desc: "Graph modeling with BFS and Dijkstra · UNIFESSPA", stack: "Java", year: "2025" },
];

/* icon: chave em icons.js */
const STACK = [
  { group: "Front-end", items: [
    ["HTML", "html5"], ["CSS", "css3"], ["JavaScript", "javascript"], ["TypeScript", "typescript"],
    ["React", "react"], ["Next.js", "nextdotjs"], ["Three.js", "threedotjs"],
  ] },
  { group: "AI & Data", items: [
    ["Claude", "claude"], ["Gemini", "googlegemini"], ["ChatGPT", "openai"], ["LangChain · LangGraph", "langchain"],
    ["RAG", "brain-circuit"], ["Prompt engineering", "message-square-code"],
    ["PostgreSQL · pgvector", "postgresql"], ["Supabase", "supabase"], ["SQL · SQLite", "sqlite"],
  ] },
  { group: "Back-end", items: [
    ["Python", "python"], ["FastAPI", "fastapi"], ["Pydantic", "pydantic"], ["Java", "openjdk"],
    ["Data structures", "binary"], ["Git", "git"], ["GitHub", "github"], ["Netlify", "netlify"],
  ] },
  { group: "IT & Tools", items: [
    ["Hardware", "cpu"], ["Networking", "network"], ["Operating systems", "monitor"], ["Linux", "linux"],
    ["Troubleshooting", "wrench"], ["Advanced Excel", "file-spreadsheet"], ["Canva", "canva"], ["LGPD", "shield-check"],
  ] },
];

/* type: "open" = vaga futura (pontilhado). Troque quando conseguir o emprego. */
const EXPERIENCE = [
  { type: "open", period: "Next", role: "IT / Software Development Internship", place: "Open to remote opportunities" },
  { period: "2024 —", role: "Founder & Developer", place: "lu.ricos · Marabá, Brazil / Remote" },
  { period: "2024 —", role: "Freelance Web Developer", place: "Local businesses · Marabá, Brazil" },
  { period: "2026 —", role: "Creator of Gabarita", place: "Personal project · AI study app" },
];

const EDUCATION = [
  { period: "2026 — 2029", role: "B.S. in Information Systems", place: "UNIFESSPA · Marabá, Brazil", logo: "assets/img/unifesspa.png" },
];

/* status: "done" | "progress" | "soon". Adicione url para a credencial. */
const CERTS = [
  { title: "Claude 101", issuer: "Anthropic", year: "2026", status: "done", url: "https://verify.skilljar.com/c/en7nvct9noaw" },
  { title: "AI Fluency for Students", issuer: "Anthropic", year: "2026", status: "done", url: "https://verify.skilljar.com/c/7m5sweobzpdd" },
  { title: "Foundations: Data, Data, Everywhere", issuer: "Google · Coursera", year: "2026", status: "done", url: "https://www.coursera.org/account/accomplishments/records/RBBSDJBRRH0E" },
  { title: "Excel (40 hours)", issuer: "Curso em Vídeo (Brazil)", year: "2026", status: "done", url: "https://www.cursoemvideo.com/certificates/certificado/?course_id=25933&cert-nonce=3921245bac" },
  { title: "Technical Support Fundamentals", issuer: "Google · Coursera", year: "2026", status: "done", url: "https://www.coursera.org/account/accomplishments/records/52X20KLGHLWO" },
  { title: "IBM Front-End Developer Professional Certificate", issuer: "IBM · Coursera", year: "", status: "progress", url: "" },
  { title: "Google Data Analytics", issuer: "Google · Coursera", year: "", status: "progress", url: "" },
];
