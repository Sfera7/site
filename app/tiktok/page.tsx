import type { Metadata } from "next";
import { PlatformPage } from "@/components/platform-page";
import { PLATFORMS } from "@/lib/ecosystem";

const platform = PLATFORMS.find((item) => item.id === "tiktok")!;

export const metadata: Metadata = {
  title: "TikTok",
  description:
    "Vídeos das contas Sfera no TikTok: Sfera7 e suas marcas em um só lugar.",
};

export default function TikTokPage() {
  return (
    <PlatformPage
      platform="tiktok"
      title="TikTok"
      description="Os vídeos mais recentes das marcas Sfera no TikTok, com player oficial incorporado e link para o original."
      accent={platform.color}
    />
  );
}
