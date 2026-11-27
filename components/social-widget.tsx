"use client";

import { useEffect, useRef } from "react";
import { ArrowUpRight, RefreshCw } from "lucide-react";

declare global {
  interface Window {
    twttr?: {
      widgets: {
        load: (element?: HTMLElement | null) => void;
      };
    };
  }
}

let widgetsPromise: Promise<void> | null = null;

function loadTwitterWidgets(): Promise<void> {
  if (typeof window === "undefined") return Promise.resolve();
  if (window.twttr?.widgets) return Promise.resolve();

  if (!widgetsPromise) {
    widgetsPromise = new Promise((resolve) => {
      const script = document.createElement("script");
      script.src = "https://platform.twitter.com/widgets.js";
      script.async = true;
      script.charset = "utf-8";
      script.onload = () => resolve();
      script.onerror = () => resolve();
      document.body.appendChild(script);
    });
  }

  return widgetsPromise;
}

export function SocialWidget({ handle }: { handle: string }) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let ativo = true;

    loadTwitterWidgets().then(() => {
      if (ativo && window.twttr?.widgets) {
        window.twttr.widgets.load(containerRef.current);
      }
    });

    return () => {
      ativo = false;
    };
  }, [handle]);

  return (
    <div className="border-t border-white/10 pt-6">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] text-zinc-400">
          <RefreshCw size={12} className="text-violet-300" />
          Feed ao vivo · X / @{handle}
        </div>
        <a
          href={`https://x.com/${handle}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-violet-300 hover:text-violet-200"
        >
          Abrir perfil
          <ArrowUpRight size={12} />
        </a>
      </div>

      <div
        ref={containerRef}
        className="max-h-[420px] min-h-[240px] overflow-y-auto rounded-sm border border-white/10 bg-black/40 p-2 [&::-webkit-scrollbar]:w-1 [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-white/15"
      >
        <a
          className="twitter-timeline"
          data-theme="dark"
          data-chrome="noheader nofooter noborders transparent"
          data-height="400"
          data-dnt="true"
          data-lang="pt"
          href={`https://twitter.com/${handle}`}
        >
          Publicações de @{handle} no X
        </a>
      </div>
      <p className="mt-3 font-mono text-[10px] leading-relaxed text-zinc-600">
        Widget fornecido pelo X. Se o feed não carregar no seu navegador, use o
        link “Abrir perfil”.
      </p>
    </div>
  );
}
