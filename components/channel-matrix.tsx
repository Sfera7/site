import { Minus, MoveUpRight } from "lucide-react";
import { BrandLogo } from "@/components/brand-logo";
import { PlatformIcon } from "@/components/platform-icon";
import {
  accountFor,
  brands,
  PLATFORMS,
  TOTAL_ACCOUNTS,
  TOTAL_BRANDS,
} from "@/lib/ecosystem";

export function ChannelMatrix() {
  return (
    <section id="matriz" className="relative scroll-mt-20 py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="section-label">{"// 03 — Matriz de canais"}</p>
            <h2 className="mt-5 text-4xl font-black uppercase leading-[0.95] tracking-tight text-white sm:text-5xl">
              Presença por
              <br />
              <span className="text-zinc-500">plataforma.</span>
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-zinc-400">
            Cada marca atua onde o seu público está. Uma operação distribuída,
            com identidade própria e direção compartilhada.
          </p>
        </div>

        <div className="glass-panel divide-y divide-white/[0.06] md:hidden">
          {brands.map((brand) => (
            <div key={brand.slug} className="p-4">
              <a href="#ecosistema" className="flex items-center gap-3">
                <BrandLogo brand={brand} className="h-9 w-9 shrink-0" />
                <span className="min-w-0">
                  <span className="block text-sm font-semibold text-zinc-100">
                    {brand.name}
                  </span>
                  <span className="block font-mono text-[10px] uppercase tracking-[0.14em] text-zinc-500">
                    {brand.category}
                  </span>
                </span>
              </a>

              <div className="mt-3 grid grid-cols-2 gap-2">
                {PLATFORMS.map((plataforma) => {
                  const conta = accountFor(brand, plataforma.id);

                  if (!conta) {
                    return (
                      <div
                        key={plataforma.id}
                        className="flex items-center gap-2 border border-white/[0.06] px-2.5 py-2"
                      >
                        <Minus size={12} className="text-zinc-700" />
                        <span className="truncate font-mono text-[9px] uppercase tracking-widest text-zinc-700">
                          sem {plataforma.label}
                        </span>
                      </div>
                    );
                  }

                  return (
                    <a
                      key={plataforma.id}
                      href={conta.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${brand.name} no ${plataforma.label}: ${conta.handle}`}
                      className="group/cell flex min-w-0 items-center gap-2 border border-white/10 bg-black/25 px-2.5 py-2 transition-colors hover:border-violet-400/40"
                    >
                      <span style={{ color: plataforma.color }}>
                        <PlatformIcon platform={plataforma.id} size={14} />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block font-mono text-[9px] uppercase tracking-[0.12em] text-zinc-500">
                          {plataforma.label}
                        </span>
                        <span className="block truncate font-mono text-[10px] text-zinc-200">
                          {conta.handle}
                        </span>
                      </span>
                      <MoveUpRight
                        size={11}
                        className="shrink-0 text-zinc-600 transition-colors group-hover/cell:text-violet-300"
                      />
                    </a>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        <div className="glass-panel hidden overflow-x-auto md:block">
          <table className="w-full min-w-[760px] border-collapse text-left">
            <thead>
              <tr className="border-b border-white/10">
                <th scope="col" className="px-5 py-5 font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-500 sm:px-7">
                  Marca / Canal
                </th>
                {PLATFORMS.map((plataforma) => (
                  <th
                    key={plataforma.id}
                    scope="col"
                    className="w-40 px-4 py-5 font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-500"
                  >
                    <span className="inline-flex items-center gap-2">
                      <PlatformIcon platform={plataforma.id} size={14} className="text-zinc-500" />
                      {plataforma.label}
                    </span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {brands.map((brand) => (
                <tr
                  key={brand.slug}
                  className="group border-b border-white/[0.06] transition-colors last:border-0 hover:bg-white/[0.035]"
                >
                  <th scope="row" className="px-5 py-4 font-normal sm:px-7">
                    <a href="#ecosistema" className="flex items-center gap-3">
                      <BrandLogo brand={brand} className="h-9 w-9 shrink-0" />
                      <span>
                        <span className="block text-sm font-semibold text-zinc-100 group-hover:text-white">
                          {brand.name}
                        </span>
                        <span className="block font-mono text-[10px] uppercase tracking-[0.14em] text-zinc-500">
                          {brand.category}
                        </span>
                      </span>
                    </a>
                  </th>
                  {PLATFORMS.map((plataforma) => {
                    const conta = accountFor(brand, plataforma.id);
                    return (
                      <td key={plataforma.id} className="px-4 py-4">
                        {conta ? (
                          <a
                            href={conta.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`${brand.name} no ${plataforma.label}: ${conta.handle}`}
                            className="group/cell inline-flex items-center gap-2 text-zinc-400 transition-colors hover:text-white"
                          >
                            <span
                              className="flex h-7 w-7 items-center justify-center rounded-sm border border-white/10 bg-white/[0.03] transition-colors group-hover/cell:border-violet-400/40"
                              style={{ color: plataforma.color }}
                            >
                              <PlatformIcon platform={plataforma.id} size={14} />
                            </span>
                            <span className="font-mono text-[11px]">{conta.handle}</span>
                            <MoveUpRight size={11} className="opacity-0 transition-opacity group-hover/cell:opacity-100" />
                          </a>
                        ) : (
                          <span className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-zinc-700">
                            <Minus size={13} /> sem canal
                          </span>
                        )}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-600">
          Fonte: lib/ecosystem.ts · {TOTAL_BRANDS} marcas · {TOTAL_ACCOUNTS} perfis ativos
        </p>
      </div>
    </section>
  );
}
