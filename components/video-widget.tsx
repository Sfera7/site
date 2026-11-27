import { ArrowUpRight, PlayCircle } from "lucide-react";
import { PlatformIcon } from "@/components/platform-icon";
import type { Brand } from "@/lib/ecosystem";

export function VideoWidget({ brand }: { brand: Brand }) {
  const youtube = brand.accounts.find((account) => account.platform === "youtube");

  if (!youtube) return null;

  return (
    <div className="border-t border-white/10 pt-6">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] text-zinc-400">
          <PlatformIcon platform="youtube" size={13} className="text-red-400" />
          Vídeo em destaque · YouTube
        </div>
        <a
          href={youtube.href}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-violet-300 hover:text-violet-200"
        >
          Abrir canal
          <ArrowUpRight size={12} />
        </a>
      </div>

      {brand.featuredVideoId ? (
        <div className="relative aspect-video overflow-hidden border border-white/10 bg-black">
          <iframe
            className="absolute inset-0 h-full w-full"
            src={`https://www.youtube-nocookie.com/embed/${brand.featuredVideoId}?rel=0&modestbranding=1`}
            title={`Vídeo em destaque de ${brand.name} no YouTube`}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
            loading="lazy"
          />
        </div>
      ) : (
        <div className="flex flex-wrap items-center justify-between gap-4 border border-white/10 bg-black/30 p-5">
          <div className="flex items-center gap-3">
            <PlayCircle size={20} className="text-zinc-500" />
            <p className="text-sm text-zinc-400">
              Ainda sem vídeo público em destaque.
            </p>
          </div>
          <a
            href={youtube.href}
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-[10px] uppercase tracking-[0.16em] text-violet-300 hover:text-violet-200"
          >
            Ver canal
          </a>
        </div>
      )}

      <p className="mt-3 font-mono text-[10px] leading-relaxed text-zinc-600">
        Embed oficial do YouTube, carregado apenas quando a marca é selecionada.
      </p>
    </div>
  );
}
