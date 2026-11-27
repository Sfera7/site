import { ArrowUpRight } from "lucide-react";
import { BrandLogo } from "@/components/brand-logo";
import { brands } from "@/lib/ecosystem";

export function SiteHeader() {
  const core = brands[0];

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/[0.06] bg-[#05050a]/70 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8">
        <a href="#topo" className="flex items-center gap-3" aria-label="Sfera7 — início">
          <BrandLogo brand={core} className="h-9 w-9" />
          <span className="font-mono text-xs font-bold uppercase tracking-[0.24em] text-white">
            Sfera7<span className="text-violet-400">{"//"}</span>Network
          </span>
        </a>

        <nav aria-label="Navegação principal" className="hidden items-center gap-7 md:flex">
          {[
            { href: "#manifesto", label: "Manifesto" },
            { href: "#ecosistema", label: "Ecossistema" },
            { href: "#matriz", label: "Matriz" },
          ].map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="font-mono text-[11px] uppercase tracking-[0.18em] text-zinc-400 transition-colors hover:text-violet-300"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <a
          href="https://x.com/sferasette"
          target="_blank"
          rel="noopener noreferrer"
          className="group flex items-center gap-2 rounded-full border border-violet-400/30 bg-violet-500/10 px-4 py-2 font-mono text-[11px] uppercase tracking-[0.14em] text-violet-200 transition-colors hover:bg-violet-500/20"
        >
          Seguir no X
          <ArrowUpRight size={14} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </a>
      </div>
    </header>
  );
}
