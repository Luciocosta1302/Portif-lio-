#!/usr/bin/env node
/* =========================================================
   GERADOR DO SITE (SEO)
   Rode na pasta do projeto:   node tools/build.mjs
   Não precisa instalar nada (só Node 18+).

   O que ele faz:
   - grava no HTML o conteúdo que hoje vem do data.js (projetos,
     stack, experiência, certificados), para o Google ler sem JS;
   - monta título, descrição, URL canônica, hreflang, Open Graph,
     Twitter Cards e dados estruturados (JSON-LD) de cada página;
   - cria as páginas de projeto (projetos/ e projects/);
   - cria as páginas de artigos (artigos/ e articles/);
   - cria o 404.html e o sitemap.xml;
   - troca o ?v=... dos arquivos CSS/JS sozinho quando eles mudam.
   ========================================================= */
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import crypto from "node:crypto";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const rd = (f) => fs.readFileSync(path.join(ROOT, f), "utf8");
const exists = (f) => fs.existsSync(path.join(ROOT, f));
const today = new Date().toISOString().slice(0, 10);
const year = today.slice(0, 4);

/* ---------- carregar os arquivos de conteúdo ---------- */
function load(files, names) {
  const ctx = vm.createContext({});
  for (const f of files) vm.runInContext(rd(f), ctx, { filename: f });
  return vm.runInContext(`({ ${names.join(", ")} })`, ctx);
}
const { SITE } = load(["content/site.js"], ["SITE"]);
const { PROJECT_PAGES } = load(["content/projetos.js"], ["PROJECT_PAGES"]);
const { ARTICLES } = load(["content/artigos.js"], ["ARTICLES"]);
const { ICONS } = load(["icons.js"], ["ICONS"]);
const DATA_NAMES = ["WORK", "OTHER", "STACK", "EXPERIENCE", "EDUCATION", "CERTS"];
const DATA = { pt: load(["data.js"], DATA_NAMES), en: load(["data-en.js"], DATA_NAMES) };
const { R } = load(["render.js"], ["R"]);

