import { BrandExplorer } from "@/components/brand-explorer";
import { ChannelMatrix } from "@/components/channel-matrix";
import { Hero } from "@/components/hero";
import { Manifesto } from "@/components/manifesto";
import { MarqueeBand } from "@/components/marquee-band";
import { PlatformGateway } from "@/components/platform-gateway";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export default function Home() {
  return (
    <>
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-sm focus:bg-violet-500 focus:px-4 focus:py-2 focus:text-xs focus:text-white"
      >
        Pular para o conteúdo
      </a>
      <SiteHeader />
      <main id="conteudo" className="min-h-screen bg-[#05050a] text-white">
        <Hero />
        <MarqueeBand />
        <Manifesto />
        <BrandExplorer />
        <ChannelMatrix />
        <PlatformGateway />
        <SiteFooter />
      </main>
    </>
  );
}
