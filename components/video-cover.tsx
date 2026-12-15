import type { CSSProperties, ReactNode } from "react";

/** Paleta de fundos para as capas geradas (sem depender de API externa). */
const PALETAS = [
  ["#0b1120", "#1e3a8a", "#38bdf8"],
  ["#160b20", "#6b21a8", "#e879f9"],
  ["#050f14", "#0f766e", "#2dd4bf"],
  ["#1a0b0b", "#9f1239", "#fb7185"],
  ["#0d0b1a", "#4338ca", "#a5b4fc"],
  ["#140d05", "#b45309", "#fbbf24"],
  ["#08130d", "#15803d", "#86efac"],
  ["#120a12", "#be185d", "#f9a8d4"],
] as const;

const PADROES = ["circulos", "linhas", "blocos", "arcos"] as const;

/** Hash determinístico simples para dar identidade única a cada post. */
function hash(texto: string): number {
  let valor = 0;
  for (let i = 0; i < texto.length; i += 1) {
    valor = (valor * 31 + texto.charCodeAt(i)) >>> 0;
  }
  return valor;
}

/**
 * Capa gerada a partir do ID do post. Cada vídeo recebe cores e um padrão
 * diferentes, evitando que a listagem pareça uma repetição do mesmo card.
 */
export function VideoCover({
  seed,
  ordem,
  handle,
  children,
}: {
  seed: string;
  ordem: number;
  handle: string;
  children?: ReactNode;
}) {
  const valor = hash(seed);
  const paleta = PALETAS[valor % PALETAS.length];
  const padrao = PADROES[(valor >> 3) % PADROES.length];
  const angulo = 110 + (valor % 140);
  const x = 15 + ((valor >> 5) % 55);
  const y = 15 + ((valor >> 9) % 55);

  const estilo: CSSProperties = {
    background: `linear-gradient(${angulo}deg, ${paleta[0]} 0%, ${paleta[1]} 65%, ${paleta[2]} 140%)`,
  };

  return (
    <div
      className="absolute inset-0 overflow-hidden"
      style={estilo}
      aria-hidden="true"
    >
      {padrao === "circulos" ? (
        <>
          <span
            className="absolute rounded-full border border-white/10"
            style={{
              left: `${x}%`,
              top: `${y}%`,
              width: "70%",
              aspectRatio: "1",
              transform: "translate(-50%, -50%)",
            }}
          />
          <span
            className="absolute rounded-full border border-white/[0.06]"
            style={{
              left: `${x}%`,
              top: `${y}%`,
              width: "45%",
              aspectRatio: "1",
              transform: "translate(-50%, -50%)",
            }}
          />
        </>
      ) : null}

      {padrao === "linhas" ? (
        <span
          className="absolute inset-[-30%]"
          style={{
            backgroundImage:
              "repeating-linear-gradient(45deg, transparent 0 18px, rgba(255,255,255,0.055) 18px 19px)",
            transform: `rotate(${valor % 40}deg)`,
          }}
        />
      ) : null}

      {padrao === "blocos" ? (
        <span
          className="absolute inset-0 opacity-70"
          style={{
            backgroundImage: `linear-gradient(to right, rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.05) 1px, transparent 1px)`,
            backgroundSize: `${30 + (valor % 25)}px ${30 + (valor % 25)}px`,
          }}
        />
      ) : null}

      {padrao === "arcos" ? (
        <span
          className="absolute -right-1/4 -top-1/4 h-[130%] w-[130%] rounded-full border-[24px] border-white/[0.04]"
          style={{ transform: `rotate(${valor % 90}deg)` }}
        />
      ) : null}

      <span
        className="absolute bottom-3 right-3 font-mono text-[10px] font-bold tracking-[0.2em] text-white/25"
        style={{ color: paleta[2] }}
      >
        {String(ordem).padStart(2, "0")}
      </span>
      <span className="absolute bottom-3 left-3 font-mono text-[9px] uppercase tracking-[0.16em] text-white/35">
        {handle}
      </span>
    </div>
  );
}
