# Sfera7 — site do ecossistema

Página única que apresenta o núcleo **Sfera7** e suas sete marcas, com foco em
economia, tecnologia, cultura, jogos, música, humor e produtos. Publicada no
GitHub Pages em `https://sfera7.github.io/site/`, seguindo a mesma base de
estrutura do projeto [Hoddzer](../hoddzer).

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
├── page.tsx             ← composição da página única
├── layout.tsx           ← metadata/SEO + Open Graph
├── globals.css          ← Tailwind + efeitos (grid, noise, marquee)
public/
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
├── site-header.tsx / site-footer.tsx
├── brand-logo.tsx / platform-icon.tsx
lib/
├── ecosystem.ts         ← EDITE AQUI: marcas, descrições e contas
├── site.ts              ← nome, URL base e helper de assets
└── cn.ts                ← helper de classes
.github/workflows/deploy.yml
```

## Editando marcas e contas

Tudo está em `lib/ecosystem.ts`. Cada marca tem `name`, `category`, `tagline`,
`description`, `themes`, `logo`, `accent` e `accounts`. As contas usam as
plataformas `youtube`, `instagram`, `tiktok` e `x`. Ao alterar essa lista, as
métricas do hero e a matriz de canais são recalculadas automaticamente.

### Embeds / widgets

- **YouTube**: `featuredVideoId` em `lib/ecosystem.ts` embute o vídeo em destaque
  da marca via `youtube-nocookie.com` (lazy loading). Se o canal ainda não tiver
  vídeo público, o painel mostra um fallback com link para o canal.
- **X**: o X descontinuou os embeds de timeline (o endpoint retorna 429), então
  os perfis são exibidos como links diretos — não há mais widget quebrado.
- **TikTok / Instagram**: o embed exige a URL de um post específico (ou token,
  no caso do Instagram). Para adicionar, inclua um campo opcional em `Brand`
  com a URL e renderize o embed oficial em `brand-explorer.tsx`. Os links dos
  perfis já estão na matriz.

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
