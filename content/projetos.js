/* =========================================================
   TEXTO COMPLETO DAS PÁGINAS DE PROJETO
   Cada chave é o "slug" do projeto em data.js / data-en.js.
   Gera projetos/<slug>.html (pt) e projects/<slug>.html (en).
   Use só informação que dá para conferir no próprio projeto
   (README, código, site no ar). Depois de editar, rode:
   node tools/build.mjs
   ========================================================= */

const PROJECT_PAGES = {
  "lu-ricos": {
    techs: ["HTML", "CSS", "JavaScript", "Claude (API da Anthropic)", "Netlify Functions", "GSAP", "Anime.js"],
    pt: {
      seoTitle: "lu.ricos: loja de relógios com assistente de IA | Lúcio Costa",
      description: "Case da lu.ricos, loja de relógios criada por Lúcio Costa em HTML, CSS e JavaScript, com carrinho pelo WhatsApp e o LU.BOT, assistente de vendas com IA.",
      intro: "A lu.ricos é a minha loja de relógios. Fiz o site inteiro, do visual ao código, e depois criei o LU.BOT, um assistente de vendas com IA que conversa com o cliente e consulta o catálogo real da loja.",
      challenge: [
        "A loja vendia pelo Instagram, pelo WhatsApp e pelo Mercado Livre, mas não tinha um site próprio à altura da marca.",
        "Eu precisava de uma vitrine rápida, fácil de atualizar e sem custo de servidor, e de um jeito de ajudar o cliente a escolher o relógio sem deixar a IA inventar preço, desconto ou prazo.",
      ],
      solution: [
        "Site em HTML, CSS e JavaScript puros, sem frameworks e sem build. Todo o catálogo fica em um único arquivo de dados.",
        "Carrinho salvo no navegador que monta a mensagem com os itens e finaliza o pedido pelo WhatsApp.",
        "LU.BOT: um widget de conversa que roda em uma Netlify Function. A IA só consulta a loja por ferramentas de leitura (buscar, detalhar, comparar e mostrar produtos) e quem adiciona ao carrinho é sempre o cliente.",
        "Segurança do assistente: a chave da API fica só no servidor, a entrada é validada, há limite de mensagens por IP e checagem de origem. Ids de produto inventados são descartados no servidor e no navegador.",
        "Animações com GSAP e Anime.js que respeitam a preferência de movimento reduzido, e layout responsivo até 360 px.",
      ],
      results: [
        "Site oficial no ar no Netlify, com o assistente funcionando, e uma cópia estática no GitHub Pages.",
        "O assistente lê o mesmo arquivo de dados das páginas: mudou o preço no catálogo, o LU.BOT já usa o valor novo.",
      ],
    },
    en: {
      seoTitle: "lu.ricos: watch e-commerce with an AI assistant | Lúcio Costa",
      description: "Case study of lu.ricos, a watch store Lúcio Costa built with HTML, CSS and JavaScript, with WhatsApp checkout and LU.BOT, an AI sales assistant.",
      intro: "lu.ricos is my watch store. I built the whole website, from the design to the code, and then created LU.BOT, an AI sales assistant that talks to customers and looks up the store's real catalog.",
      challenge: [
        "The store sold through Instagram, WhatsApp and Mercado Livre, but it didn't have a website that matched the brand.",
        "I needed a fast storefront that was easy to update and had no server costs, plus a way to help customers choose a watch without letting the AI make up prices, discounts or delivery times.",
      ],
      solution: [
        "A website in plain HTML, CSS and JavaScript, with no frameworks and no build step. The whole catalog lives in a single data file.",
        "A cart saved in the browser that writes a message with the items and completes the order through WhatsApp.",
        "LU.BOT: a chat widget that runs on a Netlify Function. The AI can only read the store through tools (search, details, compare and show products), and only the customer can add items to the cart.",
        "Assistant security: the API key stays on the server, input is validated, there is a per-IP message limit and an origin check. Made-up product ids are dropped on the server and in the browser.",
        "Animations with GSAP and Anime.js that respect the reduced-motion setting, and a responsive layout down to 360 px.",
      ],
      results: [
        "The official site is live on Netlify with the assistant working, plus a static copy on GitHub Pages.",
        "The assistant reads the same data file as the pages: change a price in the catalog and LU.BOT uses the new value.",
      ],
    },
  },

  "gabarita": {
    techs: ["Next.js 15", "TypeScript", "Tailwind CSS", "shadcn/ui", "Supabase (Postgres, Auth, Storage, pgvector)", "Google Gemini", "Claude", "OpenAI", "ts-fsrs", "Vitest", "Playwright", "Vercel"],
    gallery: [
      { src: "assets/projects/gabarita-inicio.webp", w: 1200, h: 770, pt: "Tela inicial do Gabarita com o plano de hoje e as conversas", en: "Gabarita home screen with today's plan and conversations" },
      { src: "assets/projects/gabarita-questao.webp", w: 1200, h: 770, pt: "Questão respondida com explicação e o link para a página do material", en: "Answered question with an explanation and a link to the source page" },
      { src: "assets/projects/gabarita-plano.webp", w: 1200, h: 770, pt: "Plano de estudos dia a dia até a data da prova", en: "Day-by-day study plan up to the exam date" },
    ],
    pt: {
      seoTitle: "Gabarita: app de estudos com IA | Projeto de Lúcio Costa",
      description: "Case do Gabarita, app de estudos com IA criado por Lúcio Costa: questões com a página de origem, gabarito conferido, caderno de erros e plano até a prova.",
      intro: "O Gabarita é um app de estudo para vestibular, ENEM, concurso e faculdade. O aluno manda o material (PDF, slides, fotos do caderno, áudio ou link do YouTube) e a data da prova, e recebe um plano até o dia, questões com a página de onde saíram, gabarito conferido e um caderno de erros.",
      challenge: [
        "Gerar questões com IA é fácil. O difícil é confiar nelas: a IA pode errar o gabarito ou cobrar algo que nem está no material do aluno.",
        "Também precisava funcionar bem no celular e ter um custo baixo, inclusive na cota grátis de uma API de IA.",
      ],
      solution: [
        "Gabarito conferido às cegas: depois de gerar a questão, outra chamada da IA resolve sem ver a resposta, só com o trecho do material. Se discordar, a questão é descartada.",
        "Citação obrigatória: a IA devolve a frase do material que comprova a resposta, o código confere que ela existe no trecho e guarda a página.",
        "A resposta certa é distribuída por igual entre A, B, C e D, para o aluno não aprender a chutar.",
        "IA trocável por uma interface única: Gemini (grátis), Claude com OpenAI (pago) e uma IA de teste. Toda resposta é JSON validado com Zod.",
        "Plano até a prova feito sem IA, com uma função pura e testada que se reorganiza quando o aluno falta um dia. Revisão espaçada com FSRS.",
        "Segurança e privacidade: Row Level Security em todas as tabelas, validação em todas as rotas de API, proteção contra SSRF e recursos de LGPD, como apagar a conta com todos os dados.",
      ],
      results: [
        "180 testes de unidade, 87 testes de banco e 13 testes ponta a ponta no navegador.",
        "Em um teste com material real, mais de 40 questões conferidas à mão estavam todas com o gabarito certo.",
        "No ar na Vercel, com conta de demonstração.",
      ],
    },
    en: {
      seoTitle: "Gabarita: AI study app | A project by Lúcio Costa",
      description: "Case study of Gabarita, an AI study app built by Lúcio Costa: questions linked to the source page, checked answer keys, a mistakes notebook and a study plan.",
      intro: "Gabarita is a study app for university entrance exams, public service exams and college. Students upload their material (PDF, slides, photos of notes, audio or a YouTube link) and the exam date, and get a plan up to the day, questions linked to the page they came from, checked answer keys and a mistakes notebook.",
      challenge: [
        "Generating questions with AI is easy. Trusting them is the hard part: the AI can get the answer key wrong or ask about something that isn't in the student's material.",
        "It also had to work well on phones and keep costs low, including on the free tier of an AI API.",
      ],
      solution: [
        "Blind answer check: after a question is generated, another AI call solves it without seeing the answer, using only the source excerpt. If they disagree, the question is dropped.",
        "Required citation: the AI returns the sentence from the material that proves the answer, and the code checks that it really exists in the excerpt and stores the page.",
        "The correct option is spread evenly across A, B, C and D, so students can't learn to guess.",
        "Swappable AI behind a single interface: Gemini (free), Claude with OpenAI (paid) and a test AI. Every response is JSON validated with Zod.",
        "The study plan is built without AI, by a pure, tested function that reorganizes itself when the student misses a day. Spaced repetition with FSRS.",
        "Security and privacy: Row Level Security on every table, validation on every API route, SSRF protection and LGPD features such as deleting the account with all its data.",
      ],
      results: [
        "180 unit tests, 87 database tests and 13 end-to-end browser tests.",
        "In a test with real material, more than 40 questions checked by hand all had the right answer key.",
        "Live on Vercel, with a demo account.",
      ],
    },
  },

  "atlas-ai": {
    techs: ["Python 3.11+", "LangGraph", "LangChain", "Google Gemini", "FastAPI", "Pydantic", "SQLite", "pytest", "Docker"],
    pt: {
      seoTitle: "Atlas AI: agente de IA em Python com LangGraph | Lúcio Costa",
      description: "Case do Atlas AI, agente de IA de Lúcio Costa em Python, LangGraph, FastAPI e Gemini: escolhe ferramentas, executa, observa e tem 103 testes automatizados.",
      intro: "O Atlas AI é um agente de IA que recebe tarefas em linguagem natural, escolhe ferramentas, executa ações, observa os resultados e responde ao usuário. É um projeto de portfólio focado no back-end.",
      challenge: [
        "Eu queria entender, na prática, como um agente decide sozinho quando usar uma ferramenta, e fazer isso de um jeito seguro e testável.",
        "Os testes não podiam depender de uma chave de API nem gerar custo a cada execução.",
      ],
      solution: [
        "Loop do agente (raciocinar, agir, observar) montado com um StateGraph do LangGraph, com limite de iterações e uma mensagem clara quando o limite é atingido.",
        "Três ferramentas: uma calculadora segura que analisa a expressão sem usar eval, data e hora em qualquer fuso e um gerador de relatórios que grava só em um diretório isolado.",
        "Memória de conversa em SQLite que sobrevive a reinícios e expira sozinha. Só o servidor cria os ids de conversa, então ninguém consegue adivinhar a conversa de outra pessoa.",
        "Respostas em tempo real por Server-Sent Events e uma interface web própria, sem dependências de front-end.",
        "Validação com Pydantic, token de acesso, limite de requisições, CSP e cabeçalhos de segurança.",
      ],
      results: [
        "103 testes automatizados que rodam com um modelo falso, sem chave de API.",
        "Integração contínua no GitHub Actions e arquivos prontos para deploy com Docker e Render.",
      ],
    },
    en: {
      seoTitle: "Atlas AI: a Python AI agent with LangGraph | Lúcio Costa",
      description: "Case study of Atlas AI, Lúcio Costa's AI agent built with Python, LangGraph, FastAPI and Gemini: it picks tools, runs them, observes and has 103 automated tests.",
      intro: "Atlas AI is an AI agent that takes tasks in natural language, picks tools, runs actions, observes the results and answers the user. It's a portfolio project focused on the back end.",
      challenge: [
        "I wanted to understand, hands-on, how an agent decides on its own when to use a tool, and to build it in a safe, testable way.",
        "The tests couldn't depend on an API key or cost money on every run.",
      ],
      solution: [
        "The agent loop (reason, act, observe) is a LangGraph StateGraph, with an iteration limit and a clear message when the limit is reached.",
        "Three tools: a safe calculator that parses the expression without eval, date and time in any time zone, and a report generator that only writes to an isolated folder.",
        "Conversation memory in SQLite that survives restarts and expires on its own. Only the server creates conversation ids, so nobody can guess someone else's conversation.",
        "Real-time answers through Server-Sent Events and a custom web interface with no front-end dependencies.",
        "Pydantic validation, an access token, rate limiting, CSP and security headers.",
      ],
      results: [
        "103 automated tests that run against a fake model, with no API key.",
        "Continuous integration on GitHub Actions and ready-to-use Docker and Render deploy files.",
      ],
    },
  },

  "cumaru-interiores": {
    techs: ["HTML", "CSS", "Three.js r128", "Python", "Pillow"],
    pt: {
      seoTitle: "Cumaru Interiores: landing page com mesa 3D | Lúcio Costa",
      description: "Case da Cumaru Interiores, landing page conceito de Lúcio Costa com mesa 3D em Three.js. O modelo foi otimizado em Python de 8,9 MB para cerca de 295 KB.",
      intro: "A Cumaru Interiores é uma landing page conceito para uma marcenaria fictícia de Belém que trabalha com madeiras amazônicas. É um projeto de estudo: nomes, depoimentos e preços são fictícios.",
      challenge: [
        "A ideia era fazer uma vitrine pensada para a realidade de um pequeno negócio do Norte: celulares de entrada, internet instável e donos sem equipe técnica.",
        "O modelo 3D da mesa tinha 8,9 MB e cerca de 88 mil vértices, pesado demais para esses celulares.",
      ],
      solution: [
        "Otimização do modelo em Python, sem bibliotecas de geometria: remoção do cenário, redução da malha por agrupamento de vértices, triangulação sem faces degeneradas e coordenadas de textura geradas por projeção.",
        "Os dados do modelo foram empacotados em binário e embutidos no HTML, junto com as imagens. A página funciona offline.",
        "Renderização com Three.js, textura de madeira e correção de cor.",
        "No celular, o conteúdo segue a ordem título, modelo 3D, descrição e botões. As animações respeitam a preferência de movimento reduzido.",
      ],
      results: [
        "O modelo caiu de 8,9 MB para cerca de 295 KB, com aproximadamente 9,3 mil vértices.",
        "Um único arquivo estático, sem dependências nem etapa de build.",
      ],
    },
    en: {
      seoTitle: "Cumaru Interiores: landing page with a 3D table | Lúcio Costa",
      description: "Case study of Cumaru Interiores, a concept landing page by Lúcio Costa with a 3D table in Three.js. The model was optimized in Python from 8.9 MB to about 295 KB.",
      intro: "Cumaru Interiores is a concept landing page for a fictional woodworking studio in Belém that works with Amazonian woods. It's a study project: names, testimonials and prices are fictional.",
      challenge: [
        "The goal was a storefront designed for a small business in northern Brazil: entry-level phones, unstable internet and owners with no tech team.",
        "The 3D model of the table was 8.9 MB with about 88,000 vertices, far too heavy for those phones.",
      ],
      solution: [
        "Model optimization in Python, without geometry libraries: removing the scene, reducing the mesh with vertex clustering, triangulating without degenerate faces and generating texture coordinates by projection.",
        "The model data was packed as binary and embedded in the HTML, along with the images. The page works offline.",
        "Rendering with Three.js, a wood texture and color correction.",
        "On phones the content follows the order title, 3D model, description and buttons. Animations respect the reduced-motion setting.",
      ],
      results: [
        "The model went from 8.9 MB to about 295 KB, with roughly 9,300 vertices.",
        "A single static file, with no dependencies and no build step.",
      ],
    },
  },

  "patas-vet": {
    techs: ["HTML", "CSS", "JavaScript", "Google Fonts"],
    pt: {
      seoTitle: "Patas Vet: site de clínica veterinária | Lúcio Costa",
      description: "Case do Patas Vet, site institucional criado por Lúcio Costa para uma clínica veterinária em Belém, com serviços, depoimentos e agendamento pelo WhatsApp.",
      intro: "O Patas Vet é um site institucional para uma clínica veterinária em Belém. Ele apresenta a clínica e os serviços e leva o tutor direto para o agendamento pelo WhatsApp.",
      challenge: [
        "Quem procura uma clínica veterinária quer saber rápido o que ela oferece e como marcar um horário, quase sempre pelo celular.",
      ],
      solution: [
        "Página única com as seções Sobre, Serviços, Depoimentos e Contato.",
        "Botões de agendamento pelo WhatsApp no topo, no início da página, em cada serviço e no contato, com a mensagem já escrita.",
        "Identidade visual própria em azul e verde, com as fontes Fraunces e DM Sans.",
        "Foco visível para quem navega pelo teclado e animações desligadas para quem prefere movimento reduzido.",
      ],
      results: [
        "Site leve, em um único arquivo HTML, publicado no GitHub Pages.",
      ],
    },
    en: {
      seoTitle: "Patas Vet: veterinary clinic website | Lúcio Costa",
      description: "Case study of Patas Vet, a business website Lúcio Costa built for a veterinary clinic in Belém, Brazil, with services, testimonials and WhatsApp booking.",
      intro: "Patas Vet is a business website for a veterinary clinic in Belém, Brazil. It presents the clinic and its services and takes pet owners straight to booking through WhatsApp.",
      challenge: [
        "People looking for a vet want to know quickly what the clinic offers and how to book, almost always on their phones.",
      ],
      solution: [
        "A single page with About, Services, Testimonials and Contact sections.",
        "WhatsApp booking buttons in the header, at the top of the page, on each service and in the contact section, with the message already written.",
        "Its own visual identity in blue and green, with the Fraunces and DM Sans typefaces.",
        "Visible focus for keyboard users and animations turned off for people who prefer reduced motion.",
      ],
      results: [
        "A lightweight site in a single HTML file, published on GitHub Pages.",
      ],
    },
  },

  "livros-ebook": {
    techs: ["Claude Code", "Engenharia de prompts", "Subagentes", "Markdown"],
    techsEn: ["Claude Code", "Prompt engineering", "Subagents", "Markdown"],
    pt: {
      seoTitle: "LivrosEbook: agente de escrita com Claude Code | Lúcio Costa",
      description: "Case do LivrosEbook, agente literário criado por Lúcio Costa no Claude Code, com subagente, comandos próprios e bíblia do livro como memória entre capítulos.",
      intro: "O LivrosEbook é um agente de escrita de ficção configurado no Claude Code. Ele funciona como parceiro de criação: planeja o livro, escreve capítulos, revisa e guarda tudo o que já aconteceu na história.",
      challenge: [
        "Em um livro longo, a IA esquece fatos, mistura a cronologia e perde as pistas plantadas em capítulos anteriores.",
        "Também era preciso evitar o texto genérico de IA e manter uma identidade própria em cada livro.",
      ],
      solution: [
        "Prompt mestre com identidade, regras e método de trabalho, mais um checklist de revisão aplicado a todo capítulo antes da entrega.",
        "Bíblia do livro como memória: fatos, cronologia, personagens, pistas e pendências ficam registrados e são atualizados a cada capítulo.",
        "DNA literário com eixos ajustáveis (romance, suspense e humor) e um protocolo de pista dupla para as reviravoltas.",
        "Subagente romancista e seis comandos próprios: /novo-livro, /capitulo, /revisar, /biblia, /dna e /tendencias.",
      ],
      results: [
        "Um agente reutilizável: abrir o repositório no Claude Code já carrega tudo, e o prompt também funciona em outros chats.",
      ],
    },
    en: {
      seoTitle: "LivrosEbook: a Claude Code writing agent | Lúcio Costa",
      description: "Case study of LivrosEbook, a fiction-writing agent Lúcio Costa built in Claude Code, with a subagent, custom commands and a story bible as memory between chapters.",
      intro: "LivrosEbook is a fiction-writing agent set up in Claude Code. It works as a creative partner: it plans the book, writes chapters, revises them and keeps track of everything that has happened in the story.",
      challenge: [
        "In a long book, AI forgets facts, mixes up the timeline and loses clues planted in earlier chapters.",
        "It also had to avoid generic AI writing and keep a distinct identity for each book.",
      ],
      solution: [
        "A master prompt with identity, rules and a working method, plus a revision checklist applied to every chapter before delivery.",
        "A story bible as memory: facts, timeline, characters, clues and open threads are recorded and updated after each chapter.",
        "A literary DNA with adjustable axes (romance, suspense and humor) and a double-clue protocol for plot twists.",
        "A novelist subagent and six custom commands: /novo-livro, /capitulo, /revisar, /biblia, /dna and /tendencias.",
      ],
      results: [
        "A reusable agent: opening the repository in Claude Code loads everything, and the prompt also works in other chats.",
      ],
    },
  },
};
