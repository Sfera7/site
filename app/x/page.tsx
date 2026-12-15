import type { Metadata } from "next";
import { PlatformPage } from "@/components/platform-page";
import { PLATFORMS } from "@/lib/ecosystem";

const platform = PLATFORMS.find((item) => item.id === "x")!;

export const metadata: Metadata = {
  title: "X",
  description:
    "Publicações das contas Sfera no X: Sfera7 e suas marcas em um só lugar.",
};

export default function XPage() {
  return (
    <PlatformPage
      platform="x"
      title="X"
      description="Posts e atualizações de todas as marcas Sfera no X. Abra cada publicação diretamente na plataforma."
      accent={platform.color}
    />
  );
}
