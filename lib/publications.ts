/**
 * Publicações exportadas pelo cadastro de links (public/data/links.json).
 *
 * Esta é a fonte única de verdade das páginas de plataforma. O arquivo é lido
 * em tempo de build (output: export), então basta atualizar links.json e
 * publicar novamente para as páginas refletirem os novos links.
 *
 * Filtro: apenas contas cujo projeto começa com "Sfera" (10 marcas).
 */

import linksJson from "@/public/data/links.json";
import xPostsJson from "@/lib/x-posts.generated.json";
import { PLATFORMS, type PlatformId } from "@/lib/ecosystem";

export type PublicationLink = {
  id: string;
  date: string;
  time: string | null;
  url: string;
  /** Links privados são ignorados — não aparecem em nenhuma listagem. */
  isPrivate?: boolean;
};

export type PublicationAccount = {
  projectId: string;
  projectName: string;
  accountId: string;
  platform: PlatformId;
  label: string;
  handle: string;
  url: string;
  links: PublicationLink[];
};

type LinksFile = {
  exportedAt: string;
  platforms: PlatformId[];
  accounts: Array<Omit<PublicationAccount, "platform"> & { platform: string }>;
};

const data = linksJson as LinksFile;

const SERA_PREFIX = /^sfera/i;

const ALL_SFERA_ACCOUNTS: PublicationAccount[] = data.accounts
  .filter((account) => SERA_PREFIX.test(account.projectName))
  .filter((account) => PLATFORMS.some((platform) => platform.id === account.platform))
  .map((account) => ({
    ...account,
    platform: account.platform as PlatformId,
    links: account.links.filter((link) => link.isPrivate !== true).sort(compararLinks),
  }));

function compararLinks(a: PublicationLink, b: PublicationLink): number {
  const dataA = `${a.date}T${a.time ?? "00:00"}`;
  const dataB = `${b.date}T${b.time ?? "00:00"}`;
  return dataB.localeCompare(dataA);
}

/** Data/hora da exportação usada no rodapé das páginas de plataforma. */
export const LINKS_EXPORTED_AT = data.exportedAt;

export function accountsForPlatform(platform: PlatformId): PublicationAccount[] {
  return ALL_SFERA_ACCOUNTS.filter((account) => account.platform === platform);
}

export type PublicationWithAccount = PublicationLink & {
  projectName: string;
  handle: string;
  accountUrl: string;
  /** Texto público do post, quando disponível via oEmbed (usado no X). */
  text?: string;
};

/** Textos públicos de posts do X, gerados por scripts/fetch-x-posts.mjs. */
export const X_POST_TEXTS: Record<string, string> = xPostsJson;

export function publicationsForPlatform(
  platform: PlatformId,
): PublicationWithAccount[] {
  return accountsForPlatform(platform)
    .flatMap((account) =>
      account.links.map((link) => ({
        ...link,
        projectName: account.projectName,
        handle: account.handle,
        accountUrl: account.url,
        text: X_POST_TEXTS[link.url],
      })),
    )
    .sort((a, b) => {
      const dataA = `${a.date}T${a.time ?? "00:00"}`;
      const dataB = `${b.date}T${b.time ?? "00:00"}`;
      return dataB.localeCompare(dataA);
    });
}

const VALID_ID = /^[A-Za-z0-9_-]{11}$/;

/** Extrai o ID de um vídeo do YouTube (watch, shorts, youtu.be, embed). */
export function youtubeVideoId(url: string): string | null {
  try {
    const parsed = new URL(url);
    const hostname = parsed.hostname.replace(/^www\./, "");

    if (hostname === "youtu.be") {
      const id = parsed.pathname.slice(1);
      return VALID_ID.test(id) ? id : null;
    }

    if (!/(^|\.)youtube\.com$/.test(hostname)) return null;

    const segments = parsed.pathname.split("/").filter(Boolean);
    if (["shorts", "embed", "live", "v"].includes(segments[0])) {
      return VALID_ID.test(segments[1] ?? "") ? segments[1] : null;
    }

    const id = parsed.searchParams.get("v");
    return id && VALID_ID.test(id) ? id : null;
  } catch {
    return null;
  }
}

/** Constrói a URL do player oficial do TikTok a partir da URL do post. */
export function tiktokEmbedUrl(url: string): string | null {
  try {
    const parsed = new URL(url);
    if (!/(^|\.)tiktok\.com$/.test(parsed.hostname)) return null;

    const segments = parsed.pathname.split("/").filter(Boolean);
    const videoIndex = segments.indexOf("video");
    const id = segments[videoIndex + 1];

    if (videoIndex === -1 || !/^\d+$/.test(id ?? "")) return null;

    // Formato atual (player/v1). Carregado sob demanda para não estourar o
    // limite de embeds por domínio do TikTok (ver tiktok-embed.tsx).
    return `https://www.tiktok.com/player/v1/${id}?music_info=1&description=1&muted=1&rel=0`;
  } catch {
    return null;
  }
}

/** Constrói a URL do embed de um post do Instagram. */
export function instagramEmbedUrl(url: string): string | null {
  try {
    const parsed = new URL(url);
    if (!/(^|\.)instagram\.com$/.test(parsed.hostname)) return null;

    const segments = parsed.pathname.split("/").filter(Boolean);
    const type = segments[0];
    const shortcode = segments[1];

    if (!["p", "reel", "tv"].includes(type) || !shortcode) return null;

    const base = parsed.origin.replace("http://", "https://");
    return `${base}/${type}/${shortcode}/embed/`;
  } catch {
    return null;
  }
}

/** Extrai o ID de um status do X (para uso futuro / identificação). */
export function xStatusId(url: string): string | null {
  try {
    const parsed = new URL(url);
    if (!/(^|\.)(x\.com|twitter\.com)$/.test(parsed.hostname)) return null;

    const segments = parsed.pathname.split("/").filter(Boolean);
    const statusIndex = segments.indexOf("status");
    const id = segments[statusIndex + 1];

    return statusIndex !== -1 && /^\d+$/.test(id ?? "") ? id : null;
  } catch {
    return null;
  }
}

export function formatPublicationDate(date: string, time: string | null): string {
  const [year, month, day] = date.split("-").map(Number);
  if (!year || !month || !day) return date;

  const formatted = new Intl.DateTimeFormat("pt-BR", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(Date.UTC(year, month - 1, day)));

  return time ? `${formatted} · ${time}` : formatted;
}

export const TOTAL_SFERA_ACCOUNTS = ALL_SFERA_ACCOUNTS.length;
export const TOTAL_SFERA_PUBLICATIONS = ALL_SFERA_ACCOUNTS.reduce(
  (total, account) => total + account.links.length,
  0,
);
