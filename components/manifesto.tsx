import { Activity, Compass, Layers } from "lucide-react";

const PILLARS = [
  {
    icon: Compass,
    number: "01",
    title: "Visão panorâmica",
    text: "Conectar os pontos entre economia, tecnologia, cinema, jogos, música, humor e utilidade prática.",
  },
  {
    icon: Layers,
    number: "02",
    title: "Conteúdo interdisciplinar",
    text: "Ensaios em vídeo, tendências e análises que atravessam os limites de um único assunto.",
  },
  {
    icon: Activity,
    number: "03",
    title: "Rede integrada",
    text: "Oito marcas especialistas, uma narrativa central e presença nas quatro plataformas que movem a cultura.",
  },
];

export function Manifesto() {
  return (
    <section id="manifesto" className="relative scroll-mt-20 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-14 lg:grid-cols-[1fr_1.05fr] lg:gap-20">
          <div>
            <p className="section-label">{"// 01 — Posicionamento"}</p>
            <h2 className="mt-5 text-4xl font-black uppercase leading-[0.95] tracking-tight text-white sm:text-5xl">
              Não é volume.
              <br />
              <span className="text-zinc-500">É contexto.</span>
            </h2>
            <p className="mt-7 max-w-lg text-base leading-relaxed text-zinc-400">
              O Sfera7 é o ponto de encontro de todo o ecossistema Sfera. As
              áreas se influenciam, se cruzam e moldam o mundo moderno — a
              nossa função é revelar essas conexões.
            </p>

            <div className="glass-panel card-cut mt-10 max-w-lg p-6 sm:p-8">
              <div className="font-mono text-[10px] uppercase tracking-[0.24em] text-violet-300/80">
                Nota de posicionamento
              </div>
              <p className="mt-4 text-sm leading-relaxed text-zinc-300">
                “Mais do que assuntos isolados, entregamos visão panorâmica,
                ensaios em vídeo, tendências e análises interdisciplinares para
                quem gosta de enxergar além da superfície.”
              </p>
              <div className="mt-6 flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-500">
                <span className="h-px w-8 bg-violet-400/60" />
                Sfera7 — núcleo da rede
              </div>
            </div>
          </div>

          <div className="grid gap-3 self-center sm:grid-cols-3 lg:grid-cols-1">
            {PILLARS.map((pillar) => (
              <article
                key={pillar.number}
                className="glass-panel group flex gap-5 p-6 transition-colors hover:border-violet-400/30 hover:bg-white/[0.055]"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-sm border border-violet-400/25 bg-violet-500/10 text-violet-300">
                  <pillar.icon size={20} strokeWidth={1.6} />
                </div>
                <div>
                  <div className="font-mono text-[10px] tracking-[0.2em] text-zinc-600">
                    {pillar.number}
                  </div>
                  <h3 className="mt-1 text-base font-semibold text-white">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                    {pillar.text}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
