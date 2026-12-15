import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PlatformIcon } from "@/components/platform-icon";
import { platformHref } from "@/components/platform-nav";
import { PLATFORMS } from "@/lib/ecosystem";
import {
  TOTAL_SFERA_ACCOUNTS,
  TOTAL_SFERA_PUBLICATIONS,
} from "@/lib/publications";

export function PlatformGateway() {
  return (
    <section className="py-8 sm:py-12">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="card-cut relative overflow-hidden border border-violet-400/25 bg-gradient-to-br from-violet-600/20 via-fuchsia-600/10 to-cyan-500/15 p-8 sm:p-12">
          <div aria-hidden className="absolute inset-0 bg-grid opacity-40" />
          <div
            aria-hidden
            className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-violet-500/25 blur-[100px]"
          />

          <div className="relative flex flex-wrap items-end justify-between gap-8">
            <div className="max-w-2xl">
              <p className="section-label">{"// 04 — Por plataforma"}</p>
              <h2 className="mt-5 text-4xl font-black uppercase leading-[0.92] tracking-tight text-white sm:text-5xl">
                O conteúdo
                <br />
                <span className="bg-gradient-to-r from-violet-300 to-cyan-300 bg-clip-text text-transparent">
                  no seu lugar.
                </span>
              </h2>
              <p className="mt-5 max-w-lg text-sm leading-relaxed text-zinc-300">
                Cada plataforma tem sua própria página com as publicações das{" "}
                {TOTAL_SFERA_ACCOUNTS} contas Sfera — {TOTAL_SFERA_PUBLICATIONS}{" "}
                links cadastrados no acervo. Embeds onde a plataforma permite,
                links diretos onde não permite.
              </p>
            </div>

            <div className="grid gap-2.5 sm:grid-cols-2">
              {PLATFORMS.map((platform) => (
                <Link
                  key={platform.id}
                  href={platformHref(platform.id)}
                  className="group inline-flex min-w-[180px] items-center gap-3 border border-white/20 bg-black/30 px-4 py-4 transition-colors hover:border-violet-300/60 hover:bg-white/10"
                >
                  <PlatformIcon
                    platform={platform.id}
                    size={18}
                    className="shrink-0 text-violet-300"
                  />
                  <span className="flex-1 font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-white">
                    {platform.label}
                  </span>
                  <ArrowUpRight
                    size={14}
                    className="text-zinc-500 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-violet-300"
                  />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
