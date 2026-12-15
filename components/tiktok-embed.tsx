"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Loader2, Play, RefreshCw } from "lucide-react";
import { VideoCover } from "@/components/video-cover";

/**
 * Player do TikTok carregado SOB DEMANDA.
 *
 * O TikTok limita embeds por domínio (ver "Usage limits" na documentação):
 * carregar 58 iframes de uma vez faz o player retornar "Access Denied" ou
 * "Unable to load player". Aqui, o iframe só é montado depois do clique e
 * cada card mostra um fallback distinto (autor + data) quando não está ativo.
 */
export function TikTokEmbed({
  src,
  href,
  title,
  handle,
  seed,
  ordem,
}: {
  src: string;
  href: string;
  title: string;
  handle: string;
  seed: string;
  ordem: number;
}) {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [estado, setEstado] = useState<"idle" | "loading" | "ready" | "error">(
    "idle",
  );

  useEffect(() => {
    if (estado !== "loading") return;

    // O player avisa falhas por postMessage; sem isso, o iframe pode ficar em
    // "Access Denied" silencioso dentro do card.
    function onMessage(event: MessageEvent) {
      if (event.source !== iframeRef.current?.contentWindow) return;

      const data = event.data as {
        "x-tiktok-player"?: boolean;
        type?: string;
      } | null;

      if (data?.["x-tiktok-player"] && data.type === "onPlayerReady") {
        setEstado("ready");
      } else if (
        data?.["x-tiktok-player"] &&
        (data.type === "onError" || data.type === "onPlayerError")
      ) {
        setEstado("error");
      }
    }

    window.addEventListener("message", onMessage);

    // Se o próprio TikTok negar o iframe (403), não há postMessage confiável.
    const timeout = window.setTimeout(() => {
      setEstado((atual) => (atual === "loading" ? "ready" : atual));
    }, 6000);

    return () => {
      window.removeEventListener("message", onMessage);
      window.clearTimeout(timeout);
    };
  }, [estado]);

  function assistir() {
    setEstado("loading");
  }

  if (estado === "error") {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="group/fallback relative flex aspect-[3/4] w-full items-center justify-center overflow-hidden border-b border-white/10 bg-gradient-to-br from-cyan-950/50 via-black to-violet-950/50"
      >
        <span className="bg-grid absolute inset-0 opacity-70" aria-hidden />
        <span className="relative flex flex-col items-center gap-3 text-center">
          <span className="flex h-14 w-14 items-center justify-center rounded-full border border-white/20 bg-black/50 text-white transition-all group-hover/fallback:scale-110 group-hover/fallback:border-cyan-300/60">
            <Play size={22} className="ml-0.5 fill-current" />
          </span>
          <span className="px-4 font-mono text-[10px] uppercase tracking-[0.14em] text-zinc-200">
            Assistir no TikTok
            <ArrowUpRight size={12} className="ml-1 inline" />
          </span>
          <span className="px-4 font-mono text-[9px] normal-case tracking-normal text-zinc-500">
            Este player atingiu o limite do TikTok. Abra o vídeo na plataforma.
          </span>
        </span>
      </a>
    );
  }

  if (estado === "idle") {
    return (
      <button
        type="button"
        onClick={assistir}
        aria-label={`Carregar vídeo de ${handle} no TikTok`}
        className="group/cover relative flex aspect-[3/4] w-full items-center justify-center overflow-hidden border-b border-white/10 sm:aspect-video"
      >
        <VideoCover seed={seed} ordem={ordem} handle={handle} />
        <span className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" aria-hidden />
        <span className="relative flex h-14 w-14 items-center justify-center rounded-full border border-white/20 bg-black/50 text-white transition-all group-hover/cover:scale-110 group-hover/cover:border-cyan-300/60">
          <Play size={22} className="ml-0.5 fill-current" />
        </span>
        <span className="absolute bottom-3 left-4 right-4 flex items-center justify-between gap-2 font-mono text-[9px] uppercase tracking-[0.14em] text-zinc-300">
          <span className="truncate">{handle}</span>
          <span className="shrink-0 text-cyan-300"> Assistir</span>
        </span>
      </button>
    );
  }

  return (
    <div className="relative aspect-[3/4] w-full overflow-hidden border-b border-white/10 bg-black sm:aspect-video">
      {estado === "loading" ? (
        <div className="absolute inset-0 flex items-center justify-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-400">
          <Loader2 size={14} className="animate-spin text-cyan-300" />
          Carregando player…
        </div>
      ) : null}

      <iframe
        ref={iframeRef}
        className={`absolute inset-0 h-full w-full transition-opacity ${
          estado === "ready" ? "opacity-100" : "opacity-0"
        }`}
        src={src}
        title={title}
        loading="lazy"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; fullscreen; gyroscope; picture-in-picture; web-share"
        referrerPolicy="strict-origin-when-cross-origin"
        allowFullScreen
      />

      <div className="absolute bottom-2 right-2 z-10 flex items-center gap-1.5">
        <button
          type="button"
          onClick={() => setEstado("error")}
          title="Player não carregou? Abrir no TikTok"
          aria-label="Player não carregou? Abrir no TikTok"
          className="flex h-7 w-7 items-center justify-center border border-white/15 bg-black/70 text-zinc-300 backdrop-blur transition-colors hover:text-white"
        >
          <RefreshCw size={12} />
        </button>
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-sm border border-white/15 bg-black/70 px-2 py-1 font-mono text-[9px] uppercase tracking-[0.12em] text-zinc-300 backdrop-blur transition-colors hover:border-cyan-300/50 hover:text-white"
        >
          Abrir no TikTok ↗
        </a>
      </div>
    </div>
  );
}
