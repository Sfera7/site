export const SITE_NAME = "Sfera7";
export const SITE_TAGLINE = "Todos os nossos canais em um só lugar";

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://sfera7.github.io";
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || "";

export function urlAbsoluto(caminho: string): string {
  return `${SITE_URL}${BASE_PATH}${caminho}`;
}
