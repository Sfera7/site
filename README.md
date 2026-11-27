# Sfera7 — site

Página única (estilo "link in bio") com todos os canais oficiais do Sfera7.
Feita em Next.js com export estático e publicada no GitHub Pages, seguindo a
mesma base de estrutura do projeto [Hoddzer](../hoddzer).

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
├── page.tsx            ← página única
├── layout.tsx          ← metadata (SEO) + tema
└── globals.css         ← estilos base (Tailwind)
components/
├── profile-header.tsx  ← avatar/nome/apresentação
├── social-links.tsx    ← cards dos links + ícones
└── theme-toggle.tsx    ← alternar tema claro/escuro
lib/
├── site.ts             ← nome, tagline e URL base
├── social-links.ts     ← EDITE AQUI: links, handles e ordem
└── cn.ts               ← helper de classes
public/favicon.svg
.github/workflows/deploy.yml
```

## Personalizando os links

Edite `lib/social-links.ts`: cada item tem `label`, `handle`, `href`, `icon` e
`color`. Os ícones disponíveis hoje são `instagram`, `youtube`, `tiktok`,
`telegram`, `whatsapp` e `x` (mapeados para ícones do lucide-react em
`components/social-links.tsx`). Se precisar de outra rede, adicione a chave em
`SOCIAL_ICONS`, no mapa `ICONS` e no respectivo objeto da lista.

> Os links atuais são placeholders — substitua pelos perfis reais quando me
> enviar os detalhes.

## GitHub Pages

O repositório é `Sfera7/site`, então a URL pública será
`https://sfera7.github.io/site/`. O workflow define
`NEXT_PUBLIC_BASE_PATH=/site` apenas no build de produção; no `next dev` o site
responde em `/`. Se o caminho mudar, ajuste a variável no workflow e em
`lib/site.ts` (`NEXT_PUBLIC_SITE_URL`).

Para publicar, basta fazer push na branch `main`: o workflow roda lint,
typecheck, build e publica o conteúdo de `out/` na branch `gh-pages`.
Certifique-se de que o GitHub Pages do repositório está configurado para
usar a branch `gh-pages` (Settings → Pages → Deploy from a branch).
