// Publicações do Instagram em destaque na Home. Mostra só a imagem, sem
// mais nada — ao clicar abre a publicação real.
//
// Para atualizar: manda o link da publicação (instagram.com/p/<id>/) e eu
// descarrego a imagem e ponho-a aqui.
export type Publicacao = {
  id: string;
  alt: string;
  w: number;
  h: number;
};

// As três mais recentes do @liberaltrofa (atualizado a 26/12/2026).
export const ultimasPublicacoes: Publicacao[] = [
  { id: "DhU9He5oGB3", alt: "Feliz Natal, a todos os trofenses! Membros da Iniciativa Liberal Trofa juntos no brinde de Natal, com a torre iluminada da Senhora das Dores atrás: um cálice de vinho do Porto, uma fatia de pão de ló e boa companhia.", w: 1080, h: 1440 },
  { id: "DhOSmEwoImH", alt: "Porto Liberal, 6.ª edição: um brinde de Natal com pão de ló e vinho do Porto, a 23 de dezembro, às 18h30, no Parque Nossa Senhora das Dores, na Trofa. «O Natal é tradição. O brinde é Liberal.»", w: 1080, h: 1350 },
  { id: "DhIL7TnILxm", alt: "Acordo de governação: «Os trofenses não são meros espectadores de um entendimento entre duas forças políticas.» Diamantino Costa, Iniciativa Liberal Trofa, no artigo «A palavra não basta», n'O Notícias da Trofa.", w: 1080, h: 1350 },
];
