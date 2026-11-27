/**
 * Edite este arquivo para trocar os links, nomes de usuário e a ordem dos cards.
 * Os ícones disponíveis estão em SOCIAL_ICONS; cada um é mapeado para um ícone
 * do lucide-react em components/social-links.tsx.
 */
export const SOCIAL_ICONS = [
  "instagram",
  "youtube",
  "tiktok",
  "telegram",
  "whatsapp",
  "x",
] as const;

export type SocialIconName = (typeof SOCIAL_ICONS)[number];

export type SocialLink = {
  label: string;
  handle: string;
  href: string;
  icon: SocialIconName;
  /** Cor do ícone (classes Tailwind estáticas para o build do export). */
  color: string;
};

export const socialLinks: SocialLink[] = [
  {
    label: "Instagram",
    handle: "@sfera7",
    href: "https://instagram.com/sfera7",
    icon: "instagram",
    color: "text-pink-500 dark:text-pink-400",
  },
  {
    label: "YouTube",
    handle: "@sfera7",
    href: "https://youtube.com/@sfera7",
    icon: "youtube",
    color: "text-red-500 dark:text-red-400",
  },
  {
    label: "TikTok",
    handle: "@sfera7",
    href: "https://tiktok.com/@sfera7",
    icon: "tiktok",
    color: "text-cyan-600 dark:text-cyan-300",
  },
  {
    label: "Telegram",
    handle: "Canal oficial",
    href: "https://t.me/sfera7",
    icon: "telegram",
    color: "text-sky-500 dark:text-sky-400",
  },
  {
    label: "WhatsApp",
    handle: "Grupo oficial",
    href: "https://chat.whatsapp.com/SEU_GRUPO",
    icon: "whatsapp",
    color: "text-emerald-600 dark:text-emerald-400",
  },
  {
    label: "X",
    handle: "@sfera7",
    href: "https://x.com/sfera7",
    icon: "x",
    color: "text-zinc-700 dark:text-zinc-200",
  },
];
