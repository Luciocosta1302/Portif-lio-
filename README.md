# 🚀 Lúcio Costa — Portfólio

Portfólio pessoal em estilo editorial quase monocromático, com uma viagem pelo espaço ao fundo: o scroll move a câmera entre estrelas e imagens do Hubble (NASA/ESA).
HTML, CSS e JavaScript puros, pronto para o **GitHub Pages**.

**Seções:** Trabalhos selecionados (com miniaturas) · Outros projetos · Sobre + stack · Experiência · Formação · Certificados (abas) · Contato
**Páginas extras:** uma página para cada projeto (`projetos/` e `projects/`), artigos (`artigos/` e `articles/`), `404.html` e `sitemap.xml`.

## Como atualizar

1. Edite o conteúdo (tabela abaixo).
2. Rode o gerador na pasta do projeto:

   ```bash
   node tools/build.mjs
   ```

3. Faça commit e push de tudo (inclusive dos arquivos HTML que o gerador mudou).

O gerador grava o conteúdo direto no HTML (o Google lê sem depender do JavaScript), monta título, descrição, URL canônica,
hreflang, Open Graph e dados estruturados de cada página, cria as páginas de projeto e de artigos, o `404.html` e o `sitemap.xml`,
e troca sozinho o `?v=...` dos arquivos CSS/JS. Só precisa do Node 18 ou mais novo, sem instalar nada.

| Quero… | Edite em |
|---|---|
| Projeto com miniatura | `WORK` em `data.js` **e** `data-en.js` (imagem 1200×750 em `assets/projects/`, `slug`, `alt`, `live` e `code`) + texto completo em `content/projetos.js` |
| Projeto sem miniatura | `OTHER` em `data.js` e `data-en.js` |
| Novo emprego | `EXPERIENCE` (substitua o item `type: "open"` quando conseguir a vaga) |
| Novo certificado | `CERTS` com `status: "done"` e `url` da credencial |
| Publicar um artigo | `content/artigos.js` (tem um modelo explicado no topo do arquivo) |
| Título, descrição, perfis, código do Search Console | `content/site.js` |
| Imagens do fundo | lista `OBJECTS` no topo de `script.js` (arquivos em `assets/space/`) |

O gerador avisa e para se faltar alguma coisa (por exemplo, um projeto sem `slug` ou sem texto em `content/projetos.js`).

## Arquivos

| Arquivo | Para quê |
|---|---|
| `index.html`, `en.html` | Página inicial em português e inglês |
| `projetos.html`, `projects.html` | Todos os projetos |
| `render.js` | Monta o HTML das listas. Usado pelo navegador e pelo gerador, para os dois darem o mesmo resultado |
| `script.js` | Animações, vitrine, abas, menu |
| `tools/build.mjs` | Gerador (SEO, páginas, sitemap) |
| `content/` | Configuração de SEO, textos dos projetos e artigos |
| `SEO.md` | Passo a passo do Google Search Console e do que fazer depois de publicar |

Os trechos entre `<!-- build:nome -->` e `<!-- /build:nome -->` no HTML são preenchidos pelo gerador. Não edite à mão: a mudança some na próxima vez que ele rodar.

## Publicar no GitHub Pages

Settings → Pages → *Deploy from a branch* → escolha a branch e a pasta `/ (root)`.

## Rodar localmente

Rode `python3 -m http.server` na pasta e acesse `http://localhost:8000`.

## Imagens

Fotos e miniaturas ficam em WebP (`assets/img`, `assets/projects`, `assets/space`). Ao trocar uma imagem, salve em WebP
no tamanho em que ela aparece no site (miniaturas 1200×750, com uma versão `-600.webp` ao lado) e atualize `width` e `height` no HTML.
As imagens de compartilhamento (Open Graph) ficam em `assets/og/` (1200×630, JPG).
