import Link from "next/link";
import { PlatformIcon } from "@/components/platform-icon";
import { cn } from "@/lib/cn";
import { PLATFORMS, type PlatformId } from "@/lib/ecosystem";

/** Caminho lógico da página; o Next.js adiciona o basePath ao renderizar. */
export function platformHref(platform: PlatformId): string {
  return `/${platform}`;
}

export function PlatformNav({
  active,
  className,
}: {
  active?: PlatformId;
  className?: string;
}) {
  return (
    <nav
      aria-label="Páginas por plataforma"
      className={cn("flex flex-wrap gap-2", className)}
    >
      {PLATFORMS.map((platform) => {
        const isActive = platform.id === active;

        return (
          <Link
            key={platform.id}
            href={platformHref(platform.id)}
            aria-current={isActive ? "page" : undefined}
            className={cn(
              "inline-flex items-center gap-2 border px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.16em] transition-colors",
              isActive
                ? "border-violet-400/50 bg-violet-500/15 text-white"
                : "border-white/10 bg-white/[0.03] text-zinc-400 hover:border-violet-400/30 hover:text-white",
            )}
          >
            <PlatformIcon
              platform={platform.id}
              size={14}
              className={isActive ? "text-violet-300" : ""}
              style={{ color: isActive ? undefined : platform.color }}
            />
            {platform.label}
          </Link>
        );
      })}
    </nav>
  );
}
