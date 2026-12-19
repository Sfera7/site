/**
 * Fonte única de verdade do ecossistema Sfera7.
 * Para adicionar/trocar uma conta, edite apenas `accounts` da marca correspondente.
 */

export const PLATFORMS = [
  { id: "youtube", label: "YouTube", short: "YT", color: "#ff4d4d" },
  { id: "instagram", label: "Instagram", short: "IG", color: "#e1306c" },
  { id: "tiktok", label: "TikTok", short: "TT", color: "#25f4ee" },
  { id: "x", label: "X", short: "X", color: "#e7e9ea" },
] as const;

export type PlatformId = (typeof PLATFORMS)[number]["id"];

export type SocialAccount = {
  platform: PlatformId;
  handle: string;
  href: string;
};

export type Brand = {
  slug: string;
  name: string;
  category: string;
  tagline: string;
  description: string;
  themes: string[];
  logo: string;
  accent: string;
  accounts: SocialAccount[];
  /** ID de um vídeo público do canal, usado no embed do YouTube. */
  featuredVideoId?: string;
  isCore?: boolean;
};

export const brands: Brand[] = [
  {
    slug: "sfera7",
    name: "Sfera7",
    category: "Núcleo da rede",
    tagline:
      "Mistérios históricos, curiosidades fascinantes e os enigmas da ciência e do mundo. Histórias intrigantes e fatos ocultos para quem gosta de explorar o desconhecido.",
    description:
      "O Sfera7 é dedicado ao que intriga, desafia o senso comum e desperta a curiosidade. Aqui exploramos mistérios históricos, fenômenos inexplicados, segredos da ciência, fatos pouco conhecidos e as grandes perguntas que atravessam o tempo. Mais do que curiosidades soltas, entregamos narrativas envolventes, investigações visuais e descobertas surpreendentes para quem gosta de olhar além do óbvio. O lado mais enigmático do ecossistema Sfera.",
    themes: [
      "Mistérios e Enigmas", "História Oculta", "Curiosidades da Ciência", "Fatos Fascinantes"
    ],
    logo: "/assets/logos/webp/sfera-7.webp",
    accent: "#a78bfa",
    isCore: true,
    accounts: [
      {
        platform: "youtube",
        handle: "@SferaSette",
        href: "https://youtube.com/@sferasette",
      },
      {
        platform: "instagram",
        handle: "@sferasette",
        href: "https://instagram.com/sferasette",
      },
      {
        platform: "tiktok",
        handle: "@sferasette",
        href: "https://www.tiktok.com/@sferasette",
      },
      {
        platform: "x",
        handle: "@sferasette",
        href: "https://x.com/sferasette",
      },
    ],
  },
  {
    slug: "sfera-bambini",
    name: "Sfera Bambini",
    category: "Infantil",
    tagline:
      "Histórias encantadoras, animações, músicas e descobertas feitas para os pequenos. Um espaço seguro, leve e criativo para imaginar, brincar e aprender.",
    description:
      "O Sfera Bambini reúne o melhor do entretenimento e aprendizado infantil em um ambiente seguro e acolhedor. Histórias animadas, músicas educativas, aventuras e descobertas criativas feitas para despertar a imaginação, estimular a curiosidade e divertir as crianças em cada fase. Um espaço pensado com carinho para toda a família acompanhar.",
    themes: ["Histórias Infantis", "Animações", "Músicas para Crianças", "Aprendizado e Diversão"],
    logo: "/assets/logos/webp/sfera-bambini.webp",
    accent: "#2DD4BF",
    accounts: [
      {
        platform: "youtube",
        handle: "@SferaBambini",
        href: "https://www.youtube.com/@SferaBambini",
      },
      {
        platform: "instagram",
        handle: "@sferabambini",
        href: "https://www.instagram.com/sferabambini",
      },
      {
        platform: "tiktok",
        handle: "@sferabambini",
        href: "https://www.tiktok.com/@sferabambini",
      },
      {
        platform: "x",
        handle: "@sferabambini",
        href: "https://x.com/SferaBambini",
      },
    ],
  },
  {
    slug: "sfera-comica",
    name: "Sfera Comica",
    category: "Humor",
    tagline:
      "Os melhores momentos do humor nacional. Cortes de stand-up, histórias impagáveis e as resenhas mais engraçadas dos maiores comediantes.",
    description:
      "O Sfera Comica reúne a nata do humor em cortes rápidos e envolventes. Trechos de stand-up, histórias de bastidores, improvisos e as melhores interações de comediantes em podcasts e palcos. O seu ponto de parada obrigatório para dar boas risadas.",
    themes: ["Stand-up Comedy", "Cortes de Humor", "Comediantes", "Resenhas e Improviso"],
    logo: "/assets/logos/webp/sfera-comica.webp",
    accent: "#f472b6",
    featuredVideoId: "wGxDE4mRy_w",
    accounts: [
      {
        platform: "youtube",
        handle: "@SferaComica",
        href: "https://www.youtube.com/@SferaComica",
      },
      {
        platform: "instagram",
        handle: "@sferacomica",
        href: "https://www.instagram.com/sferacomica",
      },
      {
        platform: "tiktok",
        handle: "@sferacomica",
        href: "https://www.tiktok.com/@sferacomica",
      },
      {
        platform: "x",
        handle: "@sferacomica",
        href: "https://x.com/SferaComica",
      },
    ],
  },
  {
    slug: "sfera-epica",
    name: "Sfera Epica",
    category: "Cinema & séries",
    tagline:
      "Cinema, séries, grandes sagas e os bastidores que marcam a história das telas. Cenas icônicas, detalhes ocultos e narrativa cinematográfica.",
    description:
      "O Sfera Epica mergulha no universo do cinema e das grandes séries. Bastidores de gravação, análises de cenas memoráveis, detalhes de roteiro, entrevistas de elenco e os momentos mais marcantes das maiores franquias das telas.",
    themes: ["Cinema", "Séries", "Bastidores", "Grandes Sagas", "Cultura"],
    logo: "/assets/logos/webp/sfera-epica.webp",
    accent: "#fbbf24",
    accounts: [
      {
        platform: "youtube",
        handle: "@SferaEpica",
        href: "https://youtube.com/@SferaEpica",
      },
      {
        platform: "instagram",
        handle: "@sferaepica",
        href: "https://instagram.com/sferaepica",
      },
      {
        platform: "tiktok",
        handle: "@sferaepica",
        href: "https://tiktok.com/@sferaepica",
      },
      {
        platform: "x",
        handle: "@sferaepica",
        href: "https://x.com/sferaepica",
      },
    ],
  },
  {
    slug: "sfera-logica",
    name: "Sfera Logica",
    category: "Tecnologia",
    tagline:
      "Programação, desenvolvimento front-end, inteligência artificial e cultura dev. Cortes e insights diretos para quem constrói o futuro digital.",
    description:
      "O Sfera Logica traduz a complexidade da tecnologia em conteúdo direto, prático e relevante. Aqui você acompanha cortes sobre programação, desenvolvimento web e front-end, inteligência artificial, carreira tech e ferramentas que aceleram o dia a dia de quem cria software.",
    themes: [
      "Programação",
      "Front-end & Web",
      "Inteligência Artificial",
      "Carreira Dev",
      "Tecnologia",
    ],
    logo: "/assets/logos/webp/sfera-logica.webp",
    accent: "#22d3ee",
    accounts: [
      {
        platform: "youtube",
        handle: "@SferaLogica",
        href: "https://youtube.com/@SferaLogica",
      },
      {
        platform: "instagram",
        handle: "@sferalogica",
        href: "https://instagram.com/sferalogica",
      },
      {
        platform: "tiktok",
        handle: "@sferalogica",
        href: "https://tiktok.com/@sferalogica",
      },
      {
        platform: "x",
        handle: "@sferalogica",
        href: "https://x.com/sferalogica",
      },
    ],
  },
  {
    slug: "sfera-ludica",
    name: "Sfera Ludica",
    category: "Games",
    tagline:
      "O universo gamer em alta voltagem. Os melhores cortes de gameplay, dicas estratégicas e os momentos mais épicos das livestreams.",
    description:
      "O Sfera Ludica reúne o que há de mais divertido, intenso e estratégico no mundo dos jogos. De momentos épicos em livestreams a dicas práticas de gameplay, cada vídeo é selecionado para entregar entretenimento direto ao ponto para quem vive a cultura gamer.",
    themes: ["Gameplay", "Cortes de Lives", "Dicas de Jogos", "Bastidores Gamer"],
    logo: "/assets/logos/webp/sfera-ludica.webp",
    accent: "#a3e635",
    featuredVideoId: "sILVk7657wY",
    accounts: [
      {
        platform: "youtube",
        handle: "@SferaLudica",
        href: "https://www.youtube.com/@SferaLudica",
      },
      {
        platform: "instagram",
        handle: "@sferaludica",
        href: "https://www.instagram.com/sferaludica",
      },
      {
        platform: "tiktok",
        handle: "@sferaludica",
        href: "https://www.tiktok.com/@sferaludica",
      },
      {
        platform: "x",
        handle: "@sferaludica",
        href: "https://x.com/SferaLudica",
      },
    ],
  },
  {
    slug: "sfera-macro",
    name: "Sfera Macro",
    category: "Economia & cenário",
    tagline:
      "Análise de cenário, economia, política e geopolítica sem ruído. Cortes e insights diretos para quem quer entender os movimentos que moldam o mercado e o mundo.",
    description:
      "O Sfera Macro filtra o excesso de informação para entregar clareza sobre economia, política, negócios e geopolítica. Aqui você encontra os melhores cortes, análises de cenário e debates essenciais para entender o que realmente movimenta o mercado e impacta o futuro.",
    themes: [
      "Economia",
      "Política",
      "Geopolítica",
      "Mercado Financeiro",
      "Visão de Cenário",
    ],
    logo: "/assets/logos/webp/sfera-macro.webp",
    accent: "#60a5fa",
    featuredVideoId: "DcsnGH15c6w",
    accounts: [
      {
        platform: "youtube",
        handle: "@SferaMacro",
        href: "https://www.youtube.com/@SferaMacro",
      },
      {
        platform: "instagram",
        handle: "@sferamacro",
        href: "https://instagram.com/sferamacro",
      },
      {
        platform: "tiktok",
        handle: "@sferamacro",
        href: "https://tiktok.com/@sferamacro",
      },
      {
        platform: "x",
        handle: "@sferamacro",
        href: "https://x.com/sferamacro",
      },
    ],
  },
  {
    slug: "sfera-mista",
    name: "Sfera Mista",
    category: "Variedades",
    tagline:
      "Desafios, reações, dinâmicas em grupo e resenhas rápidas com ritmo alto. Cortes afiados e compilados para quem quer entretenimento direto.",
    description:
      "O Sfera Mista reúne desafios, reações, quadros colaborativos e momentos de resenha em um ritmo ágil e sem enrolação. Pensado para alternar cortes de até 3 minutos com compilados e especiais de 8 minutos ou mais, o canal conecta dinâmicas de grupo, tendências e conversas que mantêm a atenção do começo ao fim.",
    themes: ["Desafios", "Reações", "Dinâmicas em Grupo", "Variedades e Cortes"],
    logo: "/assets/logos/webp/sfera-mista.webp",
    accent: "#00E5FF",
    accounts: [
      {
        platform: "youtube",
        handle: "@SferaMista",
        href: "https://www.youtube.com/@SferaMista",
      },
      {
        platform: "instagram",
        handle: "@sferamista",
        href: "https://www.instagram.com/sferamista",
      },
      {
        platform: "tiktok",
        handle: "@sferamista",
        href: "https://www.tiktok.com/@sferamista",
      },
      {
        platform: "x",
        handle: "@sferamista",
        href: "https://x.com/SferaMista",
      },
    ],
  },
  {
    slug: "sfera-nitida",
    name: "Sfera Nitida",
    category: "Saúde & Bem-estar",
    tagline:
      "Psicologia, neurociência, hábitos e comportamento humano. Reflexões e ciência prática para fortalecer a mente, o corpo e viver com mais clareza.",
    description:
      "O Sfera Nitida é dedicado ao que há de mais essencial: o funcionamento da mente e do corpo humano. Aqui reunimos psicologia prática, neurociência, filosofia aplicada, hábitos e saúde baseada em ciência para ajudar você a desenvolver foco, equilíbrio emocional e longevidade. Conteúdo direto, profundo e sem ruído para evoluir por dentro e por fora.",
    themes: ["Psicologia e Comportamento", "Neurociência e Foco", "Hábitos e Longevidade", "Desenvolvimento Mental"],
    logo: "/assets/logos/webp/sfera-nitida.webp",
    accent: "#FFF",
    accounts: [
      {
        platform: "youtube",
        handle: "@SferaNitida",
        href: "https://www.youtube.com/@SferaNitida",
      },
      {
        platform: "instagram",
        handle: "@sferanitida",
        href: "https://www.instagram.com/sferanitida",
      },
      {
        platform: "tiktok",
        handle: "@sferanitida",
        href: "https://www.tiktok.com/@sferanitida",
      },
      {
        platform: "x",
        handle: "@sferanitida",
        href: "https://x.com/SferaNitida",
      },
    ],
  },
  {
    slug: "sfera-notturna",
    name: "Sfera Notturna",
    category: "Música",
    tagline:
      "Música, atmosfera e criação sonora. Remixes, composições originais e paisagens sonoras feitas para ouvir, sentir e imergir.",
    description:
      "O Sfera Notturna é um espaço dedicado à música como experiência. Produções autorais, remixes, processos de composição e sonoridades pensadas para acompanhar a noite, o foco ou a introspecção. Aperte o play e entre no clima.",
    themes: [
      "Composição Original",
      "Remixes",
      "Produção Musical",
      "Atmosfera Sonora",
    ],
    logo: "/assets/logos/webp/sfera-notturna.webp",
    accent: "#c084fc",
    featuredVideoId: "f7uH65XJ1p8",
    accounts: [
      {
        platform: "youtube",
        handle: "@SferaNotturna",
        href: "https://www.youtube.com/@SferaNotturna",
      },
      {
        platform: "instagram",
        handle: "@sferanotturna",
        href: "https://instagram.com/sferanotturna",
      },
      {
        platform: "tiktok",
        handle: "@sferanotturna",
        href: "https://www.tiktok.com/@sferanotturna",
      },
      {
        platform: "x",
        handle: "@sferanotturna",
        href: "https://x.com/sferanotturna",
      },
    ],
  },
  {
    slug: "sfera-pratica",
    name: "Sfera Pratica",
    category: "Produtos & reviews",
    tagline:
      "Achados inteligentes, reviews sinceros e produtos que realmente facilitam o seu dia a dia. Curadoria prática antes de você comprar.",
    description:
      "O Sfera Pratica testa, filtra e seleciona os produtos mais úteis, criativos e com melhor custo-benefício do mercado. Reviews diretos, gadgets funcionais e soluções inteligentes para otimizar sua rotina, sua casa e seu setup sem gastar à toa.",
    themes: [
      "Achadinhos",
      "Reviews e Testes",
      "Gadgets Úteis",
      "Compras Inteligentes",
    ],
    logo: "/assets/logos/webp/sfera-pratica.webp",
    accent: "#34d399",
    accounts: [
      {
        platform: "youtube",
        handle: "@SferaPratica",
        href: "https://youtube.com/@SferaPratica",
      },
      {
        platform: "instagram",
        handle: "@sferapratica",
        href: "https://instagram.com/sferapratica",
      },
      {
        platform: "tiktok",
        handle: "@sferapratica",
        href: "https://www.tiktok.com/@sferapratica",
      },
      {
        platform: "x",
        handle: "@sferapratica",
        href: "https://x.com/sferapratica",
      },
    ],
  },
  {
    slug: "sfera-rara",
    name: "Sfera Rara",
    category: "Dossiês",
    tagline:
      "Dossiês completos sobre ícones, marcas, invenções e fenômenos culturais. Tudo o que importa para entender a história real de um tema.",
    description:
      "O Sfera Rara mergulha em pesquisas aprofundadas para entregar o panorama completo de figuras marcantes, empresas, criações, programas de TV e assuntos raros de interesse amplo. Em vez de recortes soltos ou enigmas isolados, cada edição organiza linha do tempo, bastidores, contexto e legado em um formato direto e enciclopédico.",
    themes: ["Dossiês Completos", "Biografias e Ícones", "Marcas e Invenções", "Cultura e Memória"],
    logo: "/assets/logos/webp/sfera-rara.webp",
    accent: "#D4AF37",
    accounts: [
      {
        platform: "youtube",
        handle: "@SferaRara",
        href: "https://www.youtube.com/@SferaRara",
      },
      {
        platform: "instagram",
        handle: "@sferarara",
        href: "https://www.instagram.com/sferarara",
      },
      {
        platform: "tiktok",
        handle: "@sferarara",
        href: "https://www.tiktok.com/@sferarara",
      },
      {
        platform: "x",
        handle: "@sferarara",
        href: "https://x.com/SferaRara",
      },
    ],
  }
];

export const TOTAL_BRANDS = brands.length;
export const TOTAL_ACCOUNTS = brands.reduce(
  (total, brand) => total + brand.accounts.length,
  0,
);
export const TOTAL_PLATFORMS = PLATFORMS.length;

export function accountFor(brand: Brand, platform: PlatformId) {
  return brand.accounts.find((account) => account.platform === platform);
}
