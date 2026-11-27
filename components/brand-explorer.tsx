"use client";

import { useState, type CSSProperties } from "react";
import { ArrowUpRight, ChevronRight, CircleDot, MoveRight } from "lucide-react";
import { BrandLogo } from "@/components/brand-logo";
import { PlatformIcon } from "@/components/platform-icon";
import { VideoWidget } from "@/components/video-widget";
import { cn } from "@/lib/cn";
import { brands, PLATFORMS } from "@/lib/ecosystem";

export function BrandExplorer() {
  const [slugAtivo, setSlugAtivo] = useState(brands[0].slug);
  const marca = brands.find((brand) => brand.slug === slugAtivo) ?? brands[0];
  const indiceAtivo = brands.findIndex((brand) => brand.slug === marca.slug) + 1;

  return (
    <section id="ecosistema" className="relative scroll-mt-20 py-24 sm:py-32">
      <div aria-hidden className="absolute inset-x-0 top-0 h-96 bg-gradient-to-b from-violet-950/20 to-transparent" />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="section-label">{"// 02 — Ecossistema"}</p>
            <h2 className="mt-5 text-4xl font-black uppercase leading-[0.95] tracking-tight text-white sm:text-5xl">
              Oito marcas.
              <br />
              <span className="text-zinc-500">Uma direção.</span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-zinc-400">
            Selecione uma marca para conhecer a proposta, os temas e os canais
            ativos. Cada vertical fala a língua da sua plateia sem perder a
            conexão com o núcleo.
          </p>
        </div>

        <div className="grid gap-5 lg:grid-cols-[320px_1fr]">
          <div className="min-w-0">
            <div className="mb-2 flex items-center justify-between gap-3 lg:hidden">
              <span className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.12em] text-zinc-400">
                <MoveRight size={13} className="animate-nudge text-violet-300" />
                Arraste para ver as demais marcas
              </span>
              <span className="font-mono text-[10px] tracking-[0.16em] text-violet-300">
                {String(indiceAtivo).padStart(2, "0")}/{String(brands.length).padStart(2, "0")}
              </span>
            </div>

            <div
              role="tablist"
              aria-label="Marcas do ecossistema"
              className="flex w-full min-w-0 gap-2 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible lg:pb-0"
            >
              {brands.map((brand) => {
                const ativa = brand.slug === marca.slug;
                return (
                  <button
                    key={brand.slug}
                    type="button"
                    role="tab"
                    aria-selected={ativa}
                    aria-controls="painel-marca"
                    onClick={() => setSlugAtivo(brand.slug)}
                    className={cn(
                      "group flex min-w-[220px] shrink-0 items-center gap-3 border px-4 py-3 text-left transition-all lg:min-w-0",
                      ativa
                        ? "border-violet-400/40 bg-white/[0.07] shadow-[inset_3px_0_0_0_var(--tab-accent)]"
                        : "border-white/10 bg-white/[0.02] hover:border-white/20 hover:bg-white/[0.04]",
                    )}
                    style={{ "--tab-accent": brand.accent } as CSSProperties}
                  >
                    <BrandLogo brand={brand} className="h-9 w-9 shrink-0" />
                    <span className="min-w-0 flex-1">
                      <span className={cn("block truncate text-sm font-semibold", ativa ? "text-white" : "text-zinc-300")}>
                        {brand.name}
                      </span>
                      <span className="block truncate font-mono text-[10px] uppercase tracking-[0.14em] text-zinc-500">
                        {brand.category}
                      </span>
                    </span>
                    <ChevronRight
                      size={15}
                      className={cn("shrink-0 transition-transform", ativa ? "translate-x-0.5 text-violet-300" : "text-zinc-600 group-hover:translate-x-0.5")}
                    />
                  </button>
                );
              })}
            </div>
          </div>

          <div
            id="painel-marca"
            role="tabpanel"
            key={marca.slug}
            style={{ "--accent": marca.accent } as CSSProperties}
            className="glass-panel card-cut relative min-w-0 overflow-hidden p-6 sm:p-9"
          >
            <div
              aria-hidden
              className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full opacity-20 blur-[90px]"
              style={{ background: "var(--accent)" }}
            />

            <div className="relative">
              <div className="flex flex-wrap items-center gap-5">
                <div className="h-20 w-20 shrink-0 rounded-sm border border-white/10 bg-black/40 p-2 sm:h-24 sm:w-24">
                  <BrandLogo brand={marca} className="h-full w-full" />
                </div>
                <div>
                  <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] text-[var(--accent)]">
                    <CircleDot size={12} />
                    {marca.category}
                  </div>
                  <h3 className="mt-2 text-3xl font-black tracking-tight text-white sm:text-4xl">
                    {marca.name}
                  </h3>
                  <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-500">
                    {marca.accounts.length}/{PLATFORMS.length} plataformas ativas
                  </p>
                </div>
              </div>

              <p className="mt-7 text-lg font-medium leading-snug text-zinc-100">
                {marca.tagline}
              </p>
              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-zinc-400">
                {marca.description}
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {marca.themes.map((tema) => (
                  <span
                    key={tema}
                    className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-zinc-400"
                  >
                    {tema}
                  </span>
                ))}
              </div>

              <div className="mt-8 grid gap-2.5 sm:grid-cols-2 xl:grid-cols-4">
                {marca.accounts.map((conta) => (
                  <a
                    key={conta.platform}
                    href={conta.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-3 border border-white/10 bg-black/30 px-3.5 py-3 transition-all hover:-translate-y-0.5 hover:border-[var(--accent)]/50 hover:bg-white/[0.05]"
                  >
                    <PlatformIcon
                      platform={conta.platform}
                      size={18}
                      className="shrink-0 text-[var(--accent)]"
                    />
                    <span className="min-w-0 flex-1">
                      <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-500">
                        {PLATFORMS.find((plataforma) => plataforma.id === conta.platform)?.label}
                      </span>
                      <span className="block truncate text-xs font-medium text-zinc-200">
                        {conta.handle}
                      </span>
                    </span>
                    <ArrowUpRight size={14} className="text-zinc-600 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--accent)]" />
                  </a>
                ))}
              </div>

              <div className="mt-9">
                <VideoWidget brand={marca} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
