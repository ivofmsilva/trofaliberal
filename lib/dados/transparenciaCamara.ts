// O que a Câmara publica (ou não) sobre integridade e transparência, verificado à mão no site da Câmara, nas notícias
// da Câmara, nas deliberações e no dados.gov.pt. Pedido do Ivo (2/12/2026): uma lista sim/não, sem gráficos.
// Ao voltar a verificar, mudar "verificadoEm" e o que tiver mudado. "nao-encontrado" = procurámos e não está à vista
// (diz-se onde se procurou), o que é diferente de "nao" (sabemos que não existe).
export type Estado = "sim" | "nao" | "nao-encontrado";
export type ItemTransparencia = { titulo: string; estado: Estado; texto: string; ligacao?: { nome: string; url: string } };

export const verificadoEm = "2026-12-02";

export const itensTransparencia: ItemTransparencia[] = [
  {
    titulo: "Plano de prevenção de riscos de corrupção",
    estado: "sim",
    texto: "Publicado no site da Câmara: a 7.ª revisão do plano (2026) e os relatórios de execução de 2024, de 2025 e o intercalar de 2026.",
    ligacao: { nome: "mun-trofa.pt, Plano de Prevenção e Riscos", url: "https://mun-trofa.pt/menu/511/plano-de-prevencao-e-riscos" },
  },
  {
    titulo: "Código de conduta e ética dos trabalhadores",
    estado: "nao-encontrado",
    texto:
      "Aprovado pela Câmara a 25 de janeiro de 2024 (publicado no Diário da República a 2 de abril de 2024, Aviso n.º 7132/2024) e de novo a 16 de julho de 2026. Não o encontrámos no site da Câmara: procurámos nos regulamentos, na página do plano de prevenção de riscos, na página de transparência e no canal de denúncias.",
    ligacao: {
      nome: "Deliberações da reunião de 16/07/2026 (ponto 5)",
      url: "https://mun-trofa.pt/upload_files/1/1/Munic%C3%ADpio/C%C3%A2mara%20Municipal/Reuni%C3%B5es%20de%20C%C3%A2mara/deliberacoes/2026/Delibera%C3%A7%C3%B5es%20Ata%2018_2026%2C%2030%20de%20Julho.pdf",
    },
  },
  {
    titulo: "Canal de denúncias",
    estado: "sim",
    texto: "Existe, com o relatório anual de 2025, aprovado pela Câmara a 12 de março de 2026.",
    ligacao: { nome: "mun-trofa.pt, Canal de Denúncias", url: "https://mun-trofa.pt/menu/1041/canal-de-denuncias" },
  },
  {
    titulo: "Sessões da Assembleia Municipal em direto",
    estado: "sim",
    texto: "As sessões são transmitidas em direto na página de Facebook do Município, segundo os anúncios das sessões no site da Câmara.",
    ligacao: { nome: "Anúncio da sessão de novembro de 2026", url: "https://mun-trofa.pt/26311/assembleia-municipal-da-trofa-reune-em-sessao-ordinaria" },
  },
  {
    titulo: "Reuniões da Câmara em direto",
    estado: "nao",
    texto: "As reuniões do executivo ainda não são transmitidas (nenhuma das notícias publicadas pela Câmara desde 2017 anuncia transmissões).",
  },
  {
    titulo: "Dados abertos",
    estado: "nao",
    texto: "A Câmara não tem nenhum conjunto de dados no portal nacional de dados abertos.",
    ligacao: { nome: "dados.gov.pt", url: "https://dados.gov.pt/" },
  },
];
