# Sfera7 — site do ecossistema

Site do ecossistema **Sfera7**: uma página inicial e quatro páginas de
plataforma (`/youtube`, `/instagram`, `/tiktok` e `/x`) com as publicações das
contas que começam com Sfera. Publicado no GitHub Pages em
`https://sfera7.github.io/site/`, seguindo a mesma base de estrutura do projeto
[Hoddzer](../hoddzer).

## Rodando localmente

```bash
npm install
npm run dev      # http://localhost:3002
```

## Comandos

```bash
npm run build      # gera o site estático em out/
npm run lint       # eslint
npm run typecheck  # tsc --noEmit
```

## Estrutura

```
app/
├── page.tsx             ← composição da página inicial
├── youtube/page.tsx     ← página de publicações do YouTube
├── instagram/page.tsx   ← página de publicações do Instagram
├── tiktok/page.tsx      ← página de publicações do TikTok
├── x/page.tsx           ← página de publicações do X
├── layout.tsx           ← metadata/SEO + Open Graph
├── globals.css          ← Tailwind + efeitos (grid, noise, marquee)
public/
├── data/links.json      ← EDITE AQUI: exportação do cadastro de links
├── assets/cover.webp    ← capa usada no hero (versão otimizada)
├── assets/cover.png     ← original da capa
├── assets/cover-share.png ← preview de compartilhamento (1200x630)
├── assets/logos/webp/   ← logos otimizados publicados (176 KB no total)
└── .nojekyll
assets-source/logos/     ← PNGs originais (fora do public, não publicados)
components/
├── hero.tsx             ← hero com capa, chamadas e métricas
├── marquee-band.tsx     ← faixa animada com as marcas
├── manifesto.tsx        ← posicionamento e pilares
├── brand-explorer.tsx   ← seletor interativo das 10 marcas
├── video-widget.tsx     ← embed de vídeo do YouTube (quando houver)
├── channel-matrix.tsx   ← matriz marca × plataforma
├── platform-page.tsx    ← layout compartilhado das 4 páginas de plataforma
├── platform-nav.tsx     ← seletor de plataformas (header/footer/páginas)
├── platform-gateway.tsx ← chamada para as 4 páginas na home
├── publication-card.tsx ← card com embed ou link de cada publicação
├── site-header.tsx / site-footer.tsx
├── brand-logo.tsx / platform-icon.tsx
lib/
├── ecosystem.ts         ← EDITE AQUI: marcas, descrições e contas
├── publications.ts      ← lê/filtra/parseia public/data/links.json
├── site.ts              ← nome, URL base e helper de assets
└── cn.ts                ← helper de classes
.github/workflows/deploy.yml
```

## Editando marcas e contas

Tudo está em `lib/ecosystem.ts`. Cada marca tem `name`, `category`, `tagline`,
`description`, `themes`, `logo`, `accent` e `accounts`. As contas usam as
plataformas `youtube`, `instagram`, `tiktok` e `x`. Ao alterar essa lista, as
métricas do hero e a matriz de canais são recalculadas automaticamente.

## Páginas por plataforma

As rotas `/youtube`, `/instagram`, `/tiktok` e `/x` mostram as contas e as
publicações de todas as marcas cujo nome começa com **Sfera** (10 marcas).
Os dados vêm de `public/data/links.json`, exportado pelo cadastro de links;
`lib/publications.ts` filtra, ordena por data e converte as URLs para embeds.
Para atualizar o conteúdo, substitua/re gere o JSON e publique novamente — o
build é estático (`output: export`), não há busca em runtime.

### Embeds / widgets

- **YouTube**: URLs de `watch` e `shorts` viram iframes via
  `youtube-nocookie.com` (lazy loading).
- **TikTok**: URLs `/video/<id>` usam o player oficial
  (`tiktok.com/player/v1/<id>`), mas **carregado sob demanda**: cada card
  começa com uma capa própria e o iframe só é montado quando a pessoa clica
  em "Assistir". Isso evita o limite de embeds por domínio do TikTok (que
  causa "Access Denied" / "Unable to load player" quando muitos iframes são
  carregados de uma vez). Se o player falhar, há botão para abrir o original.
- **Instagram**: posts/reels viram iframes do embed oficial. Posts que não
  permitem incorporação mostram a área do player vazia; o link "Abrir original"
  está sempre disponível no card.
- **X**: o X descontinuou os embeds públicos de posts, então cada publicação
  aparece como card com link direto para o status. O texto de cada tweet é
  buscado no build via `publish.twitter.com/oembed` e salvo em
  `lib/x-posts.generated.json` — rode `node scripts/fetch-x-posts.mjs` sempre
  que `public/data/links.json` for atualizado para manter os cards distintos.
- **Home**: `featuredVideoId` em `lib/ecosystem.ts` continua embutindo um vídeo
  em destaque no seletor de marcas.

## GitHub Pages

- URL: `https://sfera7.github.io/site/`
- O workflow usa **GitHub Actions** (`configure-pages` + `upload-pages-artifact`
  + `deploy-pages`), correspondente à opção “GitHub Actions” em Settings → Pages.
- `NEXT_PUBLIC_BASE_PATH=/site` é definido apenas no build de produção; no
  `next dev` o site responde em `/`. Se o caminho mudar, ajuste o workflow e
  `lib/site.ts` (`NEXT_PUBLIC_SITE_URL`).

Ao fazer push na `main`, o workflow roda lint, typecheck, build e publica o
conteúdo de `out/`. Se o GitHub tiver criado um workflow sugerido (Jekyll ou
Static HTML) pela interface, remova-o para evitar dois deploys concorrentes.

### Preview ao compartilhar

O preview usa `cover-share.png` (1200×630). WhatsApp e Telegram cacheiam o
preview por URL: se aparecer um preview antigo/sem imagem após publicar,
compartilhe uma vez com `?v=2` no fim da URL ou force uma nova leitura no
Facebook Sharing Debugger (“Scrape Again”).
