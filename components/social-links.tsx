import {
  ArrowUpRight,
  Instagram,
  MessageCircle,
  Music2,
  Send,
  Twitter,
  Youtube,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/cn";
import {
  socialLinks,
  type SocialIconName,
} from "@/lib/social-links";

const ICONS: Record<SocialIconName, LucideIcon> = {
  instagram: Instagram,
  youtube: Youtube,
  tiktok: Music2,
  telegram: Send,
  whatsapp: MessageCircle,
  x: Twitter,
};

export function SocialLinks() {
  return (
    <nav aria-label="Redes sociais" className="space-y-3">
      {socialLinks.map((link) => {
        const Icon = ICONS[link.icon];

        return (
          <a
            key={link.label}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-4 rounded-2xl border border-zinc-200 bg-white px-4 py-3.5 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-violet-300 hover:shadow-md dark:border-white/10 dark:bg-white/[0.04] dark:hover:border-violet-400/40 dark:hover:bg-white/[0.07]"
          >
            <span
              className={cn(
                "flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-zinc-200 bg-zinc-50 dark:border-white/10 dark:bg-white/5",
                link.color,
              )}
            >
              <Icon size={20} strokeWidth={1.8} />
            </span>

            <span className="min-w-0 flex-1">
              <span className="block text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                {link.label}
              </span>
              <span className="block truncate text-xs text-zinc-500 dark:text-zinc-500">
                {link.handle}
              </span>
            </span>

            <ArrowUpRight
              size={17}
              className="text-zinc-400 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-violet-600 dark:text-zinc-600 dark:group-hover:text-violet-300"
            />
          </a>
        );
      })}
    </nav>
  );
}
