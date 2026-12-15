"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";
import { BrandLogo } from "@/components/brand-logo";
import { PlatformIcon } from "@/components/platform-icon";
import { platformHref } from "@/components/platform-nav";
import { brands, PLATFORMS } from "@/lib/ecosystem";

const HOME_LINKS = [
  { href: "/#manifesto", label: "Manifesto" },
  { href: "/#ecosistema", label: "Ecossistema" },
  { href: "/#matriz", label: "Matriz" },
];

export function SiteHeader() {
  const core = brands[0];
  const [mobileOpen, setMobileOpen] = useState(false);
  const [canaisOpen, setCanaisOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/[0.06] bg-[#05050a]/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-5 sm:px-8">
        <Link href="/" className="flex shrink-0 items-center gap-3" aria-label="Sfera7 — início">
          <BrandLogo brand={core} className="h-9 w-9" />
          <span className="font-mono text-xs font-bold uppercase tracking-[0.24em] text-white">
            Sfera7
          </span>
        </Link>

        <nav aria-label="Navegação principal" className="hidden items-center gap-7 lg:flex">
          {HOME_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="font-mono text-[11px] uppercase tracking-[0.18em] text-zinc-400 transition-colors hover:text-violet-300"
            >
              {item.label}
            </Link>
          ))}

          <div className="relative">
            <button
              type="button"
              aria-expanded={canaisOpen}
              aria-haspopup="true"
              onClick={() => setCanaisOpen((open) => !open)}
              className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-white transition-colors hover:text-violet-300"
            >
              Canais
              <ChevronDown
                size={13}
                className={`transition-transform ${canaisOpen ? "rotate-180" : ""}`}
              />
            </button>

            {canaisOpen && (
              <>
                <button
                  type="button"
                  aria-label="Fechar menu de canais"
                  className="fixed inset-0 z-10 cursor-default"
                  onClick={() => setCanaisOpen(false)}
                />
                <div className="absolute right-0 top-8 z-20 w-56 border border-white/15 bg-[#090910] p-2 shadow-2xl shadow-black/60">
                  {PLATFORMS.map((platform) => (
                    <Link
                      key={platform.id}
                      href={platformHref(platform.id)}
                      onClick={() => setCanaisOpen(false)}
                      className="flex items-center gap-3 px-3 py-2.5 text-xs text-zinc-300 transition-colors hover:bg-white/5 hover:text-white"
                    >
                      <PlatformIcon
                        platform={platform.id}
                        size={15}
                        style={{ color: platform.color }}
                      />
                      {platform.label}
                    </Link>
                  ))}
                </div>
              </>
            )}
          </div>

          <a
            href="https://x.com/sferasette"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-1 rounded-full border border-violet-400/30 bg-violet-500/10 px-4 py-2 font-mono text-[10px] uppercase tracking-[0.14em] text-violet-200 transition-colors hover:bg-violet-500/20"
          >
            Seguir no X
            <ArrowUpRight size={14} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </nav>

        <div className="flex items-center gap-2 lg:hidden">
          <div className="relative">
            <button
              type="button"
              aria-expanded={canaisOpen}
              aria-haspopup="true"
              onClick={() => setCanaisOpen((open) => !open)}
              className="inline-flex items-center gap-1.5 border border-white/15 px-3 py-2 font-mono text-[10px] uppercase tracking-[0.14em] text-zinc-200"
            >
              Canais
              <ChevronDown
                size={12}
                className={`transition-transform ${canaisOpen ? "rotate-180" : ""}`}
              />
            </button>

            {canaisOpen && (
              <>
                <button
                  type="button"
                  aria-label="Fechar menu de canais"
                  className="fixed inset-0 z-10 cursor-default"
                  onClick={() => setCanaisOpen(false)}
                />
                <div className="absolute right-0 top-10 z-20 w-56 border border-white/15 bg-[#090910] p-2 shadow-2xl shadow-black/60">
                  {PLATFORMS.map((platform) => (
                    <Link
                      key={platform.id}
                      href={platformHref(platform.id)}
                      onClick={() => setCanaisOpen(false)}
                      className="flex items-center gap-3 px-3 py-2.5 text-xs text-zinc-300 transition-colors hover:bg-white/5 hover:text-white"
                    >
                      <PlatformIcon
                        platform={platform.id}
                        size={15}
                        style={{ color: platform.color }}
                      />
                      {platform.label}
                    </Link>
                  ))}
                </div>
              </>
            )}
          </div>

          <button
            type="button"
            aria-label={mobileOpen ? "Fechar menu" : "Abrir menu"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((open) => !open)}
            className="flex h-9 w-9 items-center justify-center border border-white/15 text-zinc-200"
          >
            {mobileOpen ? <X size={17} /> : <Menu size={17} />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          aria-label="Navegação móvel"
          className="border-t border-white/10 bg-[#05050a]/95 px-5 py-4 sm:px-8 lg:hidden"
        >
          <div className="mx-auto flex max-w-7xl flex-col gap-3">
            {HOME_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="font-mono text-[11px] uppercase tracking-[0.18em] text-zinc-400 transition-colors hover:text-violet-300"
              >
                {item.label}
              </Link>
            ))}
            <a
              href="https://x.com/sferasette"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-violet-300"
            >
              Seguir no X
              <ArrowUpRight size={13} />
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
