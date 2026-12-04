import "./globals.css";
import type { ReactNode } from "react";
import { TOTAL_ACCOUNTS, TOTAL_BRANDS } from "@/lib/ecosystem";
import { SITE_NAME, urlAbsoluto } from "@/lib/site";

export const metadata = {
  title: {
    default: `${SITE_NAME} — O quadro completo`,
    template: `%s | ${SITE_NAME}`,
  },
  description: `O Sfera7 é o núcleo de um ecossistema com ${TOTAL_BRANDS} marcas e ${TOTAL_ACCOUNTS} perfis no YouTube, Instagram, TikTok e X. Economia, tecnologia, cultura, jogos e comportamento em um só lugar.`,
  metadataBase: new URL(urlAbsoluto("/")),
  applicationName: SITE_NAME,
  // Caminho relativo: o Next resolve com o metadataBase e já inclui o basePath
  // quando publicado em https://sfera7.github.io/site/.
  icons: {
    icon: "favicon.svg",
  },
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    locale: "pt_BR",
    title: `${SITE_NAME} — O quadro completo`,
    description:
      "Economia, tecnologia, cultura, jogos e comportamento humano se cruzam. Conheça as 10 marcas do ecossistema Sfera.",
    images: [
      {
        url: "assets/cover-share.png",
        secureUrl: urlAbsoluto("/assets/cover-share.png"),
        type: "image/png",
        width: 1200,
        height: 630,
        alt: "Capa do ecossistema Sfera7",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    images: [
      {
        url: "assets/cover-share.png",
        alt: "Capa do ecossistema Sfera7",
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR">
      <body className="bg-[#05050a] text-white antialiased">{children}</body>
    </html>
  );
}
