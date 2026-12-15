import type { Metadata } from "next";
import { PlatformPage } from "@/components/platform-page";
import { PLATFORMS } from "@/lib/ecosystem";

const platform = PLATFORMS.find((item) => item.id === "instagram")!;

export const metadata: Metadata = {
  title: "Instagram",
  description:
    "Posts e reels das contas Sfera no Instagram: Sfera7 e suas marcas em um só lugar.",
};

export default function InstagramPage() {
  return (
    <PlatformPage
      platform="instagram"
      title="Instagram"
      description="Posts e reels de todas as marcas Sfera. Veja as publicações incorporadas e siga os perfis oficiais."
      accent={platform.color}
    />
  );
}
