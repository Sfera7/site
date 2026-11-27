import "./globals.css";
import type { ReactNode } from "react";
import { SITE_NAME, SITE_TAGLINE, urlAbsoluto } from "@/lib/site";

export const metadata = {
  title: {
    default: `${SITE_NAME} — Links`,
    template: `%s | ${SITE_NAME}`,
  },
  description: `${SITE_TAGLINE}. Encontre todos os canais oficiais do ${SITE_NAME}.`,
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
    title: `${SITE_NAME} — Links`,
    description: SITE_TAGLINE,
  },
  twitter: {
    card: "summary",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const THEME_SCRIPT = `
(function(){
  try{
    var t=localStorage.getItem('theme');
    if(t==='light'){document.documentElement.classList.remove('dark')}
    else{document.documentElement.classList.add('dark')}
  }catch(e){}
})()`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
      </head>
      <body className="min-h-screen bg-zinc-50 text-zinc-900 antialiased dark:bg-zinc-950 dark:text-zinc-100">
        {children}
      </body>
    </html>
  );
}
