import type { CSSProperties } from "react";
import { Instagram, Music2, Youtube } from "lucide-react";
import type { PlatformId } from "@/lib/ecosystem";

type IconProps = {
  size?: number;
  className?: string;
  style?: CSSProperties;
};

function XIcon({ size = 20, className }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

const ICONS = {
  youtube: Youtube,
  instagram: Instagram,
  tiktok: Music2,
  x: XIcon,
} as const;

export function PlatformIcon({
  platform,
  size = 20,
  className,
  style,
}: IconProps & { platform: PlatformId }) {
  const Icon = ICONS[platform];
  return <Icon size={size} className={className} style={style} aria-hidden="true" />;
}
