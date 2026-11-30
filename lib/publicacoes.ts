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

// As três mais recentes do @liberaltrofa (atualizado a 30/11/2026). O segundo post do Jantar de Natal (DgGQh9bAQs0, partilhado
// com a Maia) não entra: é horizontal e o quadrado cortava-lhe o texto; fica o convite, do mesmo jantar.
export const ultimasPublicacoes: Publicacao[] = [
  { id: "DgSSaIcsMUq", alt: "Livres de amarras, ou Fazemos? Novo artigo de opinião de Ivo Silva sobre o movimento «A Trofa é de Todos».", w: 1080, h: 1350 },
  { id: "DgC3AeRIBwN", alt: "Vira o disco e paga mais à mesma: IVA 0% nos alimentos, um alívio temporário, e fim dos benefícios fiscais para o arrendamento, rendas mais caras. O resultado? Mais cara a habitação, mas mais barato o camarão.", w: 1080, h: 1080 },
  { id: "DfvVtWMMAsZ", alt: "Convite para o Jantar de Natal dos 11 núcleos liberais do distrito do Porto: sábado, 5 de dezembro, 20h, Casa da Agra, Maia", w: 900, h: 1125 },
];
