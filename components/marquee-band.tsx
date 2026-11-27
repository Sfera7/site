import { brands } from "@/lib/ecosystem";

export function MarqueeBand() {
  const items = brands.map((brand) => brand.name);

  return (
    <div className="marquee relative border-y border-white/10 bg-white/[0.025] py-4">
      <div className="marquee-track">
        {[0, 1].map((copy) => (
          <div
            key={copy}
            aria-hidden={copy === 1}
            className="flex items-center"
          >
            {items.map((name) => (
              <span
                key={`${copy}-${name}`}
                className="flex items-center gap-6 whitespace-nowrap px-6 font-mono text-xs uppercase tracking-[0.28em] text-zinc-400"
              >
                {name}
                <span className="text-violet-400/70">◆</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
