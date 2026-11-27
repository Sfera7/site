import { ArrowDown, ArrowUpRight, MoveRight } from "lucide-react";
import {
  TOTAL_ACCOUNTS,
  TOTAL_BRANDS,
  TOTAL_PLATFORMS,
} from "@/lib/ecosystem";
import { assetPath } from "@/lib/site";

const STATS = [
  { value: String(TOTAL_BRANDS).padStart(2, "0"), label: "Marcas" },
  { value: String(TOTAL_ACCOUNTS).padStart(2, "0"), label: "Perfis sociais" },
  { value: String(TOTAL_PLATFORMS).padStart(2, "0"), label: "Plataformas" },
  { value: "01", label: "Ecossistema" },
];

export function Hero() {
  return (
    <section
      id="topo"
      className="relative flex min-h-[92vh] items-end overflow-hidden pb-20 pt-32 sm:items-center sm:pb-24"
    >
      <div
        aria-hidden
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `url("${assetPath("/assets/cover.webp")}")`,
        }}
      />
      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-r from-[#05050a] via-[#05050a]/90 to-[#05050a]/45"
      />
      <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-[#05050a] via-transparent to-[#05050a]/70" />
      <div aria-hidden className="absolute inset-0 bg-grid opacity-60" />
      <div aria-hidden className="absolute inset-0 scanlines opacity-60" />
      <div aria-hidden className="absolute -left-40 top-1/3 h-[32rem] w-[32rem] rounded-full bg-violet-600/20 blur-[140px]" />
      <div aria-hidden className="absolute -right-40 bottom-0 h-[28rem] w-[28rem] rounded-full bg-cyan-500/10 blur-[140px]" />

      <div className="relative mx-auto w-full max-w-7xl px-5 sm:px-8">
        <div className="max-w-3xl">
          <div className="mb-7 inline-flex items-center gap-2.5 rounded-full border border-violet-400/25 bg-violet-500/10 px-3.5 py-1.5">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-violet-400 opacity-70" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-violet-400" />
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-violet-200">
              Sistema ativo · rede integrada
            </span>
          </div>

          <h1 className="text-[clamp(3.2rem,9vw,7.5rem)] font-black uppercase leading-[0.86] tracking-[-0.055em] text-white">
            O quadro
            <br />
            <span className="bg-gradient-to-r from-violet-300 via-fuchsia-300 to-cyan-300 bg-clip-text text-transparent drop-shadow-[0_0_30px_rgba(167,139,250,0.25)]">
              completo.
            </span>
          </h1>

          <p className="mt-7 max-w-xl text-base leading-relaxed text-zinc-300 sm:text-lg">
            Economia, tecnologia, cultura, jogos e comportamento humano se
            cruzam. Uma rede de marcas que transforma assuntos isolados em
            contexto — com conteúdo feito para as plataformas onde a cultura
            acontece.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <a
              href="#ecosistema"
              className="group inline-flex items-center gap-3 rounded-sm bg-gradient-to-r from-violet-500 to-fuchsia-500 px-6 py-3.5 font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-white shadow-lg shadow-violet-900/40 transition-transform hover:-translate-y-0.5"
            >
              Explorar ecossistema
              <ArrowDown size={15} className="transition-transform group-hover:translate-y-0.5" />
            </a>
            <a
              href="#matriz"
              className="group inline-flex items-center gap-3 border border-white/15 px-6 py-3.5 font-mono text-[11px] uppercase tracking-[0.18em] text-zinc-200 transition-colors hover:border-violet-400/50 hover:bg-white/5"
            >
              Ver matriz de canais
              <MoveRight size={15} className="text-violet-300 transition-transform group-hover:translate-x-1" />
            </a>
          </div>
        </div>

        <div className="mt-16 grid max-w-3xl grid-cols-2 gap-x-6 gap-y-8 border-t border-white/10 pt-7 sm:grid-cols-4">
          {STATS.map((stat) => (
            <div key={stat.label} className="relative pl-4 before:absolute before:left-0 before:top-1 before:h-8 before:w-px before:bg-gradient-to-b before:from-violet-400 before:to-transparent">
              <div className="font-mono text-3xl font-bold tracking-tight text-white">
                {stat.value}
              </div>
              <div className="mt-1 font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-500">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="absolute bottom-6 right-5 hidden items-center gap-3 font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-600 sm:flex sm:right-8">
        Scroll
        <span className="h-px w-12 bg-gradient-to-r from-zinc-600 to-transparent" />
        <ArrowUpRight size={12} className="rotate-90" />
      </div>
    </section>
  );
}
