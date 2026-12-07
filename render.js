/* =========================================================
   MONTAGEM DAS LISTAS (projetos, stack, experiência, certificados)
   Usado em dois lugares:
   - no navegador, pelo script.js;
   - no gerador tools/build.mjs, que grava o mesmo HTML direto nas
     páginas. Assim o Google lê o conteúdo sem depender do JavaScript.
   ========================================================= */
(function (root) {
  const esc = (s = "") => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const pad = (n) => String(n).padStart(2, "0");
  const ext = 'target="_blank" rel="noopener"';

  const TEXT = {
    en: {
      site: "Website", code: "Code", details: "Case study", preview: "Preview of", soon: "Coming soon", seeSite: "View site ↗", seeCode: "View code ↗",
      cred: "Credential", inProgress: "In progress", done: "Completed", slot: "Reserved for a new certificate",
      copied: "Copied ✓", select: "Select the e-mail", copy: "Copy", resume: "Resume background animation", pause: "Pause background animation",
      stops: ["Home", "Work", "About", "Experience", "Certificates", "Contact"],
      dir: "projects/",
    },
    pt: {
      site: "Site", code: "Código", details: "Detalhes", preview: "Prévia do projeto", soon: "Em breve", seeSite: "Ver site ↗", seeCode: "Ver código ↗",
      cred: "Credencial", inProgress: "Em curso", done: "Concluído", slot: "Espaço reservado para um novo certificado",
      copied: "Copiado ✓", select: "Selecione o e-mail", copy: "Copiar", resume: "Retomar animação do fundo", pause: "Pausar animação do fundo",
      stops: ["Início", "Trabalhos", "Sobre", "Experiência", "Certificados", "Contato"],
      dir: "projetos/",
    },
  };

  // miniatura em dois tamanhos: o navegador escolhe pela largura da tela
  const srcsetOf = (src) => `${src.replace(".webp", "-600.webp")} 600w, ${src} 1200w`;

  /* lang: "pt" ou "en" · base: prefixo até a raiz do site ("" na raiz, "../" numa subpasta) */
  function make(lang, base = "") {
    const T = TEXT[lang] || TEXT.pt;
    const altOf = (p) => p.alt || `${T.preview} ${p.title}`;
    const detailOf = (p) => (p.slug ? `${base}${T.dir}${p.slug}.html` : "");
    const linksOf = (p) => [
      p.live && `<a href="${esc(p.live)}" ${ext}>${T.site} ↗</a>`,
      p.code && `<a href="${esc(p.code)}" ${ext}>${T.code} ↗</a>`,
      p.slug && `<a href="${esc(detailOf(p))}">${T.details} →</a>`,
    ].filter(Boolean).join("");

    /* Grade completa (página Todos os projetos) */
    const work = (WORK) => WORK.map((p, i) => {
      const href = p.live || p.code;
      const thumb = `<img src="${esc(base + p.image)}" srcset="${esc(srcsetOf(base + p.image))}" sizes="(max-width: 680px) 92vw, 600px" alt="${esc(altOf(p))}" loading="lazy" decoding="async" width="1200" height="750" />
    ${!href ? `<span class="badge mono">${T.soon}</span>` : ""}
    ${p.chip ? `<span class="chip mono">${esc(p.chip)}</span>` : ""}`;
      const links = linksOf(p);
      const title = p.slug ? `<a href="${esc(detailOf(p))}">${esc(p.title)}</a>` : esc(p.title);
      return `
  <article class="project reveal">
    ${href ? `<a class="thumb" href="${esc(href)}" ${ext} data-cursor="${p.live ? T.seeSite : T.seeCode}">${thumb}</a>`
           : `<div class="thumb">${thumb}</div>`}
    <span class="p-index mono">N°${pad(i + 1)} / ${pad(WORK.length)}</span>
    <div class="p-head"><h3 data-scramble translate="no">${title}</h3><span class="mono">${esc(p.year)}</span></div>
    <p class="p-role">${esc(p.role)}</p>
    <p class="p-desc">${esc(p.desc)}</p>
    <div class="p-foot">
      <span class="p-tags mono">${p.tags.map(esc).join(" · ")}</span>
      ${links ? `<span class="p-links mono">${links}</span>` : ""}
    </div>
  </article>`;
    }).join("");

    const other = (OTHER) => OTHER.map((p) => `
  <li class="reveal"><div class="row">
    <span>${esc(p.title)}</span><span>${esc(p.desc)}</span><span class="mono">${esc(p.stack)}</span><span class="mono">${esc(p.year)}</span>
  </div></li>`).join("");

    /* Vitrine da página inicial */
    const showcaseCards = (WORK) => WORK.map((p, i) => {
      const href = p.live || p.code;
      const open = href ? `a href="${esc(href)}" ${ext} data-cursor="${p.live ? T.seeSite : T.seeCode}"` : "div";
      const close = href ? "a" : "div";
      return `<${open} class="sc-card" data-i="${i}" aria-label="${esc(p.title)}">
      <img src="${esc(base + p.image)}" srcset="${esc(srcsetOf(base + p.image))}" sizes="(max-width: 700px) 86vw, 880px" alt="${esc(altOf(p))}" width="1200" height="750" loading="lazy" decoding="async" />
      ${p.chip ? `<span class="chip mono">${esc(p.chip)}</span>` : ""}
      ${!href ? `<span class="badge mono">${T.soon}</span>` : ""}
    </${close}>`;
    }).join("");
    const showcaseDots = (WORK) => WORK.map((p, i) => `<button role="tab" aria-label="${esc(p.title)}" data-i="${i}"></button>`).join("");

    const stack = (STACK, ICONS) => STACK.map((g) => `
  <div class="stack-group reveal">
    <h3>${esc(g.group)}</h3>
    <ul class="tools">${g.items.map(([name, key]) => {
      const ic = ICONS[key] || { svg: "", color: "" };
      return `<li class="tool" style="--c:${ic.color}">${ic.svg}<span>${esc(name)}</span></li>`;
    }).join("")}</ul>
  </div>`).join("");

    const timeline = (list) => list.map((e) => `
  <li class="reveal ${e.type === "open" ? "open" : ""}"><div class="row">
    <span class="mono">${esc(e.period)}</span><span>${e.logo ? `<img class="t-logo" src="${esc(base + e.logo)}" alt="" width="28" height="28" loading="lazy" />` : ""}${esc(e.role)}</span><span>${esc(e.place)}</span>
  </div></li>`).join("");

    const certs = (CERTS, tab) => {
      const list = CERTS.filter((c) => c.status === tab);
      const rows = list.map((c, i) => `
    <li><div class="row" style="animation-delay:${i * 60}ms">
      <span>${esc(c.title)}</span>
      <span>${esc(c.issuer)}${c.year ? " · " + esc(c.year) : ""}</span>
      <span class="mono">${c.url ? `<a href="${esc(c.url)}" ${ext}>${T.cred} ↗</a>` : tab === "progress" ? T.inProgress : T.done}</span>
    </div></li>`);
      const slots = 0; // sem linhas vazias: a aba só aparece quando tem certificado
      for (let i = 0; i < slots; i++) {
        rows.push(`<li class="empty"><div class="row" style="animation-delay:${i * 60}ms">
      <span>${T.slot}</span><span>—</span><span class="mono">${T.soon}</span></div></li>`);
      }
      return rows.join("");
    };

    return { T, linksOf, detailOf, work, other, showcaseCards, showcaseDots, stack, timeline, certs };
  }

  root.R = { esc, pad, ext, TEXT, srcsetOf, make };
})(typeof window !== "undefined" ? window : globalThis);
