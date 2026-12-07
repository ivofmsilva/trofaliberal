import { hojeEmLisboa } from "@/lib/datasAnuais";

export type Evento = {
  titulo: string;
  data: string; // texto livre, ex.: "17 de dezembro, 16h"
  // Opcional: início em formato ISO (ex.: "2026-12-05T20:00:00+00:00"). Com ele, o evento vai
  // também numa ficha para o Google (pode aparecer nas pesquisas de eventos).
  inicio?: string;
  local?: string;
  href?: string;
  // Opcionais: uma frase a explicar o evento e o cartaz (ficheiro em public/images/eventos/).
  texto?: string;
  imagem?: string;
  // Opcional: uma ação dentro do site (ex.: reservar → contactos).
  acao?: { texto: string; href: string };
  // Opcional: só aparece a partir deste dia (AAAA-MM-DD, hora de Lisboa), ex.: o seguinte depois de um evento acabar.
  desde?: string;
};

// COMO ADICIONAR UM EVENTO: acrescenta um bloco igual ao exemplo abaixo (entre as
// chavetas, separado por vírgula). Aparece sozinho na página Eventos (Calendário)
// E na Home. Para o tirar depois do evento, apaga o bloco.
//
//   {
//     titulo: "Fino Liberal",
//     data: "17 de dezembro, 16h",
//     local: "Auditório da Junta de Freguesia de Santiago de Bougado",
//     href: "https://fb.me/e/...", // opcional: link do evento
//   },
//
// Enquanto estiver vazio, o calendário mostra "sem eventos agendados" e a Home
// não mostra a secção.
export const proximos: Evento[] = [
  {
    titulo: "Jantar de Natal dos núcleos do distrito do Porto",
    data: "5 de dezembro, sábado, 20h",
    inicio: "2026-12-05T20:00:00+00:00",
    local: "Casa da Agra, Maia",
    texto: "O Núcleo da Trofa junta-se a mais dez núcleos da Iniciativa Liberal do distrito do Porto. Para reservar, fala connosco.",
    acao: { texto: "Reservar: fala connosco →", href: "/participa?t=contactos" },
    imagem: "/images/eventos/jantar-natal-2026.webp",
  },
  {
    titulo: "Porto Liberal · 6.ª edição",
    data: "23 de dezembro, quarta-feira, 18h30",
    inicio: "2026-12-23T18:30:00+00:00",
    local: "Parque Nossa Senhora das Dores, Trofa",
    texto: "Um brinde de Natal com pão de ló e vinho do Porto, como fazemos desde 2021. Este ano, todos os núcleos que se queiram fazer representar são bem-vindos.",
    imagem: "/images/eventos/porto-liberal-2026.webp",
  },
  {
    // Pedido do Ivo (05/12/2026): entra quando o Jantar de Natal sai, à meia-noite.
    titulo: "Fino Liberal",
    data: "Janeiro · data a anunciar",
    texto: "Um encontro informal para falar de política com descontração.",
    desde: "2026-12-06",
  },
];

// Os próximos que ainda não passaram: um evento com "inicio" sai sozinho à meia-noite (hora de Lisboa) do dia em que
// acontece; um evento com "desde" só aparece a partir desse dia. As páginas voltam a ser geradas de hora a hora.
const diaIso = (d: { ano: number; mes: number; dia: number }) => `${d.ano}-${String(d.mes).padStart(2, "0")}-${String(d.dia).padStart(2, "0")}`;
export function agendados(agora?: Date): Evento[] {
  const hoje = diaIso(hojeEmLisboa(agora));
  return proximos.filter((e) => (!e.inicio || diaIso(hojeEmLisboa(new Date(e.inicio))) >= hoje) && (!e.desde || e.desde <= hoje));
}

export const outros = [
  {
    titulo: "Fino Liberal",
    texto: "Encontros informais onde se discute política com descontração.",
    quando: "Fica atento ao próximo.",
    imagem: "/images/eventos/fino-liberal-93.jpeg",
  },
  {
    titulo: "Aniversário do núcleo",
    texto: "Desde 2022 a lutar por um bolo maior para todos.",
    quando: "Junho",
    imagem: "/images/eventos/aniversario-99.png",
  },
  {
    titulo: "Destrave Liberal",
    texto: "Uma caminhada com muita animação e um painel sobre temas da atualidade.",
    quando: "Setembro",
    imagem: "/images/geral/comunidade-destrave-trofa.jpeg",
  },
  {
    titulo: "Magusto Liberal",
    texto: "Castanhas assadas, atividades lúdicas e muito convívio.",
    quando: "Novembro",
    imagem: "/images/eventos/magusto-liberal-07.jpg",
  },
  {
    titulo: "Porto Liberal",
    texto: "Um brinde de Natal com pão de ló e vinho do Porto. Não falha desde 2021.",
    quando: "Dezembro",
    imagem: "/images/eventos/porto-liberal.webp",
  },
];

export const links = {
  litVideo: "https://www.facebook.com/share/r/1C2oidH3bG/",
  litEvento: "https://fb.me/e/6QuqojQt3",
  parlamentoEvento: "https://fb.me/e/3W2RbTI8C",
};
