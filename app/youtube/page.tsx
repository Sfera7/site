import type { Metadata } from "next";
import { PlatformPage } from "@/components/platform-page";
import { PLATFORMS } from "@/lib/ecosystem";

const platform = PLATFORMS.find((item) => item.id === "youtube")!;

export const metadata: Metadata = {
  title: "YouTube",
  description:
    "Vídeos e Shorts das contas Sfera no YouTube: Sfera7 e suas marcas em um só lugar.",
};

export default function YouTubePage() {
  return (
    <PlatformPage
      platform="youtube"
      title="YouTube"
      description="Vídeos, Shorts e canais completos de todas as marcas do ecossistema Sfera. Explore cada publicação sem sair do site."
      accent={platform.color}
    />
  );
}
