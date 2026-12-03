import type { Marco } from "@/components/Marcos";
import { plenario2026 } from "@/lib/equipa";

// Marcos do núcleo da IL Trofa (Quem Somos e página do aniversário do núcleo).
// Os quadrados com `foto` abrem-na ao clicar. Ficheiros em public/images/.
export const marcos: Marco[] = [
  {
    ano: "2021",
    titulo: "Primeiro encontro liberal na Trofa",
    texto: "Primeiro contacto entre simpatizantes e membros da IL no concelho.",
    foto: {
      src: "/images/geral/primeiro-encontro-liberais.jpg",
      alt: "Primeiro encontro de liberais na Trofa",
    },
  },
  {
    ano: "2022",
    titulo: "Deputados liberais eleitos pelo círculo do Porto",
    texto: "Primeira campanha liberal a passar na Trofa.",
    foto: {
      src: "/images/geral/sobre-acao-tenda.jpg",
      alt: "Ação de rua da Iniciativa Liberal na Trofa, com tenda e bandeiras",
    },
  },
  {
    ano: "2022",
    titulo: "Plenário fundador do núcleo",
    texto: "Primeiro grupo de coordenação eleito em São Romão do Coronado.",
    foto: {
      src: "/images/geral/plenario-2022-mesa.jpg",
      alt: "Mesa do plenário fundador do núcleo da IL Trofa, em 2022",
    },
  },
  {
    ano: "2024",
    titulo: "Primeiros Liberais Trofenses nas Listas à Assembleia da República",
    texto: "José Pedro Reis e Diamantino Costa integram as listas à Assembleia da República.",
    foto: {
      src: "/images/geral/marco-listas-ar-2024.jpg",
      alt: "Notícia: Trofenses na lista da Iniciativa Liberal ao Parlamento",
    },
  },
  {
    ano: "2024",
    titulo: "Plenário eletivo",
    texto: "Novo Grupo de Coordenação da IL Trofa eleito em Santiago de Bougado.",
    foto: {
      src: "/images/geral/plenario-2024-bougado.jpg",
      alt: "Plenário eletivo de 2024 no auditório da Junta de Freguesia de Bougado",
    },
  },
  {
    ano: "2025",
    titulo: "Primeiras autárquicas",
    texto:
      "Listas à Câmara e à Assembleia Municipal da Trofa e às juntas de freguesia de Bougado e Alvarelhos. A IL trouxe uma nova forma de fazer política às eleições.",
    foto: {
      src: "/images/geral/campanha-2025-rua.webp",
      alt: "Diamantino Costa, candidato à Câmara, e Ivo Silva com liberais trofenses e bandeiras da Iniciativa Liberal na rua, na campanha das autárquicas de 2025",
    },
  },
  {
    ano: "2026",
    titulo: "Representação no Conselho Municipal da Juventude",
    texto: "A IL passa a estar representada no Conselho pela primeira vez, com Duarte Pinheiro como membro efetivo e Afonso Couto como suplente.",
    foto: {
      src: "/images/geral/juventude-cmj.jpg",
      alt: "Representantes da Iniciativa Liberal no Conselho Municipal da Juventude",
    },
  },
  {
    ano: "2026",
    titulo: "Plenário eletivo",
    texto: plenario2026.realizado
      ? `Novo Grupo de Coordenação da IL Trofa eleito no ${plenario2026.local}, a ${plenario2026.data}.`
      : `Plenário eletivo da IL Trofa, no ${plenario2026.local}, para eleger o novo Grupo de Coordenação.`,
    foto: {
      src: "/images/geral/plenario-muro-2026.webp",
      alt: "Junta de Freguesia do Muro, com um expositor da Iniciativa Liberal à entrada",
    },
  },
];

// A história do núcleo, desenrolada, na parte "A IL na Trofa" da página "A nossa história" (pedido do Ivo,
// 30/11/2026: mais texto e fotos do que os marcos, que ficam curtos na página Quem Somos). Por ordem: a entrada
// "nucleo" é o lugar do aniversário (25 de junho de 2022, com o texto todo em lib/comemoracoes.ts).
// Factos: O Notícias da Trofa (20/4/2022 comissão instaladora; 12/7/2022 José Pedro Reis; 15/12/2022 deputados em
// Bougado; 24/1/2024 listas; 26/9/2024 Ivo Silva; 6/10/2026 Bruno Magalhães), Jornal do Ave e Rádio Festival
// (Jornadas da Educação, março de 2026), Trofa TV/SAPO (portal, 23/11/2026) e as páginas das autárquicas de 2025.
export type Foto = { src: string; w: number; h: number; alt: string };
export type EntradaNucleo =
  | { id: "nucleo"; ano: number }
  | {
      id: string;
      ano: number;
      quando?: string; // a data por extenso, quando se sabe
      titulo: string;
      texto: string[];
      foto?: Foto;
      noticia?: { texto: string; href: string };
      link?: { texto: string; href: string };
    };

