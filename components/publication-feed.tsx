"use client";

import { useMemo, useState } from "react";
import { BrandLogo } from "@/components/brand-logo";
import { PublicationCard } from "@/components/publication-card";
import { brands, type PlatformId } from "@/lib/ecosystem";
import type {
  PublicationAccount,
  PublicationWithAccount,
} from "@/lib/publications";

const TODAS = "__todas__";

export function PublicationFeed({
  platform,
  accounts,
  publications,
}: {
  platform: PlatformId;
  accounts: PublicationAccount[];
  publications: PublicationWithAccount[];
}) {
  const [selecionada, setSelecionada] = useState(TODAS);

  const contasComPublicacoes = useMemo(
    () =>
      accounts.filter((account) =>
        publications.some((item) => item.accountUrl === account.url),
      ),
    [accounts, publications],
  );

  const visiveis = useMemo(() => {
    if (selecionada === TODAS) return publications;

    const conta = accounts.find((item) => item.url === selecionada);
    return conta
      ? publications.filter((item) => item.accountUrl === conta.url)
      : publications;
  }, [accounts, publications, selecionada]);

  return (
    <>
      <div className="mb-6 flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => setSelecionada(TODAS)}
          aria-pressed={selecionada === TODAS}
          className={`inline-flex items-center gap-2 border px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.14em] transition-colors ${
            selecionada === TODAS
              ? "border-violet-400/50 bg-violet-500/15 text-white"
              : "border-white/10 bg-white/[0.03] text-zinc-400 hover:border-violet-400/30 hover:text-white"
          }`}
        >
          Todas
          <span className="text-zinc-500">{publications.length}</span>
        </button>

        {contasComPublicacoes.map((conta) => {
          const ativa = selecionada === conta.url;
          const brand = brands.find(
            (item) =>
              item.name.localeCompare(conta.projectName, "pt-BR", {
                sensitivity: "base",
              }) === 0,
          );
          const total = publications.filter(
            (item) => item.accountUrl === conta.url,
          ).length;

          return (
            <button
              key={conta.accountId}
              type="button"
              onClick={() => setSelecionada(conta.url)}
              aria-pressed={ativa}
              className={`inline-flex items-center gap-2 border px-3 py-2 font-mono text-[10px] uppercase tracking-[0.12em] transition-colors ${
                ativa
                  ? "border-violet-400/50 bg-violet-500/15 text-white"
                  : "border-white/10 bg-white/[0.03] text-zinc-400 hover:border-violet-400/30 hover:text-white"
              }`}
            >
              {brand ? (
                <BrandLogo brand={brand} className="h-5 w-5 shrink-0" />
              ) : null}
              <span className="max-w-[140px] truncate">{conta.projectName}</span>
              <span className="text-zinc-500">{String(total).padStart(2, "0")}</span>
            </button>
          );
        })}
      </div>

      <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-500">
        {visiveis.length} {visiveis.length === 1 ? "item" : "itens"} · da mais
        recente para a mais antiga
      </p>

      {visiveis.length > 0 ? (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {visiveis.map((publication, index) => (
            <PublicationCard
              key={publication.id}
              publication={publication}
              platform={platform}
              ordem={index + 1}
            />
          ))}
        </div>
      ) : (
        <div className="glass-panel card-cut p-10 text-center">
          <p className="text-sm text-zinc-400">
            Nenhuma publicação cadastrada para esta conta.
          </p>
        </div>
      )}
    </>
  );
}
