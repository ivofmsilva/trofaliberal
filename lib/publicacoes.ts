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

// As três mais recentes do @liberaltrofa (atualizado a 04/12/2026).
export const ultimasPublicacoes: Publicacao[] = [
  { id: "Dgiaxn2xOSh", alt: "Novo artigo de opinião: «Todos PS diferentes, todos PS calados», de Bruno Magalhães, da Iniciativa Liberal Trofa. «O que me surpreendeu naquela Assembleia Municipal não foi a aprovação do orçamento por unanimidade. Foi o silêncio que a antecedeu.» Lê o artigo completo em trofaliberal.pt.", w: 1080, h: 1350 },
  { id: "DgX8z7dAqP7", alt: "Última chamada para o Jantar de Natal dos núcleos liberais do distrito do Porto, em forma de cartão de embarque: sábado, 5 de dezembro, 20h, Casa da Agra, Maia, com a presença da presidente Mariana Leitão. Inscrições até quarta, 2 de dezembro.", w: 1080, h: 1350 },
  { id: "DgSSaIcsMUq", alt: "Livres de amarras, ou Fazemos? Novo artigo de opinião de Ivo Silva sobre o movimento «A Trofa é de Todos».", w: 1080, h: 1350 },
];
