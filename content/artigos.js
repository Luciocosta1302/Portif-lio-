/* =========================================================
   ARTIGOS
   Cada artigo vira artigos/<slug>.html (pt) e, se tiver a parte
   "en", articles/<slug>.html (en). A lista em artigos/ e o link
   "Artigos" no menu só aparecem quando existir pelo menos um.
   Enquanto a lista estiver vazia, as páginas de artigos ficam
   fora do Google (noindex) e fora do sitemap.

   Como publicar:
   1. Copie o modelo abaixo para dentro de ARTICLES (sem os símbolos de comentário).
   2. Escreva o texto em HTML simples: <p>, <h2>, <h3>, <ul><li>,
      <a href="...">, <strong>, <code>.
   3. Rode: node tools/build.mjs
   4. Faça commit e push.

   Modelo:
   {
     slug: "construindo-meu-primeiro-saas",      // só letras minúsculas, números e hífen
     date: "2026-12-15",                         // data de publicação (AAAA-MM-DD)
     updated: "",                                // data da última revisão, se houver
     image: "assets/projects/gabarita.webp",     // opcional, 1200x750
     pt: {
       title: "Construindo meu primeiro SaaS",
       description: "Resumo de até 155 caracteres que aparece no Google.",
       body: `
         <p>Primeiro parágrafo...</p>
         <h2>Um subtítulo</h2>
         <p>Mais texto...</p>
       `,
     },
     en: {                                        // opcional
       title: "Building my first SaaS",
       description: "Up to 155 characters shown on Google.",
       body: `<p>...</p>`,
     },
   },
   ========================================================= */

const ARTICLES = [
];
