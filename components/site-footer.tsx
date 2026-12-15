import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { BrandLogo } from "@/components/brand-logo";
import { PlatformIcon } from "@/components/platform-icon";
import { PlatformNav } from "@/components/platform-nav";
import { brands, PLATFORMS } from "@/lib/ecosystem";

const CANAIS_DESTAQUE = brands[0].accounts;

export function SiteFooter() {
  return (
    <>
      <section className="relative overflow-hidden px-5 pb-24 pt-8 sm:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="card-cut relative overflow-hidden border border-violet-400/25 bg-gradient-to-br from-violet-600/25 via-fuchsia-600/10 to-cyan-500/15 p-8 sm:p-14">
            <div aria-hidden className="absolute inset-0 bg-grid opacity-40" />
            <div aria-hidden className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-violet-500/25 blur-[100px]" />
            <div className="relative flex flex-wrap items-end justify-between gap-9">
              <div className="max-w-2xl">
                <p className="section-label">{"// 04 — Conexão"}</p>
                <h2 className="mt-5 text-4xl font-black uppercase leading-[0.92] tracking-tight text-white sm:text-6xl">
                  As peças estão
                  <br />
                  <span className="bg-gradient-to-r from-violet-300 to-cyan-300 bg-clip-text text-transparent">
                    conectadas.
                  </span>
                </h2>
                <p className="mt-6 max-w-lg text-sm leading-relaxed text-zinc-300">
                  Do núcleo às sete verticais: um ecossistema pronto para
                  transformar contexto em influência, e influência em escala.
                  Acompanhe os canais oficiais.
                </p>
              </div>

              <div className="flex flex-wrap gap-2.5">
                {CANAIS_DESTAQUE.map((conta) => {
                  const plataforma = PLATFORMS.find(
                    (item) => item.id === conta.platform,
                  );

                  return (
                    <a
                      key={conta.platform}
                      href={conta.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-3 border border-white/20 bg-black/30 px-4 py-3 transition-colors hover:border-violet-300/60 hover:bg-white/10"
                    >
                      <PlatformIcon
                        platform={conta.platform}
                        size={16}
                        className="shrink-0 text-violet-300"
                      />
                      <span className="text-left">
                        <span className="block font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-white">
                          {plataforma?.label}
                        </span>
                        <span className="mt-0.5 block font-mono text-[10px] tracking-[0.08em] text-zinc-400">
                          {conta.handle}
                        </span>
                      </span>
                      <ArrowUpRight size={13} className="text-zinc-500 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-violet-300" />
                    </a>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10 py-10">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-6 px-5 sm:px-8">
          <Link href="/" className="flex items-center gap-3">
            <BrandLogo brand={brands[0]} className="h-8 w-8" />
            <span className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-zinc-300">
              Sfera7 <span className="text-violet-400">{"//"}</span> Network
            </span>
          </Link>
          <nav aria-label="Links do rodapé" className="flex flex-wrap gap-5">
            {[
              { href: "/#manifesto", label: "Manifesto" },
              { href: "/#ecosistema", label: "Ecossistema" },
              { href: "/#matriz", label: "Matriz" },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-500 transition-colors hover:text-violet-300"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <PlatformNav />
          <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-600">
            © {new Date().getFullYear()} Sfera7
          </span>
        </div>
      </footer>
    </>
  );
}
