import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, CircleDot } from "lucide-react";
import { BrandLogo } from "@/components/brand-logo";
import { PlatformIcon } from "@/components/platform-icon";
import { PlatformNav } from "@/components/platform-nav";
import { PublicationFeed } from "@/components/publication-feed";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { brands, type PlatformId } from "@/lib/ecosystem";
import {
  accountsForPlatform,
  LINKS_EXPORTED_AT,
  publicationsForPlatform,
} from "@/lib/publications";

/** Textos explicativos sobre o que cada plataforma permite embutir. */
const EMBED_NOTES: Record<PlatformId, string> = {
  youtube:
    "Vídeos e Shorts embutidos diretamente do YouTube, sem sair do site.",
  instagram:
    "Posts embutidos via Instagram. Quando o post não permite incorporação, o card abre o original.",
  tiktok:
    "Clique em Assistir para carregar o player. O TikTok limita embeds por domínio, então os vídeos são carregados um por vez; se falhar, abra o original.",
  x: "O X descontinuou os embeds públicos. Cada publicação abre diretamente no X.",
};

export function PlatformPage({
  platform,
  title,
  description,
  accent,
}: {
  platform: PlatformId;
  title: string;
  description: string;
  accent: string;
}) {
  const accounts = accountsForPlatform(platform);
  const publications = publicationsForPlatform(platform);

  return (
    <>
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-sm focus:bg-violet-500 focus:px-4 focus:py-2 focus:text-xs focus:text-white"
      >
        Pular para o conteúdo
      </a>
      <SiteHeader />

      <main id="conteudo" className="min-h-screen bg-[#05050a] text-white">
        <section className="relative overflow-hidden pb-16 pt-32 sm:pb-20 sm:pt-40">
          <div aria-hidden className="absolute inset-0 bg-grid opacity-60" />
          <div aria-hidden className="absolute inset-0 scanlines opacity-50" />
          <div
            aria-hidden
            className="absolute -left-40 top-10 h-[26rem] w-[26rem] rounded-full opacity-20 blur-[120px]"
            style={{ background: accent }}
          />

          <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
            <Link
              href="/"
              className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-400 transition-colors hover:text-violet-300"
            >
              <ArrowLeft size={14} />
              Voltar ao início
            </Link>

            <div className="mt-8 flex flex-wrap items-end justify-between gap-8">
              <div>
                <p
                  className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.3em]"
                  style={{ color: accent }}
                >
                  <PlatformIcon platform={platform} size={14} />
                  {"// Canais oficiais"}
                </p>
                <h1 className="mt-5 text-5xl font-black uppercase leading-[0.9] tracking-[-0.045em] text-white sm:text-7xl">
                  {title}
                  <br />
                  <span className="text-zinc-500">em rede.</span>
                </h1>
                <p className="mt-6 max-w-2xl text-sm leading-relaxed text-zinc-300 sm:text-base">
                  {description}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-x-8 gap-y-4 border-l border-white/10 pl-6">
                <div>
                  <div className="font-mono text-3xl font-bold text-white">
                    {String(accounts.length).padStart(2, "0")}
                  </div>
                  <div className="mt-1 font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-500">
                    Contas Sfera
                  </div>
                </div>
                <div>
                  <div className="font-mono text-3xl font-bold text-white">
                    {String(publications.length).padStart(2, "0")}
                  </div>
                  <div className="mt-1 font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-500">
                    Publicações
                  </div>
                </div>
              </div>
            </div>

            <PlatformNav active={platform} className="mt-10" />
          </div>
        </section>

        <section className="border-y border-white/10 bg-white/[0.02] py-8">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="flex flex-wrap items-center gap-3">
              <CircleDot size={13} className="shrink-0 text-violet-300" />
              <p className="text-xs text-zinc-400">{EMBED_NOTES[platform]}</p>
              <p className="ml-auto font-mono text-[10px] uppercase tracking-[0.14em] text-zinc-600">
                Atualizado em {LINKS_EXPORTED_AT.slice(0, 10)}
              </p>
            </div>
          </div>
        </section>

        <section id="contas" className="scroll-mt-20 py-14 sm:py-20">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <p className="section-label">{"// 01 — Contas"}</p>
            <h2 className="mt-4 text-3xl font-black uppercase tracking-tight text-white sm:text-4xl">
              Todas as marcas
            </h2>

            <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
              {accounts.map((account) => {
                const brand = brands.find(
                  (item) =>
                    item.name.localeCompare(account.projectName, "pt-BR", {
                      sensitivity: "base",
                    }) === 0,
                );

                return (
                  <a
                    key={account.accountId}
                    href={account.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-3 border border-white/10 bg-white/[0.03] p-3 transition-colors hover:border-violet-400/40 hover:bg-white/[0.06]"
                  >
                    {brand ? (
                      <BrandLogo brand={brand} className="h-10 w-10 shrink-0" />
                    ) : (
                      <span
                        className="flex h-10 w-10 shrink-0 items-center justify-center border border-white/10"
                        style={{ color: accent }}
                      >
                        <PlatformIcon platform={platform} size={16} />
                      </span>
                    )}
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-xs font-semibold text-zinc-100">
                        {account.projectName}
                      </span>
                      <span className="block truncate font-mono text-[10px] text-zinc-500">
                        {account.handle}
                      </span>
                    </span>
                    <span className="shrink-0 font-mono text-[10px] text-zinc-500 group-hover:text-violet-300">
                      {String(account.links.length).padStart(2, "0")}
                    </span>
                    <ArrowUpRight
                      size={13}
                      className="shrink-0 text-zinc-600 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-violet-300"
                    />
                  </a>
                );
              })}
            </div>
          </div>
        </section>

        <section id="publicacoes" className="scroll-mt-20 pb-24">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="section-label">{"// 02 — Publicações"}</p>
                <h2 className="mt-4 text-3xl font-black uppercase tracking-tight text-white sm:text-4xl">
                  Últimas publicações
                </h2>
              </div>
            </div>

            {publications.length > 0 ? (
              <PublicationFeed
                platform={platform}
                accounts={accounts}
                publications={publications}
              />
            ) : (
              <div className="glass-panel card-cut p-10 text-center">
                <p className="text-sm text-zinc-400">
                  Nenhuma publicação cadastrada para {title} ainda.
                </p>
              </div>
            )}
          </div>
        </section>

        <SiteFooter />
      </main>
    </>
  );
}
