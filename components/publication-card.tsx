import { ArrowUpRight, Play } from "lucide-react";
import { PlatformIcon } from "@/components/platform-icon";
import { TikTokEmbed } from "@/components/tiktok-embed";
import {
  formatPublicationDate,
  instagramEmbedUrl,
  tiktokEmbedUrl,
  youtubeVideoId,
  type PublicationWithAccount,
} from "@/lib/publications";
import type { PlatformId } from "@/lib/ecosystem";

function EmbedFrame({
  src,
  title,
}: {
  src: string;
  title: string;
}) {
  return (
    <div className="relative aspect-[3/4] w-full overflow-hidden border-b border-white/10 bg-black sm:aspect-video">
      <iframe
        className="absolute inset-0 h-full w-full"
        src={src}
        title={title}
        loading="lazy"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        referrerPolicy="strict-origin-when-cross-origin"
        allowFullScreen
      />
    </div>
  );
}

export function PublicationCard({
  publication,
  platform,
  ordem = 1,
}: {
  publication: PublicationWithAccount;
  platform: PlatformId;
  ordem?: number;
}) {
  const youtubeId = platform === "youtube" ? youtubeVideoId(publication.url) : null;
  const tiktokUrl = platform === "tiktok" ? tiktokEmbedUrl(publication.url) : null;
  const instagramUrl =
    platform === "instagram" ? instagramEmbedUrl(publication.url) : null;
  const data = formatPublicationDate(publication.date, publication.time);

  return (
    <article className="card-cut group flex min-w-0 flex-col overflow-hidden border border-white/10 bg-white/[0.035] transition-colors hover:border-violet-400/40">
      {youtubeId ? (
        <EmbedFrame
          src={`https://www.youtube-nocookie.com/embed/${youtubeId}?rel=0&modestbranding=1`}
          title={`Publicação de ${publication.projectName} no YouTube`}
        />
      ) : tiktokUrl ? (
        <TikTokEmbed
          src={tiktokUrl}
          href={publication.url}
          title={`Publicação de ${publication.projectName} no TikTok`}
          handle={publication.handle}
          seed={publication.id}
          ordem={ordem}
        />
      ) : instagramUrl ? (
        <EmbedFrame
          src={instagramUrl}
          title={`Publicação de ${publication.projectName} no Instagram`}
        />
      ) : (
        <a
          href={publication.url}
          target="_blank"
          rel="noopener noreferrer"
          className="relative flex aspect-video w-full items-center justify-center overflow-hidden border-b border-white/10 bg-gradient-to-br from-violet-950/60 via-black to-cyan-950/40 transition-transform"
        >
          <span className="bg-grid absolute inset-0 opacity-70" aria-hidden />
          <span className="relative flex h-14 w-14 items-center justify-center rounded-full border border-white/20 bg-black/50 text-white transition-all group-hover:scale-110 group-hover:border-violet-300/60">
            <Play size={22} className="ml-0.5 fill-current" />
          </span>
          <span className="absolute bottom-3 left-4 font-mono text-[9px] uppercase tracking-[0.2em] text-zinc-400">
            {platform === "x"
              ? "Ver publicação no X"
              : "Abrir publicação na plataforma"}
          </span>
        </a>
      )}

      <div className="flex min-w-0 flex-1 flex-col p-4">
        <div className="flex items-center justify-between gap-3">
          <span className="inline-flex min-w-0 items-center gap-2 text-xs font-semibold text-zinc-100">
            <PlatformIcon
              platform={platform}
              size={13}
              className="shrink-0 text-violet-300"
            />
            <span className="truncate">{publication.projectName}</span>
          </span>
          <span className="shrink-0 font-mono text-[9px] uppercase tracking-[0.14em] text-zinc-500">
            {publication.handle}
          </span>
        </div>

        {publication.text ? (
          <p className="mt-3 line-clamp-4 text-[13px] leading-relaxed text-zinc-300">
            {publication.text}
          </p>
        ) : null}

        <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.12em] text-zinc-500">
          {data}
        </p>

        <a
          href={publication.url}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-violet-300 transition-colors hover:text-violet-200"
        >
          Abrir original
          <ArrowUpRight size={12} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </a>
      </div>
    </article>
  );
}