const esc = R.esc;
const U = SITE.url;                                   // https://.../Portif-lio-/
const ROOT_PATH = new URL(U).pathname;                // /Portif-lio-/
const abs = (p = "") => U + p.replace(/^\.?\//, "");
const PERSON_ID = U + "#lucio-costa";
const WEBSITE_ID = U + "#website";
const LOCALE = { pt: "pt_BR", en: "en_US" };
const HREFLANG = { pt: "pt-BR", en: "en" };

/* ---------- conferências ---------- */
const problems = [];
for (const lang of ["pt", "en"]) {
  for (const p of DATA[lang].WORK) {
    if (!p.slug) problems.push(`${lang}: projeto "${p.title}" sem slug`);
    else if (!PROJECT_PAGES[p.slug]) problems.push(`content/projetos.js: falta o texto de "${p.slug}"`);
    else if (!PROJECT_PAGES[p.slug][lang]) problems.push(`content/projetos.js: "${p.slug}" sem a parte "${lang}"`);
    if (!exists(p.image)) problems.push(`imagem não encontrada: ${p.image}`);
  }
}
for (const a of ARTICLES) {
  if (!/^[a-z0-9-]+$/.test(a.slug || "")) problems.push(`artigo com slug inválido: "${a.slug}"`);
  if (!a.pt) problems.push(`artigo "${a.slug}" sem a parte "pt"`);
  if (!/^\d{4}-\d\d-\d\d$/.test(a.date || "")) problems.push(`artigo "${a.slug}" sem data AAAA-MM-DD`);
}
if (problems.length) { console.error("Corrija antes de gerar:\n- " + problems.join("\n- ")); process.exit(1); }

/* ---------- versões dos arquivos (?v=) ---------- */
const ASSETS = ["style.css", "render.js", "icons.js", "data.js", "data-en.js", "script.js"];
const VER = Object.fromEntries(ASSETS.map((f) => [f, crypto.createHash("sha1").update(rd(f)).digest("hex").slice(0, 8)]));
const versioned = (html) => html.replace(/((?:\.\.\/|\/[^"']*\/)?)(style\.css|render\.js|icons\.js|data\.js|data-en\.js|script\.js)(\?v=[^"']*)?(["'])/g,
  (m, pre, f, _v, q) => `${pre}${f}?v=${VER[f]}${q}`);

/* ---------- utilidades de HTML ---------- */
function inject(html, name, content, file) {
  const re = new RegExp(`(<!-- build:${name} -->)[\\s\\S]*?(<!-- /build:${name} -->)`);
  if (!re.test(html)) throw new Error(`${file}: marcador build:${name} não encontrado`);
  return html.replace(re, (m, a, b) => `${a}${content}${b}`);
}
const json = (o) => JSON.stringify(o, null, 2).replace(/</g, "\\u003c");
const ldScript = (graph) => `<script type="application/ld+json">\n${json({ "@context": "https://schema.org", "@graph": graph })}\n  </script>`;
const STAMP = "__DATA_ATUALIZADA__";

/* ---------- artigos publicados ---------- */
const articlesIn = (lang) => ARTICLES.filter((a) => a[lang]).sort((a, b) => b.date.localeCompare(a.date));
const hasArticles = { pt: articlesIn("pt").length > 0, en: articlesIn("en").length > 0 };

/* ---------- textos fixos ---------- */
const L = {
  pt: {
    skip: "Pular para o conteúdo", home: "Início", homeLabel: "Lúcio Costa, início", nav: "Principal", menu: "Abrir menu",
    work: "Trabalhos", about: "Sobre", exp: "Experiência", certs: "Certificados", contact: "Contato", articles: "Artigos",
    projects: "Projetos", other: "English", otherLang: "en", resume: "Currículo ↓", resumeFile: "assets/curriculo-lucio-costa.pdf",
    status: "ABERTO A ESTÁGIO", depth: "PROFUNDIDADE", credits: "Imagens de fundo: NASA, ESA / Hubble", pause: "Pausar animação do fundo",
    top: "Voltar ao topo ↑", breadcrumb: "Navegação estrutural", facts: "Ficha do projeto", author: "Autoria", yearL: "Ano", type: "Tipo",
    techs: "Tecnologias", links: "Links", challenge: "O desafio", solution: "A solução", results: "Resultados", screens: "Telas",
    more: "Outros projetos", prev: "← Anterior", next: "Próximo →", allProjects: "Ver todos os projetos", site: "Site no ar ↗", code: "Código no GitHub ↗",
    cta: "Tem um projeto ou uma vaga?", ctaLink: "Vamos conversar →", articlesTitle: "Artigos",
    articlesIntro: "Textos sobre desenvolvimento, IA e os bastidores dos meus projetos.",
    noArticles: "Nenhum artigo publicado ainda. Os primeiros textos estão sendo escritos.", published: "Publicado em", updated: "atualizado em",
    readMore: "Ler artigo →", backArticles: "← Todos os artigos", notFound: "Página não encontrada",
    notFoundText: "Este endereço não existe ou mudou de lugar.", backHome: "Voltar ao início", seeProjects: "Ver projetos",
    dateFmt: "pt-BR",
  },
  en: {
    skip: "Skip to content", home: "Home", homeLabel: "Lúcio Costa, home", nav: "Main", menu: "Open menu",
    work: "Work", about: "About", exp: "Experience", certs: "Certificates", contact: "Contact", articles: "Articles",
    projects: "Projects", other: "Português", otherLang: "pt-BR", resume: "Resume ↓", resumeFile: "assets/resume-lucio-costa.pdf",
    status: "OPEN TO INTERNSHIPS", depth: "DEPTH", credits: "Background images: NASA, ESA / Hubble", pause: "Pause background animation",
    top: "Back to top ↑", breadcrumb: "Breadcrumb", facts: "Project facts", author: "Author", yearL: "Year", type: "Type",
    techs: "Technologies", links: "Links", challenge: "The challenge", solution: "The solution", results: "Results", screens: "Screens",
    more: "More projects", prev: "← Previous", next: "Next →", allProjects: "See all projects", site: "Live site ↗", code: "Code on GitHub ↗",
    cta: "Have a project or an opening?", ctaLink: "Let's talk →", articlesTitle: "Articles",
    articlesIntro: "Writing about development, AI and how my projects were built.",
    noArticles: "No articles published yet. The first ones are being written.", published: "Published on", updated: "updated on",
    readMore: "Read article →", backArticles: "← All articles", notFound: "Page not found",
    notFoundText: "This address doesn't exist or has moved.", backHome: "Back to home", seeProjects: "See projects",
    dateFmt: "en-US",
  },
};
const fmtDate = (d, lang) => new Intl.DateTimeFormat(L[lang].dateFmt, { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(d + "T12:00:00Z"));

/* ---------- caminhos de cada página (relativos à raiz do site) ---------- */
const P = {
  home: { pt: "", en: "en.html" },
  projects: { pt: "projetos.html", en: "projects.html" },
  articles: { pt: "artigos/", en: "articles/" },
  project: (slug) => ({ pt: `projetos/${slug}.html`, en: `projects/${slug}.html` }),
  article: (slug) => ({ pt: `artigos/${slug}.html`, en: `articles/${slug}.html` }),
};

/* ---------- <head>: SEO ---------- */
function seoHead({ lang, title, description, path: p, alt, image, imageAlt, type = "website", graph, index = true, verify = false }) {
  const img = image || { src: SITE.ogImage.src, width: SITE.ogImage.width, height: SITE.ogImage.height };
  const other = lang === "pt" ? "en" : "pt";
  const lines = [
    `<title>${esc(title)}</title>`,
    `<meta name="description" content="${esc(description)}" />`,
    `<meta name="robots" content="${index ? "index, follow, max-image-preview:large" : "noindex, follow"}" />`,
    `<meta name="author" content="${esc(SITE.name)}" />`,
    `<link rel="canonical" href="${abs(p)}" />`,
  ];
  if (alt != null && index) {
    lines.push(`<link rel="alternate" hreflang="${HREFLANG[lang]}" href="${abs(p)}" />`);
    lines.push(`<link rel="alternate" hreflang="${HREFLANG[other]}" href="${abs(alt)}" />`);
    lines.push(`<link rel="alternate" hreflang="x-default" href="${abs(lang === "pt" ? p : alt)}" />`);
  }
  lines.push(
    `<meta property="og:type" content="${type}" />`,
    `<meta property="og:site_name" content="${esc(SITE.name)}" />`,
    `<meta property="og:locale" content="${LOCALE[lang]}" />`,
  );
  if (alt != null && index) lines.push(`<meta property="og:locale:alternate" content="${LOCALE[other]}" />`);
  lines.push(
    `<meta property="og:title" content="${esc(title)}" />`,
    `<meta property="og:description" content="${esc(description)}" />`,
    `<meta property="og:url" content="${abs(p)}" />`,
    `<meta property="og:image" content="${abs(img.src)}" />`,
    `<meta property="og:image:width" content="${img.width}" />`,
    `<meta property="og:image:height" content="${img.height}" />`,
    `<meta property="og:image:alt" content="${esc(imageAlt || title)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(title)}" />`,
    `<meta name="twitter:description" content="${esc(description)}" />`,
    `<meta name="twitter:image" content="${abs(img.src)}" />`,
    `<meta name="twitter:image:alt" content="${esc(imageAlt || title)}" />`,
  );
  if (verify && SITE.googleSiteVerification) lines.push(`<meta name="google-site-verification" content="${esc(SITE.googleSiteVerification)}" />`);
  if (graph) lines.push(ldScript(graph));
  return "\n  " + lines.join("\n  ") + "\n  ";
}

/* ---------- dados estruturados ---------- */
const personRef = { "@id": PERSON_ID };
const websiteNode = () => ({
  "@type": "WebSite", "@id": WEBSITE_ID, url: U, name: SITE.name,
  inLanguage: ["pt-BR", "en"], publisher: personRef,
});
const personNode = (lang) => {
  const home = SITE.pages.home[lang];
  return {
    "@type": "Person", "@id": PERSON_ID, name: SITE.name, url: U,
    image: { "@type": "ImageObject", url: abs(SITE.image), width: 900, height: 1258 },
    jobTitle: home.jobTitle, description: home.bio,
    email: `mailto:${SITE.email}`,
    address: { "@type": "PostalAddress", addressLocality: SITE.address.locality, addressRegion: SITE.address.region, addressCountry: SITE.address.country },
    affiliation: { "@type": "CollegeOrUniversity", name: SITE.university.name, url: SITE.university.url },
    knowsAbout: lang === "en" ? SITE.knowsAboutEn : SITE.knowsAbout,
    sameAs: SITE.sameAs,
  };
};
const crumbs = (lang, items) => ({
  "@type": "BreadcrumbList",
  itemListElement: items.map(([name, p], i) => ({ "@type": "ListItem", position: i + 1, name, item: abs(p) })),
});

/* ---------- pedaços de página (cabeçalho e rodapé) ---------- */
function header(lang, base, { altHref, current }) {
  const t = L[lang];
  const h = (p) => base + p;
  const home = lang === "pt" ? "" : "en.html";
  const links = [
    [h(home + "#trabalhos"), t.work], [h(home + "#sobre"), t.about], [h(home + "#experiencia"), t.exp],
    [h(home + "#certificados"), t.certs], [h(home + "#contato"), t.contact],
  ];
  if (hasArticles[lang]) links.push([h(P.articles[lang]), t.articles]);
  const nav = links.map(([href, name]) => `<a href="${href}" data-roll="${name}"${current === name ? ' aria-current="page"' : ""}>${name}</a>`).join("\n        ");
  return `<header class="top">
    <div class="hud-bar mono" aria-hidden="true">
      <span><i>LOCAL::</i><b class="js-clock">--:--</b> BRT</span>
      <span><i>STATUS::</i><b>${t.status}</b></span>
      <span class="hide-sm"><i>BASE::</i><b>MARABÁ · PA</b></span>
      <span class="hide-sm"><i>FOCO::</i><b>WEB + IA</b></span>
    </div>
    <div class="top-row">
      <a href="${h(home) || "./"}" class="brand" translate="no" aria-label="${t.homeLabel}"><span>L</span><span>C</span></a>
      <nav class="nav" aria-label="${t.nav}">
        ${nav}
        <a href="${altHref}" hreflang="${t.otherLang}" lang="${t.otherLang}" data-roll="${t.other}">${t.other}</a>
      </nav>
      <a class="cta-pill" href="${h(t.resumeFile)}" download>${t.resume}</a>
      <button class="menu-btn" aria-label="${t.menu}" aria-expanded="false"><span></span><span></span></button>
    </div>
  </header>

  <div class="hud-foot mono" aria-hidden="true">
    <span>GMT-3 MARABÁ <b class="js-clock">--:--</b></span>
    <span><b id="cx">0000</b> X <b id="cy">0000</b> Y</span>
    <span>${t.depth} <b id="depth">000</b>%</span>
  </div>`;
}
function footer(lang) {
  const t = L[lang];
  return `<footer class="wrap footer mono">
    <span>© <span id="year">${year}</span> ${esc(SITE.name)}</span>
    <span>${t.credits}</span>
    <button class="motion-toggle" type="button" aria-pressed="false">${t.pause}</button>
    <a href="#topo">${t.top}</a>
  </footer>`;
}
function page({ lang, base, head, altHref, current, main }) {
  const t = L[lang];
  return `<!doctype html>
<html lang="${HREFLANG[lang]}">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <script>document.documentElement.classList.add("js")</script>
  <!-- atualizado: ${STAMP} -->${head}<meta name="theme-color" content="#08090c" />
  <link rel="icon" href="${base}assets/favicon.svg" type="image/svg+xml" />
  <link rel="apple-touch-icon" href="${base}assets/apple-touch-icon.png" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600&family=Geist+Mono:wght@400;500&display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="${base}style.css" />
</head>
<body>
  <a class="skip" href="#topo">${t.skip}</a>
  <div class="sky" aria-hidden="true">
    <canvas id="stars"></canvas>
    <div class="space" id="space"></div>
    <div class="veil"></div>
    <div class="grain"></div>
  </div>

  ${header(lang, base, { altHref, current })}

  <main id="topo">
${main}
  </main>

  ${footer(lang)}

  <script src="${base}render.js"></script>
  <script src="${base}script.js"></script>
</body>
</html>
`;
}

/* ---------- gravação (mantém a data se o conteúdo não mudou) ---------- */
const written = [];   // { path, lastmod, index, alt, images }
function normalize(html) {
  return html
    .replace(/<!-- atualizado: [^ ]+ -->/, "")
    .replace(/"dateModified": "[^"]*"/g, "")
    .replace(/\?v=[0-9a-f]+/g, "");
}
function save(file, html, meta = {}) {
  const full = path.join(ROOT, file);
  let stamp = today;
  if (fs.existsSync(full)) {
    const old = fs.readFileSync(full, "utf8");
    const oldStamp = (old.match(/<!-- atualizado: (\d{4}-\d\d-\d\d) -->/) || [])[1];
    const candidate = versioned(html.replaceAll(STAMP, oldStamp || today));
    if (oldStamp && normalize(old) === normalize(candidate)) stamp = oldStamp;
  }
  const out = versioned(html.replaceAll(STAMP, stamp));
  fs.mkdirSync(path.dirname(full), { recursive: true });
  const changed = !fs.existsSync(full) || fs.readFileSync(full, "utf8") !== out;
  if (changed) fs.writeFileSync(full, out);
  written.push({ file, lastmod: stamp, changed, ...meta });
}

/* =========================================================
   1. PÁGINAS INICIAIS (index.html e en.html)
   ========================================================= */
for (const lang of ["pt", "en"]) {
  const file = lang === "pt" ? "index.html" : "en.html";
  const p = P.home[lang], alt = P.home[lang === "pt" ? "en" : "pt"];
  const meta = SITE.pages.home[lang];
  const D = DATA[lang];
  const V = R.make(lang);
  const first = D.WORK[0];
  const graph = [
    websiteNode(),
    {
      "@type": "ProfilePage", "@id": abs(p) + "#profilepage", url: abs(p), name: meta.title, description: meta.description,
      inLanguage: HREFLANG[lang], isPartOf: { "@id": WEBSITE_ID }, mainEntity: personRef, about: personRef,
      primaryImageOfPage: { "@type": "ImageObject", url: abs(SITE.image) },
      dateModified: STAMP,
    },
    personNode(lang),
  ];
  let html = rd(file).replace(/<!-- atualizado: [^ ]+ -->/, `<!-- atualizado: ${STAMP} -->`);
  html = inject(html, "seo", seoHead({ lang, title: meta.title, description: meta.description, path: p, alt, imageAlt: meta.title, type: "profile", graph, verify: true }), file);
  html = inject(html, "nav-articles", hasArticles[lang] ? `\n        <a href="${P.articles[lang]}" data-roll="${L[lang].articles}">${L[lang].articles}</a>` : "", file);
  html = inject(html, "sc-cards", V.showcaseCards(D.WORK), file);
  html = inject(html, "sc-dots", V.showcaseDots(D.WORK), file);
  html = inject(html, "sc-index", `N°01 / ${R.pad(D.WORK.length)} · ${esc(first.year)}`, file);
  html = inject(html, "sc-title", esc(first.title), file);
  html = inject(html, "sc-role", esc(first.role), file);
  html = inject(html, "sc-desc", esc(first.desc), file);
  html = inject(html, "sc-tags", first.tags.map(esc).join(" · "), file);
  html = inject(html, "sc-links", V.linksOf(first), file);
  html = inject(html, "sc-total", R.pad(D.WORK.length), file);
  html = inject(html, "stack", V.stack(D.STACK, ICONS), file);
  html = inject(html, "experience", V.timeline(D.EXPERIENCE), file);
  html = inject(html, "education", V.timeline(D.EDUCATION), file);
  html = inject(html, "certs", V.certs(D.CERTS, "done"), file);
  html = html.replace(/<span id="year">\d*<\/span>/, `<span id="year">${year}</span>`);
  save(file, html, { index: true, alt, lang, path: p, images: [SITE.image] });
}

/* =========================================================
   2. TODOS OS PROJETOS (projetos.html e projects.html)
   ========================================================= */
for (const lang of ["pt", "en"]) {
  const file = P.projects[lang];
  const p = file, alt = P.projects[lang === "pt" ? "en" : "pt"];
  const meta = SITE.pages.projects[lang];
  const D = DATA[lang];
  const V = R.make(lang);
  const graph = [
    websiteNode(),
    { "@type": "Person", "@id": PERSON_ID, name: SITE.name, url: U },
    {
      "@type": "CollectionPage", "@id": abs(p) + "#webpage", url: abs(p), name: meta.title, description: meta.description,
      inLanguage: HREFLANG[lang], isPartOf: { "@id": WEBSITE_ID }, about: personRef, author: personRef, dateModified: STAMP,
      mainEntity: {
        "@type": "ItemList", numberOfItems: D.WORK.length,
        itemListElement: D.WORK.map((w, i) => ({ "@type": "ListItem", position: i + 1, name: w.title, url: abs(P.project(w.slug)[lang]) })),
      },
    },
    crumbs(lang, [[L[lang].home, P.home[lang]], [L[lang].projects, p]]),
  ];
  let html = rd(file).replace(/<!-- atualizado: [^ ]+ -->/, `<!-- atualizado: ${STAMP} -->`);
  html = inject(html, "seo", seoHead({ lang, title: meta.title, description: meta.description, path: p, alt, graph }), file);
  html = inject(html, "nav-articles", hasArticles[lang] ? `\n        <a href="${P.articles[lang]}" data-roll="${L[lang].articles}">${L[lang].articles}</a>` : "", file);
  html = inject(html, "work-count", `(${R.pad(D.WORK.length)})`, file);
  html = inject(html, "work", V.work(D.WORK), file);
  html = inject(html, "other-count", `(${R.pad(D.OTHER.length)})`, file);
  html = inject(html, "other", V.other(D.OTHER), file);
  html = html.replace(/<span id="year">\d*<\/span>/, `<span id="year">${year}</span>`);
  save(file, html, { index: true, alt, lang, path: p, images: D.WORK.map((w) => w.image) });
}

/* =========================================================
   3. PÁGINA DE CADA PROJETO
   ========================================================= */
for (const lang of ["pt", "en"]) {
  const t = L[lang];
  const D = DATA[lang];
  const base = "../";
  D.WORK.forEach((w, i) => {
    const c = PROJECT_PAGES[w.slug];
    const tx = c[lang];
    const p = P.project(w.slug)[lang], alt = P.project(w.slug)[lang === "pt" ? "en" : "pt"];
    const techs = (lang === "en" && c.techsEn) || c.techs || w.tags;
    const og = exists(`assets/og/${w.slug}.jpg`) ? { src: `assets/og/${w.slug}.jpg`, width: 1200, height: 630 } : null;
    const prev = D.WORK[(i - 1 + D.WORK.length) % D.WORK.length], next = D.WORK[(i + 1) % D.WORK.length];
    const projUrl = abs(p);
    const graph = [
      websiteNode(),
      { "@type": "Person", "@id": PERSON_ID, name: SITE.name, url: U, sameAs: SITE.sameAs },
      {
        "@type": "WebPage", "@id": projUrl + "#webpage", url: projUrl, name: tx.seoTitle, description: tx.description,
        inLanguage: HREFLANG[lang], isPartOf: { "@id": WEBSITE_ID }, author: personRef,
        mainEntity: { "@id": projUrl + "#projeto" }, primaryImageOfPage: { "@type": "ImageObject", url: abs(w.image) },
        dateModified: STAMP,
      },
      {
        "@type": "CreativeWork", "@id": projUrl + "#projeto", name: w.title, headline: tx.seoTitle, description: tx.intro,
        abstract: w.desc, inLanguage: HREFLANG[lang], author: personRef, creator: personRef,
        image: { "@type": "ImageObject", url: abs(w.image), width: 1200, height: 750, caption: w.alt },
        keywords: techs.join(", "),
        ...(/^\d{4}/.test(w.year) ? { dateCreated: w.year.slice(0, 4) } : {}),
        ...(w.live || w.code ? { url: w.live || w.code } : {}),
        ...((w.live && w.code) ? { sameAs: [w.code] } : {}),
      },
      crumbs(lang, [[t.home, P.home[lang]], [t.projects, P.projects[lang]], [w.title, p]]),
    ];
    const head = seoHead({ lang, title: tx.seoTitle, description: tx.description, path: p, alt, image: og, imageAlt: w.alt, type: "article", graph });
    const links = [
      w.live && `<a href="${esc(w.live)}" target="_blank" rel="noopener">${t.site}</a>`,
      w.code && `<a href="${esc(w.code)}" target="_blank" rel="noopener">${t.code}</a>`,
    ].filter(Boolean).join(" &nbsp;·&nbsp; ");
    const fact = (k, v) => `\n        <li><div class="row"><span class="mono">${k}</span><span>${v}</span></div></li>`;
    const paras = (arr) => arr.map((x) => `\n        <p>${esc(x)}</p>`).join("");
    const bullets = (arr) => `\n        <ul>${arr.map((x) => `\n          <li>${esc(x)}</li>`).join("")}\n        </ul>`;
    const gallery = (c.gallery || []).map((g) => `
        <figure class="reveal">
          <div class="thumb" style="aspect-ratio:${g.w} / ${g.h}"><img src="${base}${g.src}" srcset="${base}${g.src.replace(".webp", "-600.webp")} 600w, ${base}${g.src} 1200w" sizes="(max-width: 680px) 92vw, 400px" alt="${esc(g[lang])}" loading="lazy" decoding="async" width="${g.w}" height="${g.h}" /></div>
          <figcaption class="mono">${esc(g[lang])}</figcaption>
        </figure>`).join("");
    const main = `    <article>
      <section class="wrap page-head">
        <nav aria-label="${t.breadcrumb}">
          <ol class="crumbs mono">
            <li><a href="${base}${P.home[lang] || "./"}">${t.home}</a></li>
            <li><a href="${base}${P.projects[lang]}">${t.projects}</a></li>
            <li aria-current="page" translate="no">${esc(w.title)}</li>
          </ol>
        </nav>
        <h1 class="page-title" data-scramble translate="no">${esc(w.title)}</h1>
        <p class="page-intro">${esc(tx.intro)}</p>
        <figure class="case-cover">
          <div class="thumb"><img src="${base}${w.image}" srcset="${R.srcsetOf(base + w.image)}" sizes="(max-width: 1240px) 92vw, 1160px" alt="${esc(w.alt)}" width="1200" height="750" fetchpriority="high" decoding="async" /></div>
        </figure>
      </section>

      <section class="wrap section">
        <div class="label"><h2 data-scramble>${t.facts}</h2></div>
        <ul class="rows case-facts">${fact(t.author, `${esc(SITE.name)} · ${esc(w.role)}`)}${fact(t.yearL, esc(w.year))}${w.chip ? fact(t.type, esc(w.chip)) : ""}${fact(t.techs, techs.map(esc).join(" · "))}${links ? fact(t.links, links) : ""}
        </ul>

        <div class="label sub"><h2 data-scramble>${t.challenge}</h2></div>
        <div class="prose reveal">${paras(tx.challenge)}
        </div>

        <div class="label sub"><h2 data-scramble>${t.solution}</h2></div>
        <div class="prose reveal">${bullets(tx.solution)}
        </div>

        <div class="label sub"><h2 data-scramble>${t.results}</h2></div>
        <div class="prose reveal">${bullets(tx.results)}
        </div>
${gallery ? `
        <div class="label sub"><h2 data-scramble>${t.screens}</h2></div>
        <div class="case-gallery">${gallery}
        </div>
` : ""}
        <div class="label sub"><h2 data-scramble>${t.more}</h2><a class="mono label-link" href="${base}${P.projects[lang]}">${t.allProjects} →</a></div>
        <nav class="case-next" aria-label="${t.more}">
          <a href="${base}${P.project(prev.slug)[lang]}"><span class="mono">${t.prev}</span>${esc(prev.title)}</a>
          <a href="${base}${P.project(next.slug)[lang]}"><span class="mono">${t.next}</span>${esc(next.title)}</a>
        </nav>

        <p class="prose" style="margin-top:72px"><strong>${t.cta}</strong> <a href="${base}${P.home[lang]}#contato">${t.ctaLink}</a></p>
      </section>
    </article>`;
    const imgs = [w.image, ...(c.gallery || []).map((g) => g.src)];
    save(p, page({ lang, base, head, altHref: `${base}${alt}`, main }), { index: true, alt, lang, path: p, images: imgs });
  });
}

/* =========================================================
   4. ARTIGOS
   ========================================================= */
for (const lang of ["pt", "en"]) {
  const t = L[lang];
  const list = articlesIn(lang);
  const base = "../";
  const idx = P.articles[lang], altIdx = P.articles[lang === "pt" ? "en" : "pt"];
  const meta = SITE.pages.articles[lang];
  const indexable = list.length > 0;
  const items = list.map((a) => `
        <li class="reveal"><div class="row">
          <span><a href="${a.slug}.html">${esc(a[lang].title)}</a></span><span>${esc(a[lang].description)}</span><span class="mono">${fmtDate(a.date, lang)}</span><span class="mono"><a href="${a.slug}.html">${t.readMore}</a></span>
        </div></li>`).join("");
  const graph = [
    websiteNode(),
    { "@type": "Person", "@id": PERSON_ID, name: SITE.name, url: U },
    {
      "@type": "Blog", "@id": abs(idx) + "#blog", url: abs(idx), name: meta.title, description: meta.description,
      inLanguage: HREFLANG[lang], isPartOf: { "@id": WEBSITE_ID }, author: personRef, publisher: personRef,
      blogPost: list.map((a) => ({ "@id": abs(P.article(a.slug)[lang]) + "#artigo" })),
    },
    crumbs(lang, [[t.home, P.home[lang]], [t.articles, idx]]),
  ];
  const head = seoHead({ lang, title: meta.title, description: meta.description, path: idx, alt: (hasArticles.pt && hasArticles.en) ? altIdx : null, graph, index: indexable });
  const main = `    <section class="wrap page-head">
      <nav aria-label="${t.breadcrumb}">
        <ol class="crumbs mono">
          <li><a href="${base}${P.home[lang] || "./"}">${t.home}</a></li>
          <li aria-current="page">${t.articles}</li>
        </ol>
      </nav>
      <h1 class="page-title" data-scramble>${t.articlesTitle}</h1>
      <p class="page-intro">${t.articlesIntro}</p>
    </section>

    <section class="wrap section">
      ${list.length ? `<ul class="rows">${items}\n      </ul>` : `<p class="empty-note">${t.noArticles}</p>`}
    </section>`;
  save(idx + "index.html", page({ lang, base, head, altHref: `${base}${hasArticles[lang === "pt" ? "en" : "pt"] ? altIdx : P.home[lang === "pt" ? "en" : "pt"]}`, current: t.articles, main }),
    { index: indexable, alt: (hasArticles.pt && hasArticles.en) ? altIdx : null, lang, path: idx, images: [] });

  for (const a of list) {
    const tx = a[lang];
    const p = P.article(a.slug)[lang];
    const altP = a[lang === "pt" ? "en" : "pt"] ? P.article(a.slug)[lang === "pt" ? "en" : "pt"] : null;
    const image = a.image && exists(a.image) ? a.image : SITE.ogImage.src;
    const modified = a.updated || a.date;
    const graph = [
      websiteNode(),
      { "@type": "Person", "@id": PERSON_ID, name: SITE.name, url: U, sameAs: SITE.sameAs },
      {
        "@type": "BlogPosting", "@id": abs(p) + "#artigo", mainEntityOfPage: abs(p), url: abs(p),
        headline: tx.title, description: tx.description, inLanguage: HREFLANG[lang],
        datePublished: a.date, dateModified: modified, author: personRef, publisher: personRef,
        image: abs(image), isPartOf: { "@id": abs(idx) + "#blog" },
      },
      crumbs(lang, [[t.home, P.home[lang]], [t.articles, idx], [tx.title, p]]),
    ];
    const head = seoHead({ lang, title: `${tx.title} | ${SITE.name}`, description: tx.description, path: p, alt: altP, type: "article", graph,
      image: a.image && exists(a.image) ? { src: a.image, width: 1200, height: 750 } : null, imageAlt: tx.title })
      + `<meta property="article:published_time" content="${a.date}" />\n  <meta property="article:modified_time" content="${modified}" />\n  <meta property="article:author" content="${esc(SITE.name)}" />\n  `;
    const main = `    <article>
      <section class="wrap page-head">
        <nav aria-label="${t.breadcrumb}">
          <ol class="crumbs mono">
            <li><a href="${base}${P.home[lang] || "./"}">${t.home}</a></li>
            <li><a href="./">${t.articles}</a></li>
            <li aria-current="page">${esc(tx.title)}</li>
          </ol>
        </nav>
        <h1 class="page-title">${esc(tx.title)}</h1>
        <p class="post-meta mono">${esc(SITE.name)} · ${t.published} <time datetime="${a.date}">${fmtDate(a.date, lang)}</time>${a.updated ? ` · ${t.updated} <time datetime="${a.updated}">${fmtDate(a.updated, lang)}</time>` : ""}</p>
        <p class="page-intro">${esc(tx.description)}</p>
      </section>
      <section class="wrap section">
        <div class="prose">${tx.body}</div>
        <p class="mono" style="margin-top:72px"><a class="back" href="./">${t.backArticles}</a></p>
      </section>
    </article>`;
    save(p, page({ lang, base, head, altHref: `${base}${altP || P.home[lang === "pt" ? "en" : "pt"]}`, current: t.articles, main }),
      { index: true, alt: altP, lang, path: p, images: a.image ? [a.image] : [] });
  }
}

/* =========================================================
   5. 404 (o GitHub Pages usa este arquivo em qualquer endereço
   que não existe, então os caminhos aqui são absolutos)
   ========================================================= */
{
  const lang = "pt", t = L.pt, base = ROOT_PATH;
  const head = seoHead({ lang, title: `${t.notFound} | ${SITE.name}`, description: t.notFoundText, path: "404.html", index: false });
  const main = `    <section class="wrap page-head" style="min-height:60vh">
      <p class="mono back">404</p>
      <h1 class="page-title" data-scramble>${t.notFound}</h1>
      <p class="page-intro">${t.notFoundText}</p>
      <p class="mono p-links" style="margin-top:28px"><a href="${base}">${t.backHome} →</a><a href="${base}${P.projects.pt}">${t.seeProjects} →</a><a href="${base}en.html" lang="en">English →</a></p>
    </section>`;
  save("404.html", page({ lang, base, head, altHref: `${base}en.html`, main }), { index: false });
}

/* =========================================================
   6. SITEMAP
   ========================================================= */
{
  const pages = written.filter((w) => w.index && w.path !== undefined);
  const byPath = Object.fromEntries(pages.map((w) => [w.path, w]));
  const xml = [`<?xml version="1.0" encoding="UTF-8"?>`,
    `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">`];
  for (const w of pages) {
    xml.push(`  <url>`, `    <loc>${esc(abs(w.path))}</loc>`, `    <lastmod>${w.lastmod}</lastmod>`);
    if (w.alt != null && byPath[w.alt]) {
      const other = w.lang === "pt" ? "en" : "pt";
      const ptPath = w.lang === "pt" ? w.path : w.alt;
      xml.push(`    <xhtml:link rel="alternate" hreflang="${HREFLANG[w.lang]}" href="${esc(abs(w.path))}" />`);
      xml.push(`    <xhtml:link rel="alternate" hreflang="${HREFLANG[other]}" href="${esc(abs(w.alt))}" />`);
      xml.push(`    <xhtml:link rel="alternate" hreflang="x-default" href="${esc(abs(ptPath))}" />`);
    }
    for (const img of [...new Set(w.images || [])]) xml.push(`    <image:image><image:loc>${esc(abs(img))}</image:loc></image:image>`);
    xml.push(`  </url>`);
  }
  xml.push(`</urlset>`, ``);
  const out = xml.join("\n");
  const changed = !exists("sitemap.xml") || rd("sitemap.xml") !== out;
  if (changed) fs.writeFileSync(path.join(ROOT, "sitemap.xml"), out);
  written.push({ file: "sitemap.xml", changed });
}

/* ---------- remover páginas de projeto/artigo que não existem mais ---------- */
const keep = new Set(written.map((w) => w.file));
for (const dir of ["projetos", "projects", "artigos", "articles"]) {
  if (!exists(dir)) continue;
  for (const f of fs.readdirSync(path.join(ROOT, dir))) {
    const rel = `${dir}/${f}`;
    if (f.endsWith(".html") && !keep.has(rel)) { fs.unlinkSync(path.join(ROOT, rel)); console.log(`removido  ${rel}`); }
  }
}

const changed = written.filter((w) => w.changed);
console.log(`Pronto: ${written.length} arquivos verificados, ${changed.length} atualizados.`);
changed.forEach((w) => console.log(`  atualizado  ${w.file}`));
if (!SITE.googleSiteVerification) console.log("\nLembrete: o código do Google Search Console ainda não foi colocado em content/site.js.");
