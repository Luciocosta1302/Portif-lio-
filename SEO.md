# SEO do portfólio — o que fazer depois de publicar

Endereço do site: `https://luciocosta1302.github.io/Portif-lio-/`

## 1. Verificar o site no Google Search Console

1. Acesse https://search.google.com/search-console e entre com a sua conta Google.
2. Clique em **Adicionar propriedade** e escolha **Prefixo do URL**.
3. Digite `https://luciocosta1302.github.io/Portif-lio-/` (com a barra no fim) e continue.
4. Em **Outros métodos de verificação**, escolha **Tag HTML**. O Google mostra algo assim:
   `<meta name="google-site-verification" content="AbC123..." />`
5. Copie **só o código** de dentro de `content="..."` e cole em `content/site.js`:
   ```js
   googleSiteVerification: "AbC123...",
   ```
6. Rode `node tools/build.mjs`, faça commit e push.
7. Espere o GitHub Pages publicar (1 a 2 minutos; dá para acompanhar na aba **Actions** do repositório) e clique em **Verificar** no Search Console.

Não apague essa tag depois: o Google confere de tempos em tempos.

Por que não a opção **Domínio**? Ela pede um registro DNS, e o domínio `github.io` é do GitHub. Por isso o certo aqui é **Prefixo do URL**.

## 2. Enviar o sitemap

1. No Search Console, abra **Sitemaps** no menu da esquerda.
2. Em **Adicionar um novo sitemap**, digite `sitemap.xml` e clique em **Enviar**.
3. O status deve ficar **Concluído**. A primeira leitura pode levar alguns dias.

Sobre o `robots.txt`: o Google só lê esse arquivo na raiz do domínio (`luciocosta1302.github.io/robots.txt`), nunca dentro de `/Portif-lio-/`.
Por isso o projeto não tem `robots.txt`. Ele também não precisa: nenhuma página está bloqueada, e o sitemap é enviado direto pelo Search Console.

## 3. Pedir a indexação das páginas principais

1. No Search Console, cole cada endereço na barra **Inspecionar qualquer URL** do topo.
2. Clique em **Testar URL publicado**. Se aparecer "O URL está disponível para o Google", clique em **Solicitar indexação**.

Comece por estas (há um limite diário de pedidos):

- `https://luciocosta1302.github.io/Portif-lio-/`
- `https://luciocosta1302.github.io/Portif-lio-/en.html`
- `https://luciocosta1302.github.io/Portif-lio-/projetos.html`
- `https://luciocosta1302.github.io/Portif-lio-/projetos/gabarita.html`
- `https://luciocosta1302.github.io/Portif-lio-/projetos/lu-ricos.html`
- `https://luciocosta1302.github.io/Portif-lio-/projetos/atlas-ai.html`

As outras páginas o Google acha sozinho pelo sitemap e pelos links internos.
O rastreamento pode levar de alguns dias a algumas semanas, e o Google não garante posição.

## 4. Conferir se está tudo certo

| Ferramenta | O que olhar |
|---|---|
| [Teste de pesquisa aprimorada](https://search.google.com/test/rich-results) | Cole a página inicial. Deve encontrar "Página de perfil" e "Navegação estrutural" (nas páginas de projeto) sem erros |
| [Schema Markup Validator](https://validator.schema.org/) | Mostra todos os dados estruturados (Person, ProfilePage, WebSite, CreativeWork, BreadcrumbList) |
| [PageSpeed Insights](https://pagespeed.web.dev/) | Desempenho, acessibilidade e SEO no celular e no computador |
| Search Console → **Páginas** | Quais páginas foram indexadas e por que alguma ficou de fora |
| Search Console → **Desempenho** | Pesquisas que levaram ao site, cliques e posição média. Filtre por "Lúcio Costa" |

## 5. Links de outros sites (backlinks)

Links reais de outros lugares ajudam o Google a ligar o nome "Lúcio Costa" a este site:

- **LinkedIn:** adicione o portfólio em *Informações de contato → Site* e na seção *Em destaque*.
- **GitHub:** coloque o portfólio no campo *Website* do perfil e um link no README de cada projeto
  (por exemplo: `Feito por [Lúcio Costa](https://luciocosta1302.github.io/Portif-lio-/)`).
- **Seus sites:** um crédito discreto no rodapé da lu.ricos e dos sites que você fizer para clientes (com a permissão deles).
- **Artigos:** ao publicar no DEV Community ou no Medium, coloque o link do artigo original no seu site.

Evite comprar links ou usar sites de troca de links: o Google pode punir.

## 6. Publicar artigos

Veja o modelo em `content/artigos.js`. Enquanto não houver nenhum artigo, as páginas `artigos/` e `articles/` ficam com
`noindex`, fora do sitemap e fora do menu. No primeiro artigo publicado, o link **Artigos** aparece no menu e as páginas entram no sitemap.

Ideias que já combinam com os seus projetos: como fiz o gabarito conferido às cegas do Gabarita, como o LU.BOT consulta o catálogo
sem inventar preço, como reduzi um modelo 3D de 8,9 MB para 295 KB.