export const historiaNucleo: EntradaNucleo[] = [
  {
    id: "nucleo-2021-encontro",
    ano: 2021,
    titulo: "O primeiro encontro",
    texto: [
      "Em 2021, simpatizantes e membros da Iniciativa Liberal que vivem no concelho encontraram-se pela primeira vez. Foi o primeiro passo para haver um núcleo na Trofa.",
    ],
    foto: { src: "/images/geral/primeiro-encontro-liberais.jpg", w: 789, h: 760, alt: "Primeiro encontro de liberais na Trofa, em 2021" },
  },
  {
    id: "nucleo-2022-campanha",
    ano: 2022,
    quando: "Janeiro de 2022",
    titulo: "A primeira campanha na Trofa",
    texto: [
      "Nas legislativas de 30 de janeiro de 2022, a campanha da Iniciativa Liberal passou pela Trofa pela primeira vez. O partido elegeu dois deputados pelo círculo do Porto, onde votam os trofenses: Carlos Guimarães Pinto e Patrícia Gilvaz.",
    ],
    foto: { src: "/images/geral/sobre-acao-tenda.jpg", w: 713, h: 681, alt: "Ação de rua da Iniciativa Liberal na Trofa, com tenda e bandeiras" },
  },
  {
    id: "nucleo-2022-aprovado",
    ano: 2022,
    quando: "10 de abril de 2022",
    titulo: "O núcleo é aprovado",
    texto: [
      "A Comissão Política Nacional da Iniciativa Liberal aprovou a criação do núcleo da Trofa. A comissão instaladora era formada por José Pedro Reis, Ivo Silva e Diamantino Costa.",
    ],
    noticia: { texto: "O Notícias da Trofa", href: "https://www.onoticiasdatrofa.pt/oficializado-nucleo-da-iniciativa-liberal/" },
  },
  { id: "nucleo", ano: 2022 },
  {
    id: "nucleo-2022-deputados",
    ano: 2022,
    quando: "17 de dezembro de 2022",
    titulo: "Aqui há Parlamento",
    texto: [
      "Os deputados Carlos Guimarães Pinto e Patrícia Gilvaz vieram ao auditório da Junta de Freguesia de Santiago de Bougado falar com a população sobre o trabalho no Parlamento. Foi a primeira edição do «Aqui há Parlamento».",
    ],
    foto: { src: "/images/eventos/aqui-ha-parlamento/parlamento-38.jpg", w: 1600, h: 1064, alt: "A mesa do Aqui há Parlamento, com os deputados liberais, no auditório da Junta de Freguesia de Santiago de Bougado" },
    link: { texto: "O evento →", href: "/eventos/aqui-ha-parlamento" },
    noticia: { texto: "O Notícias da Trofa", href: "https://www.onoticiasdatrofa.pt/deputados-da-il-em-bougado/" },
  },
  {
    id: "nucleo-2024-listas",
    ano: 2024,
    quando: "Janeiro de 2024",
    titulo: "Trofenses nas listas ao Parlamento",
    texto: [
      "Para as legislativas de 10 de março de 2024, José Pedro Reis e Diamantino Costa entraram na lista da Iniciativa Liberal pelo círculo do Porto. Foi a primeira vez que liberais da Trofa foram candidatos à Assembleia da República.",
    ],
    foto: { src: "/images/geral/marco-listas-ar-2024.jpg", w: 1312, h: 677, alt: "Notícia de O Notícias da Trofa: Trofenses na lista da Iniciativa Liberal ao Parlamento" },
    noticia: { texto: "O Notícias da Trofa", href: "https://www.onoticiasdatrofa.pt/trofenses-na-lista-da-iniciativa-liberal-ao-parlamento/" },
  },
  {
    id: "nucleo-2024-plenario",
    ano: 2024,
    quando: "Setembro de 2024",
    titulo: "Um novo grupo de coordenação",
    texto: [
      "O plenário eletivo, no auditório da Junta de Freguesia de Bougado, elegeu um novo grupo de coordenação, com Ivo Silva como coordenador. O núcleo começou a recolher ideias para o programa das autárquicas.",
    ],
    foto: { src: "/images/geral/plenario-2024-bougado.jpg", w: 652, h: 636, alt: "Plenário eletivo de 2024 no auditório da Junta de Freguesia de Bougado" },
    noticia: { texto: "O Notícias da Trofa", href: "https://www.onoticiasdatrofa.pt/com-novo-lider-iniciativa-liberal-recolhe-ideias-para-programa-eleitoral-autarquico/" },
  },
  {
    id: "autarquicas-2025",
    ano: 2025,
    quando: "12 de outubro de 2025",
    titulo: "As primeiras autárquicas",
    texto: [
      "A IL Trofa apresentou os seus candidatos a 2 de agosto e o programa a 12 de setembro, no auditório da Escola Secundária da Trofa, com a presença de Mariana Leitão, presidente da Iniciativa Liberal.",
      "A 12 de outubro, foi a votos pela primeira vez, com listas à Câmara, à Assembleia Municipal e às freguesias de Bougado e de Alvarelhos. Diamantino Costa foi o candidato à Câmara.",
    ],
    foto: { src: "/images/eventos/candidatura-2025/02.webp", w: 1080, h: 1440, alt: "Apoiantes com bandeiras da Iniciativa Liberal na apresentação dos candidatos da IL Trofa, em agosto de 2025" },
    link: { texto: "As nossas listas e propostas →", href: "/autarquicas-2025" },
  },
  {
    id: "nucleo-2026-educacao",
    ano: 2026,
    quando: "Março de 2026",
    titulo: "Jornadas Liberais da Educação",
    texto: [
      "O núcleo organizou as Jornadas Liberais da Educação, sobre o futuro da educação no concelho. Começaram com uma visita ao CENFIM da Trofa, com o deputado Carlos Guimarães Pinto.",
    ],
    noticia: { texto: "Jornal do Ave", href: "https://jornaldoave.sapo.pt/iniciativa-liberal-arranca-jornadas-da-educacao-com-visita-ao-cenfim-da-trofa/" },
  },
  {
    id: "nucleo-2026-cmj",
    ano: 2026,
    titulo: "No Conselho Municipal da Juventude",
    texto: [
      "A IL passou a estar representada pela primeira vez no Conselho Municipal da Juventude, com Duarte Pinheiro como membro efetivo e Afonso Couto como suplente.",
    ],
    foto: { src: "/images/geral/juventude-cmj.jpg", w: 1438, h: 920, alt: "Representantes da Iniciativa Liberal no Conselho Municipal da Juventude" },
  },
  {
    id: "nucleo-2026-plenario",
    ano: 2026,
    quando: "3 de outubro de 2026",
    titulo: "Bruno Magalhães, novo coordenador",
    texto: [
      "O plenário eletivo, na Junta de Freguesia do Muro, elegeu um novo grupo de coordenação, com Bruno Magalhães como coordenador. O novo coordenador prometeu uma oposição de escrutínio à Câmara Municipal.",
    ],
    foto: { src: "/images/geral/plenario-muro-2026.webp", w: 1086, h: 1448, alt: "Junta de Freguesia do Muro, com um expositor da Iniciativa Liberal à entrada" },
    noticia: { texto: "O Notícias da Trofa", href: "https://www.onoticiasdatrofa.pt/bruno-magalhaes-eleito-coordenador-da-iniciativa-liberal-da-trofa/" },
  },
  {
    id: "nucleo-2026-dados",
    ano: 2026,
    quando: "Novembro de 2026",
    titulo: "Dados da Trofa",
    texto: [
      "O núcleo lançou o portal Dados da Trofa, com os números do concelho e da Câmara Municipal num só sítio, comparados com os concelhos vizinhos, e pediu mais transparência à Câmara.",
    ],
    noticia: { texto: "Trofa TV", href: "https://sapo.pt/artigo/il-trofa-cria-portal-de-dados-publicos-e-pede-maior-transparencia-a-camara-municipal-6b046ef82feb67ff6b8d3d66" },
    link: { texto: "Ver os Dados da Trofa →", href: "/dados" },
  },
];
