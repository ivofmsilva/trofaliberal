import { hojeEmLisboa } from "@/lib/datasAnuais";

export type Categoria = "noticias" | "artigos" | "comunicados";

export type Bloco = { titulo?: string; paragrafos: string[] };

// Temas dos artigos de opinião (botões na lista /imprensa/artigos). Seguem os capítulos do programa
// eleitoral; os temas sem artigos não aparecem. A ordem aqui é a ordem dos botões.
export const TEMAS = {
  camara: "Câmara e Poder Local",
  impostos: "Impostos",
  contas: "Contas Públicas",
  economia: "Economia e Emprego",
  educacao: "Educação",
  saude: "Saúde e Desporto",
  mobilidade: "Mobilidade",
  habitacao: "Habitação",
  ambiente: "Ambiente e Planeamento",
  social: "Ação e Coesão Social",
  sociedade: "Sociedade e Cultura",
  democracia: "Democracia e Política",
} as const;
export type Tema = keyof typeof TEMAS;

export type Item = {
  titulo: string;
  fonte?: string;
  // ISO (AAAA-MM-DD). Sem data, o item vai para o fim da lista.
  data?: string;
  // Link externo, ou caminho interno (ex.: /imprensa/comunicados/slug) quando há página própria.
  href: string;
  // Página própria com o texto completo:
  slug?: string;
  corpo?: Bloco[];
  documento?: string; // link para o PDF do documento original
  // Notícias da campanha autárquica 2025: aparecem também na página "Outros" das Autárquicas.
  tema?: "autarquicas";
  // Artigos de opinião: um ou dois temas (TEMAS).
  temas?: Tema[];
  // Artigos com página própria: quem assina e as imagens para partilhar (aparecem no fim do artigo).
  autor?: string;
  // Artigos que saíram num jornal: link para o artigo no site do jornal (aparece no fim da página).
  // Enquanto o jornal não o puser online, pode ser só o endereço do site do jornal (o texto do link muda).
  original?: string;
  imagens?: { src: string; w: number; h: number; alt: string }[];
};

export const categorias: Record<
  Categoria,
  { titulo: string; descricao: string; verTodos: string; vazio: string; nota?: string }
> = {
  noticias: {
    titulo: "Notícias",
    descricao: "Cobertura mediática da atividade do núcleo na imprensa local e nacional.",
    verTodos: "Ver todas",
    vazio: "Conteúdo em breve.",
  },
  artigos: {
    titulo: "Artigos de opinião",
    descricao: "Artigos de opinião de membros do núcleo sobre os temas que importam à Trofa.",
    // Aparece no fim da lista dos artigos.
    nota: "Os artigos de opinião exprimem a opinião de quem os assina, ficando apenas a eles vinculados.",
    verTodos: "Ver todos",
    vazio: "Conteúdo em breve.",
  },
  comunicados: {
    titulo: "Comunicados",
    descricao: "Posições e comunicados oficiais da Iniciativa Liberal Trofa.",
    verTodos: "Ver todos",
    vazio: "Conteúdo em breve.",
  },
};

// Acrescentar novos itens aqui. A ordem não importa: são ordenados por data.
export const itens: Record<Categoria, Item[]> = {
  noticias: [
    {
      titulo: "IL Trofa cria portal de dados públicos e pede maior transparência à Câmara Municipal",
      fonte: "Trofa TV · SAPO",
      data: "2026-11-23",
      href: "https://sapo.pt/artigo/il-trofa-cria-portal-de-dados-publicos-e-pede-maior-transparencia-a-camara-municipal-6b046ef82feb67ff6b8d3d66",
    },
    {
      titulo: "Diamantino Costa eleito para Conselho de Fiscalização da IL",
      fonte: "Jornal do Ave",
      data: "2025-02-03",
      href: "https://jornaldoave.sapo.pt/diamantino-costa-eleito-para-conselho-de-fiscalizacao-da-il/",
    },
    {
      titulo: "Entrevista a Diamantino Costa, candidato da Iniciativa Liberal à Câmara Municipal da Trofa",
      fonte: "Trofa TV",
      data: "2025-09-12",
      href: "https://trofatv.sapo.pt/entrevista-a-diamantino-costa-candidato-da-iniciativa-liberal-a-camara-municipal-da-trofa/",
      tema: "autarquicas",
    },
    {
      titulo: "IL da Trofa apresenta candidatos às autárquicas no sábado",
      fonte: "O Notícias da Trofa",
      data: "2025-07-30",
      href: "https://www.onoticiasdatrofa.pt/il-da-trofa-apresenta-candidatos-as-autarquicas-no-sabado/",
      tema: "autarquicas",
    },
    {
      titulo: "Mais uma força política. Iniciativa Liberal fundou núcleo",
      fonte: "O Notícias da Trofa",
      data: "2022-07-12",
      href: "https://www.onoticiasdatrofa.pt/mais-uma-forca-politica-iniciativa-liberal-fundou-nucleo/",
    },
    {
      titulo: "Presidente da Iniciativa Liberal na Trofa para a apresentação do programa eleitoral do partido para as autárquicas",
      fonte: "Trofa TV",
      data: "2025-09-11",
      href: "https://trofatv.sapo.pt/presidente-da-iniciativa-liberal-na-trofa-para-a-apresentacao-do-programa-eleitoral-do-partido-para-as-autarquicas/",
      tema: "autarquicas",
    },
    {
      titulo: "Iniciativa Liberal arranca Jornadas da Educação com visita ao CENFIM da Trofa",
      fonte: "Jornal do Ave",
      data: "2026-03-25",
      href: "https://jornaldoave.sapo.pt/iniciativa-liberal-arranca-jornadas-da-educacao-com-visita-ao-cenfim-da-trofa/",
    },
    {
      titulo: "Com novo líder, Iniciativa Liberal recolhe ideias para programa eleitoral autárquico",
      fonte: "O Notícias da Trofa",
      data: "2024-09-26",
      href: "https://www.onoticiasdatrofa.pt/com-novo-lider-iniciativa-liberal-recolhe-ideias-para-programa-eleitoral-autarquico/",
      tema: "autarquicas",
    },
    {
      titulo: "Oficializado núcleo da Iniciativa Liberal",
      fonte: "O Notícias da Trofa",
      data: "2022-04-20",
      href: "https://www.onoticiasdatrofa.pt/oficializado-nucleo-da-iniciativa-liberal/",
    },
    {
      titulo: "IL Trofa lança campanha para formar listas autárquicas",
      fonte: "O Notícias da Trofa",
      data: "2025-05-26",
      href: "https://www.onoticiasdatrofa.pt/il-trofa-lanca-campanha-para-formar-listas-autarquicas/",
      tema: "autarquicas",
    },
    {
      titulo: "Iniciativa Liberal entrega listas autárquicas para o concelho da Trofa",
      fonte: "O Notícias da Trofa",
      data: "2025-08-14",
      href: "https://www.onoticiasdatrofa.pt/iniciativa-liberal-entrega-listas-autarquicas-para-o-concelho-da-trofa/",
      tema: "autarquicas",
    },
    {
      titulo: "Iniciativa Liberal apresenta candidatos a 3 freguesias",
      fonte: "O Notícias da Trofa",
      data: "2025-06-26",
      href: "https://www.onoticiasdatrofa.pt/iniciativa-liberal-apresenta-candidatos-a-3-freguesias/",
      tema: "autarquicas",
    },
    {
      titulo: "Diamantino Costa é o candidato da Iniciativa Liberal à Câmara da Trofa",
      fonte: "O Notícias da Trofa",
      data: "2025-06-03",
      href: "https://www.onoticiasdatrofa.pt/diamantino-costa-e-o-candidato-da-iniciativa-liberal-a-camara-da-trofa/",
      tema: "autarquicas",
    },
    {
      titulo: "Iniciativa Liberal apresenta candidatos às autárquicas na Trofa",
      fonte: "Trofa TV",
      data: "2025-08-03",
      href: "https://www.facebook.com/trofatv/posts/iniciativa-liberal-apresenta-candidatos-%C3%A0s-aut%C3%A1rquicas-na-trofadecorreu-ontem-s%C3%A1/1328862002580673/",
      tema: "autarquicas",
    },
    {
      titulo: "Bruno Magalhães eleito coordenador da Iniciativa Liberal da Trofa",
      fonte: "O Notícias da Trofa",
      data: "2026-10-06",
      href: "https://www.onoticiasdatrofa.pt/bruno-magalhaes-eleito-coordenador-da-iniciativa-liberal-da-trofa/",
    },
    {
      titulo: "Carlos Guimarães Pinto arranca Jornadas Liberais da Educação na Trofa",
      fonte: "Rádio Festival",
      data: "2026-03-24",
      href: "https://radiofestival.com.pt/noticia/2464448/carlos-guimaraes-pinto-arranca-jornadas-liberais-da-educacao-na-trofa",
    },
    {
      titulo: "Iniciativa Liberal da Trofa repensa o futuro da educação local",
      fonte: "Rádio Festival",
      data: "2026-03-18",
      href: "https://radiofestival.com.pt/noticia/2443845/iniciativa-liberal-da-trofa-repensa-o-futuro-da-educacao-local",
    },
    {
      titulo: "Jornadas Liberais na Trofa debatem sistema educativo",
      fonte: "Trofa TV",
      data: "2026-03-18",
      href: "https://trofatv.sapo.pt/jornadas-liberais-na-trofa-debatem-sistema-educativo/",
    },
    {
      titulo: "Trofenses na lista da Iniciativa Liberal ao Parlamento",
      fonte: "O Notícias da Trofa",
      data: "2024-01-24",
      href: "https://www.onoticiasdatrofa.pt/trofenses-na-lista-da-iniciativa-liberal-ao-parlamento/",
    },
    {
      titulo: "Deputados da IL em Bougado",
      fonte: "O Notícias da Trofa",
      data: "2022-12-15",
      href: "https://www.onoticiasdatrofa.pt/deputados-da-il-em-bougado/",
    },
  ],
  // Artigos de opinião de Diamantino Costa n'O Notícias da Trofa (coluna "Folha Liberal" e seguintes),
  // e artigos com página própria neste site (com slug e corpo).
  artigos: [
    {
      titulo: "A palavra não basta",
      temas: ["camara", "democracia"],
      fonte: "Diamantino Costa · O Notícias da Trofa",
      autor: "Diamantino Costa",
      data: "2026-12-19",
      original: "https://www.onoticiasdatrofa.pt/a-palavra-nao-basta/",
      slug: "a-palavra-nao-basta",
      href: "/imprensa/artigos/a-palavra-nao-basta",
      corpo: [
        {
          paragrafos: [
            "Numa recente entrevista ao Notícias da Trofa, a propósito do primeiro aniversário do acordo de governação municipal, o vereador Amadeu Dias, quando questionado sobre a divulgação do documento que formaliza esse entendimento, afirmou que «a palavra para nós ainda basta».",
            "Não tenho razões para duvidar da confiança pessoal que existe entre os protagonistas deste acordo. Mas a questão nunca foi essa.",
            "O acordo em causa não é um assunto interno dos partidos que o celebraram. É um assunto municipal. Determina a governação do nosso concelho durante quatro anos, condiciona decisões políticas e influencia a utilização de recursos públicos.",
            "Pretender conhecer o seu conteúdo não é uma manifestação de voyeurismo partidário. É um exercício elementar de escrutínio democrático.",
            "Não me interessam particularmente as conversas privadas dos dirigentes partidários, as suas divergências internas ou as suas estratégias eleitorais. Interessa-me, enquanto trofense, saber quais as propostas eleitorais que foram assumidas pela presidência da Câmara, quais as cedências efetuadas e quais os compromissos concretos que justificaram este entendimento.",
            "É assim tão despropositado querer saber?",
            "Há, entretanto, um pormenor que parece ter caído no esquecimento. O Partido Socialista não concorreu sozinho às últimas eleições autárquicas na Trofa. Fê-lo integrado numa coligação com o PAN e o LIVRE, denominada «Trofa em Primeiro».",
            "Na entrevista, Amadeu Dias descreve com algum detalhe o processo de aprovação do acordo pelas estruturas do Partido Socialista, desde a concelhia até ao secretário-geral. Curiosamente, não faz qualquer referência aos seus parceiros de coligação.",
            "Foram ouvidos? Concordaram com o entendimento? Que propostas destes partidos ficaram contempladas no acordo?",
            "É que os votos obtidos pela coligação não eram propriedade exclusiva do Partido Socialista.",
            "O vereador afirma também que o propósito do acordo era garantir a estabilidade política e melhorar as condições de vida dos trofenses. Nada a objetar. Mas, sendo esse o propósito, por que razão foi necessário que os dois vereadores socialistas assumissem funções executivas?",
            "Não seria possível garantir a estabilidade política através de um compromisso programático, viabilizando os orçamentos municipais e aprovando as propostas consideradas benéficas para o concelho?",
            "Admito que o exercício de funções executivas possa ter sido considerado indispensável à concretização de determinadas medidas. Nesse caso, gostaria muito de conhecer essas medidas.",
            "Sabemos, porque o próprio vereador o confirmou, que existe um documento escrito e que nele está contemplada a organização dos pelouros. Conhecemos, portanto, a distribuição de funções executivas. Quanto aos compromissos programáticos que a justificaram, continuamos sem os conhecer.",
            "O que nos permite, então, afastar a hipótese de o acordo se resumir, no essencial, à atribuição de funções executivas aos dois vereadores socialistas em troca da garantia de apoio à governação?",
            "Não afirmo que tenha sido esse o acordo. Gostaria, precisamente, de ter elementos que me permitissem afastar essa hipótese.",
            "Bastaria publicar o documento.",
            "A transparência tem também esta virtude, tantas vezes esquecida por quem exerce o poder: protege os próprios governantes de suspeitas injustificadas.",
            "Mais adiante, na mesma entrevista, Amadeu Dias afirma que, em 2029, os trofenses poderão avaliar aquilo que o Partido Socialista acrescentou à governação municipal.",
            "Certamente. Mas seria bastante mais fácil fazê-lo se soubéssemos aquilo a que se comprometeu em 2025.",
            "De resto, a estabilidade política, tantas vezes invocada ao longo da entrevista, não é necessariamente sinónimo de boa governação. É desejável na medida em que permite governar melhor. Não constitui, por si só, um mérito suficiente, nem deve servir de argumento para diminuir a exigência do escrutínio.",
            "Não tenho qualquer objeção de princípio a que adversários eleitorais encontrem uma solução conjunta de governação. A capacidade de estabelecer entendimentos e ultrapassar divergências pode até ser uma virtude política. E, quanto mais meritório for o acordo celebrado, mais difícil se torna compreender a resistência à sua divulgação.",
            "O que não aceito é que se confunda a legítima autonomia dos partidos com uma espécie de direito à reserva sobre assuntos que dizem respeito à governação do município.",
            "Os trofenses não são meros espectadores de um entendimento entre duas forças políticas. São, afinal, aqueles em nome de quem o acordo foi celebrado e em cujo benefício, dizem-nos, ele existe.",
            "Talvez convenha não esquecer isso.",
            "A palavra dada pode bastar entre quem governa. A quem é governado, devem-se explicações.",
          ],
        },
      ],
      imagens: [
        { src: "/images/artigos/a-palavra-nao-basta-titulo.webp", w: 1080, h: 1350, alt: "Imagem do artigo: «A palavra não basta», de Diamantino Costa, Iniciativa Liberal Trofa." },
        { src: "/images/artigos/a-palavra-nao-basta-frase.webp", w: 1080, h: 1350, alt: "Frase do artigo: «A palavra dada pode bastar entre quem governa. A quem é governado, devem-se explicações.»" },
        { src: "/images/artigos/a-palavra-nao-basta-frase-2.webp", w: 1080, h: 1350, alt: "Frase do artigo: «Os trofenses não são meros espectadores de um entendimento entre duas forças políticas.»" },
      ],
    },
    {
      titulo: "Unir para construir: o mito das maiorias, a racionalidade política e o futuro de Bougado",
      temas: ["camara"],
      fonte: "José Pedro Reis",
      autor: "José Pedro Reis",
      data: "2026-12-11",
      slug: "unir-para-construir",
      href: "/imprensa/artigos/unir-para-construir",
      corpo: [
        {
          paragrafos: [
            "O debate em torno da eventual desagregação da União das Freguesias de Bougado (São Martinho e Santiago) tem sido ciclicamente alimentado por discursos inflamados, saudosismos e promessas de circunstância e muito pouca seriedade, além do bairrismo e de uma alegada rutura com a história. Contudo, quando afastamos o ruído político e olhamos para os factos, para os números e para a obra feita no terreno, torna-se evidente que dividir a maior freguesia do concelho seria um grave retrocesso estratégico. Enfraqueceríamos a posição de Bougado na Trofa em troca de uma ilusão administrativa que a própria realidade já demonstrou assentar em pés de barro que apenas serviria para alimentar um mapa administrativo surgido no século XIX que está longe de acompanhar a realidade de um país que está em constante mudança.",
            "Não podemos aceitar mais a divisão do país com base numa carta geográfica criada numa época em que um simples telefone era uma miragem… os tempos mudaram, as mentalidades continuam estagnadas, ou então estão encapotadas em agendas pessoais.",
            "Neste processo, é de elementar justiça destacar a coerência política de quem não cedeu à facilidade do aplauso imediato. A Iniciativa Liberal (IL) Trofa foi a única força política que, desde o primeiro momento, se manifestou frontalmente contra este conjunto de intenções de desagregar. Mesmo correndo o risco de parecer antipopulista num tema emocionalmente sensível, a IL Trofa pautou sempre a sua posição pela racionalidade e pelo rigor, compreendendo aquilo que muitos preferem ignorar: na gestão do interesse público, as paixões locais e os discursos apaixonados têm, muitas vezes, pouco ou mesmo nada de racional.",
            "Eu prefiro ter uma ou duas catedrais (se me permitem a expressão) a ter apenas meia dúzia de capelinhas que funcionam como feudos pessoais ou então familiares, alimentando o ego dos partidos que mais apoios e pessoas mobilizam.",
            "Aliás, a suposta vontade popular esmagadora que os defensores da divisão invocavam não resiste a uma análise séria dos números nem do comportamento político pós-eleitoral. Durante muito tempo, tentou fazer-se crer que existia uma maioria incontestável a exigir a separação, sustentada num abaixo-assinado que reuniu cerca de mil assinaturas. Ora, num universo de aproximadamente seis mil habitantes em Santiago de Bougado, mil assinaturas estão muitíssimo longe de representar a \"grande maioria\" que tanto apregoavam, estamos perante uma situação que não passa de fumaça estatística usada para legitimar uma agenda minoritária que o tempo aparentemente tem vindo a dar razão.",
            "Contudo, mais revelador ainda é o contraste entre o ruído da campanha e o silêncio que se seguiu às eleições autárquicas. O Movimento por Santiago de Bougado, tão presente e reivindicativo na disputa eleitoral, depressa desapareceu de cena assim que os votos foram contados, deixando de se ouvir a sua voz no espaço público. Da mesma forma, apesar de o presidente da Junta de Freguesia de Bougado ter anunciado solenemente que iria mobilizar todas as influências em torno do debate sobre a desagregação e de outras forças políticas, como o movimento A Trofa é de Todos (TdT), terem acenado com a realização de um referendo na campanha eleitoral, o balanço prático até agora é rigorosamente zero. Passado o momento das urnas, nada saiu do papel, provando que a urgência da separação existiu sobretudo como bandeira eleitoral e não como uma prioridade real da população.",
            "Mas o argumento mais forte contra a divisão não está apenas nas contradições dos seus defensores, está na evidência do que conseguimos construir juntos. A história recente demonstra que as grandes obras estruturantes em Bougado só se tornaram realidade depois da agregação acontecer. Um exemplo paradigmático é a Capela Mortuária de Santiago de Bougado: uma infraestrutura reivindicada há décadas por aquela população, que a antiga junta nunca conseguiu concretizar por manifesta falta de verbas e de escala financeira. Foi precisamente a união de freguesias que permitiu reunir a capacidade orçamental e técnica necessária para tirar do papel anseios antigos que, isoladamente, continuariam adiados.",
            "Antes da agregação, vivia-se muitas vezes sob uma falsa independência. É certo que existiam duas juntas formalmente independentes, mas na prática estavam completamente dependentes da boa vontade de quem ocupava a Câmara Municipal para pagar as obras mais relevantes e para garantir apoios que não serviam propriamente para promover a vivência e o desenvolvimento da freguesia, mas apenas para assegurar a sua mera sobrevivência financeira.",
            "É por isso que manter Bougado unido é uma escolha de inteligência estratégica, sustentada em pilares muito concretos:",
            "**Esta estratégia poderá ser justificada com maior dimensão e peso político:** Ao sermos maiores em área e em população, garantimos uma representatividade determinante no quadro concelhio. Uma freguesia unida tem outra voz, outra estatura institucional e outra capacidade negocial para defender os interesses de todos os bougadenses junto do poder municipal e da administração central, evitando a fragmentação de reivindicações que, separadas, perderiam força e relevância. Não ignoro que S. Martinho de Bougado tem a maioria da população, todavia, com mais pessoas mais peso terá na agenda política concelhia e consolida o seu domínio no território concelhio.",
            "**Estamos perante maior poder económico e capacidade de investimento:** A manutenção de uma estrutura administrativa unificada permite otimizar custos fixos, evitar a duplicação desnecessária de cargos políticos e concentrar um orçamento muito mais robusto no que realmente faz falta. Com mais receitas próprias e menos despesa corrente dispersa em burocracia, a Junta ganha músculo financeiro para executar obras estruturantes, requalificar o espaço público e apoiar de forma consistente o tecido associativo.",
            "**Verdadeira autonomia e menor dependência da Câmara:** A verdadeira independência mede-se pela capacidade de decidir e executar sem ter de estender a mão a cada passo. Uma junta de freguesia forte, com escala e meios próprios, não fica refém de transferências pontuais ou do alinhamento político com o executivo camarário para resolver os problemas das pessoas. Dividir Bougado em duas freguesias menores significaria regressar ao passado: criar estruturas frágeis, condenadas a gerir escassos recursos e inevitavelmente subalternizadas perante o município.",
            "Por fim, convém desfazer um equívoco recorrente: o sentido de pertença, o orgulho bairrista e as tradições de São Martinho e de Santiago não precisam de uma linha no mapa administrativo para sobreviverem ou prosperarem. A identidade de cada antiga freguesia vive nas suas gentes, nas suas coletividades, nas suas paróquias, nas suas festas e na sua memória coletiva, tudo elementos que continuam intactos e que merecem ser valorizados, enquanto a proximidade administrativa aos cidadãos permanece plenamente assegurada pelo funcionamento dos dois polos de atendimento.",
            "Num tempo em que a escala é decisiva para afirmar territórios, atrair investimento e responder com eficácia aos desafios sociais e urbanos, a força de Bougado reside na sua coesão. Em vez de cedermos a nostalgias estéreis ou a promessas de campanha que morrem no dia seguinte às eleições, devemos escolher o caminho da racionalidade: consolidar uma freguesia grande, financeiramente robusta, verdadeiramente autónoma e capaz de construir, por si própria, o futuro que os bougadenses merecem.",
          ],
        },
      ],
      imagens: [
        { src: "/images/artigos/unir-para-construir-titulo.webp", w: 1080, h: 1350, alt: "Imagem do artigo: «Unir para construir», de José Pedro Reis, Iniciativa Liberal Trofa." },
        { src: "/images/artigos/unir-para-construir-frase.webp", w: 1080, h: 1350, alt: "Frase do artigo: «Eu prefiro ter uma ou duas catedrais (se me permitem a expressão) a ter apenas meia dúzia de capelinhas…»" },
        { src: "/images/artigos/unir-para-construir-frase-2.webp", w: 1080, h: 1350, alt: "Frase do artigo: «A força de Bougado reside na sua coesão.»" },
      ],
    },
    {
      titulo: "Todos PS diferentes, todos PS calados",
      temas: ["democracia", "camara"],
      fonte: "Bruno Magalhães",
      autor: "Bruno Magalhães",
      data: "2026-12-04",
      slug: "todos-ps-diferentes-todos-ps-calados",
      href: "/imprensa/artigos/todos-ps-diferentes-todos-ps-calados",
      corpo: [
        {
          paragrafos: [
            "Na passada sexta-feira, dia 27 de novembro, assisti à Assembleia Municipal da Trofa, onde foi aprovado, por unanimidade, o orçamento municipal para 2027.",
            "Antes de mais, quero reconhecer o bom trabalho que o atual executivo municipal tem vindo a desenvolver. Mas reconhecer o mérito de quem governa não significa abdicar do espírito crítico.",
            "O que me surpreendeu naquela Assembleia Municipal não foi a aprovação do orçamento por unanimidade. Foi o silêncio que a antecedeu. Nenhuma questão, nenhuma observação, nenhuma proposta alternativa por parte das forças políticas representadas na Assembleia Municipal.",
            "Mas vamos por partes.",
          ],
        },
        {
          titulo: "PS-A — O original",
          paragrafos: [
            "O Partido Socialista integra o acordo de governação com o PSD e, como tal, é compreensível que não assuma uma postura de oposição.",
            "Reconheço, inclusivamente, que a criação de um pelouro dedicado à dinamização do comércio local foi uma boa ideia. Reunir os comerciantes de todas as freguesias para discutir o comércio local foi uma iniciativa meritória, mas a verdade é que ao fim de um ano ainda não temos resultados palpáveis.",
            "Analisando o programa eleitoral socialista, é facilmente percetível que várias das suas propostas estão contempladas no orçamento municipal. Contudo, muitas outras parecem, para já, não ter tradução nas opções do executivo.",
            "Recordo-me da promessa de criação de uma rede de creches municipais, do cheque-bebé de 500 euros, do reforço de 20 polícias municipais, dos licenciamentos em 90 dias, do cheque-dentista municipal e da criação de um SASU/urgência até às 23 horas.",
            "Quais destas propostas foram integradas no acordo de governação? Quais ficaram de fora? De quais abdicou o Partido Socialista e quais pretende ainda concretizar?",
            "Recordo-me também da transparência que Amadeu Dias defendia enquanto candidato à presidência da Câmara Municipal.",
            "Na sua recente entrevista à TrofaTV, quando questionado sobre a divulgação do acordo de governação, desvalorizou a importância do documento escrito, defendendo que a palavra dada é suficiente e que a transparência se demonstra através dos resultados da governação.",
            "Referiu ainda que o PS não interfere na vida interna dos outros partidos e que, como tal, também não serão esses partidos a interferir na vida interna do PS.",
            "Permito-me discordar.",
            "Um acordo de governação municipal não é exclusivamente um assunto da vida interna dos partidos que o celebraram. É um entendimento político que condiciona as opções de governação de todo um concelho.",
            "Não questiono a palavra dada entre Amadeu Dias e o presidente da Câmara Municipal. Questiono por que razão os trofenses não podem conhecer os compromissos assumidos entre ambos. Serão assim tão complexos que os trofenses possam não perceber, ou assim tão simples que exista vergonha de que sejam públicos?",
            "A transparência dos resultados não substitui a transparência dos compromissos.",
          ],
        },
        {
          titulo: "PS-B — A Trofa é de Todos",
          paragrafos: [
            "Poderia chamar-lhe PSD-B, atendendo à sua origem, mas estragava a estética do título.",
            "O movimento apresentou-se aos trofenses como uma alternativa independente, com uma visão própria para o futuro do concelho.",
            "Recordo-me das primeiras assembleias municipais e da sua postura contestatária, chegando um dos seus deputados municipais a acusar o executivo de abrir vagas para os seus «boys» e de uma outra intervenção bastante crítica de um dos seus deputados municipais relativamente à Carta Educativa Municipal, que considerou insuficiente e com medidas desatualizadas.",
            "Essa postura interventiva contrasta com o silêncio a que assisti durante a discussão do orçamento municipal.",
            "Analisando o programa eleitoral do TDT, também consigo identificar várias propostas contempladas no orçamento municipal.",
            "Contudo, recordo-me de alguns compromissos bastante concretos: a redução do IMI para 0,30% até 2029, a aquisição de 150 habitações para arrendamento acessível, a criação de 200 novas vagas em creches, a duplicação do número de famílias beneficiárias de apoio ao arrendamento, a implementação da recolha de resíduos porta a porta no Coronado, a construção do Complexo Desportivo Bougadense, a criação de um Polo Universitário e o início das obras do Metro até à Trofa.",
            "Em que medida responde o orçamento municipal a estes compromissos? Considera o TDT que estão reunidas as condições para a sua concretização?",
            "Naturalmente, não se pode exigir ao TDT que execute um programa eleitoral sem integrar o executivo. Mas é legítimo esperar que os seus deputados municipais continuem a defender as propostas que apresentaram aos trofenses. Não precisavam de votar contra o orçamento para fazer valer as suas ideias. Gostaria, simplesmente, de ter ouvido a sua posição.",
          ],
        },
        {
          titulo: "PS-C — O Chega",
          paragrafos: [
            "O Chega apresentou-se como uma alternativa aos partidos tradicionais, prometendo uma oposição independente e uma fiscalização rigorosa do executivo.",
            "Começou o mandato com uma postura interventiva, tendo inclusivamente questionado as contrapartidas do acordo de governação entre o PS e o PSD, os motivos de empresas municipais darem prejuízos e o recrutamento de mais operacionais nas ruas da Trofa.",
            "Analisando o programa eleitoral do Chega e comparando-o com o orçamento municipal, até consigo compreender o seu voto favorável. Várias das suas propostas estão efetivamente contempladas nas opções do executivo.",
            "Mas estarão todas?",
            "E a solução definitiva para o Metro da Trofa? A comparticipação municipal em medicamentos? As creches com horários alargados? Os apoios específicos às famílias monoparentais? A agilização dos licenciamentos? A atribuição de apoios ao associativismo com base no mérito?",
            "Estão estas medidas asseguradas? Foram negociadas com o executivo? Existem compromissos para a sua concretização ao longo do mandato?",
            "Gostaria de ter ouvido as respostas durante a discussão do orçamento municipal.",
            "Mais uma vez, não questiono o sentido de voto. Questiono a ausência de discussão e de esclarecimentos sobre os compromissos assumidos perante os eleitores.",
            "Afinal, também os eleitores do Chega e os restantes trofenses têm o direito de conhecer as razões que fundamentaram o sentido de voto dos seus representantes.",
          ],
        },
        {
          titulo: "PSD — A máquina de consensos",
          paragrafos: [
            "Tiro o chapéu ao presidente da Câmara Municipal, e digo-o sem qualquer sarcasmo.",
            "Conheço-o há longos anos, sempre o respeitei enquanto pessoa e considero que, enquanto presidente da Câmara, está a desenvolver um bom trabalho, apesar de vários pontos onde melhorar. Uma baixa de impostos fraca tendo em conta os aumentos de receitas recebidas e a leviandade com que aceitou a decisão da Metro do Porto com a solução metrobus são alguns dos exemplos.",
            "Mas conseguir reunir o consenso de forças políticas com origens, ideologias e programas eleitorais tão distintos é, seguramente, um feito digno de reconhecimento.",
            "Há pouco mais de um ano, o PS, o TDT e o Chega apresentaram aos trofenses projetos políticos distintos daquele que era defendido pelo PSD.",
            "Hoje, perante o documento que define as prioridades políticas e financeiras do município para o próximo ano, nenhuma destas forças políticas apresentou publicamente uma proposta de melhoria durante a discussão do orçamento.",
            "Ou estamos perante um orçamento verdadeiramente perfeito, ou alguma coisa está a falhar na nossa democracia local.",
            "Por muito bom que seja o trabalho de um executivo, haverá sempre oportunidades de melhoria.",
            "Na minha intervenção, durante o período destinado ao público, apresentei uma análise comparativa das taxas de IMI de todos os municípios num raio de 50 km, questionei o ritmo de redução deste imposto, o crescimento das receitas de IMT e o aumento das despesas com festividades.",
            "Não pretendo acabar com as festas. Pretendo discutir prioridades.",
            "E era precisamente essa discussão que gostaria de ter ouvido por parte dos deputados municipais antes da aprovação do orçamento.",
            "Uma oposição responsável não tem de votar sistematicamente contra, como em mandatos anteriores. Tem, contudo, a responsabilidade de fiscalizar, questionar, apresentar alternativas e fundamentar as suas decisões.",
            "Nas últimas eleições autárquicas foram apresentadas aos trofenses diferentes candidaturas, diferentes programas eleitorais e diferentes visões para o futuro do concelho.",
            "Gostaria de ver essa pluralidade refletida na discussão do documento político e financeiro mais importante do município.",
            "A unanimidade não me preocupa. A ausência de debate, essa sim.",
          ],
        },
      ],
      imagens: [
        { src: "/images/artigos/todos-ps-calados-titulo.webp", w: 1080, h: 1350, alt: "Imagem do artigo: «Todos PS diferentes, todos PS calados», de Bruno Magalhães, Iniciativa Liberal Trofa." },
        { src: "/images/artigos/todos-ps-calados-frase.webp", w: 1080, h: 1350, alt: "Frase do artigo: «A unanimidade não me preocupa. A ausência de debate, essa sim.»" },
      ],
    },
    {
      titulo: "Livres de amarras, ou Fazemos?",
      temas: ["democracia"],
      fonte: "Ivo Silva",
      autor: "Ivo Silva",
      data: "2026-11-27",
      slug: "livres-de-amarras-ou-fazemos",
      href: "/imprensa/artigos/livres-de-amarras-ou-fazemos",
      corpo: [
        {
          paragrafos: [
            "Nas autárquicas de 2025, o movimento “A Trofa é de Todos” (TDT) apresentou-se como a candidatura livre de amarras partidárias. Era um bom slogan, mas deixava de fora o essencial: a forma como o movimento surgiu.",
            "O TDT nasceu de uma rutura com o PSD. Não foi, que se saiba, uma rutura por ideias ou por políticas. Aconteceu quando o PSD escolheu outro candidato e não aceitou os nomes que o grupo do então presidente, António Azevedo, queria levar nas listas. A independência não foi o ponto de partida, foi o que sobrou quando a porta do partido se fechou.",
            "Muitos acreditaram no projeto como independente. E é justo dizê-lo: o TDT conseguiu juntar listas com gente de muito valor.",
            "No entanto, um projeto que nasce da divisão e para disputar uma eleição tem dificuldade em sobreviver ao dia seguinte. E o facto é que a energia da campanha durou pouco. Eleito vereador, sem pelouro e na oposição, o antigo presidente da Câmara terá passado cerca de metade do ano de 2026 com o mandato suspenso. É um direito que a lei lhe dá, mas quem pediu o voto como cabeça de lista, para quatro anos, e passa o lugar a outra pessoa ao fim de poucos meses poderá provocar uma quebra na confiança depositada.",
            "Na Assembleia Municipal, o TDT tem cinco eleitos e é, com o Chega, a única oposição. No entanto, desde a tomada de posse, o número de propostas de melhoria, recomendações ou moções apresentadas é praticamente zero. Para quem se apresentou como a alternativa aos partidos, é pouco.",
            "Sem pelouros e numa tentativa de apanhar a onda da política nacional, o projeto local TDT encontrou na candidatura presidencial de Gouveia e Melo um abrigo momentâneo. O apoio não foi formalizado, mas foi evidente a vários níveis da campanha.",
            "As presidenciais passaram, e esse abrigo pode agora ganhar morada. Este sábado, 28 de novembro, Isaltino Morais, um dos maiores apoiantes de Gouveia e Melo, apresenta um novo partido: o Fazemos. É natural que procure apoio entre quem esteve ao lado do almirante. Daí a pergunta, que é simples e não é uma acusação: o TDT vai continuar “livre de amarras”, ou vai voltar à política partidária, agora com o Fazemos?",
            "Não há mal nenhum em ter partido. Mas quem fez da independência a sua principal bandeira deve uma explicação aos trofenses se a trocar por uma sigla um ano depois.",
          ],
        },
      ],
      imagens: [
        { src: "/images/artigos/livres-de-amarras-titulo.webp", w: 1080, h: 1350, alt: "Imagem do artigo: «Livres de amarras, ou Fazemos?», de Ivo Silva, Iniciativa Liberal Trofa." },
        { src: "/images/artigos/livres-de-amarras-frase.webp", w: 1080, h: 1350, alt: "Frase do artigo: «Não há mal nenhum em ter partido. Mas quem fez da independência a sua principal bandeira deve uma explicação aos trofenses se a trocar por uma sigla um ano depois.»" },
      ],
    },
    {
      titulo: "Como acreditar num Estado que não cumpre a sua palavra?",
      temas: ["impostos", "habitacao"],
      fonte: "Diamantino Costa · O Notícias da Trofa",
      data: "2026-12-04",
      href: "https://www.onoticiasdatrofa.pt/como-acreditar-num-estado-que-nao-cumpre-a-sua-palavra/",
    },
    {
      titulo: "Habitação: as boas intenções não chegam",
      temas: ["habitacao"],
      fonte: "Diamantino Costa · O Notícias da Trofa",
      data: "2026-11-24",
      href: "https://www.onoticiasdatrofa.pt/habitacao-as-boas-intencoes-nao-chegam/",
    },
    {
      titulo: "A crise da habitação também exige escolhas",
      temas: ["habitacao"],
      fonte: "Diamantino Costa · O Notícias da Trofa",
      data: "2026-11-05",
      href: "https://www.onoticiasdatrofa.pt/a-crise-da-habitacao-tambem-exige-escolhas/",
    },
    {
      titulo: "Quando é o Estado que não cumpre",
      temas: ["contas"],
      fonte: "Diamantino Costa · O Notícias da Trofa",
      data: "2026-10-23",
      href: "https://www.onoticiasdatrofa.pt/quando-e-o-estado-que-nao-cumpre/",
    },
    {
      titulo: "Portugal já sabe o que está errado",
      temas: ["economia"],
      fonte: "Diamantino Costa · O Notícias da Trofa",
      data: "2026-10-10",
      href: "https://www.onoticiasdatrofa.pt/portugal-ja-sabe-o-que-esta-errado/",
    },
    {
      titulo: "A conta chega sempre",
      temas: ["contas"],
      fonte: "Diamantino Costa · O Notícias da Trofa",
      data: "2026-09-25",
      href: "https://www.onoticiasdatrofa.pt/a-conta-chega-sempre/",
    },
    {
      titulo: "O problema de Portugal não é saber. É fazer",
      temas: ["economia"],
      fonte: "Diamantino Costa · O Notícias da Trofa",
      data: "2026-09-15",
      href: "https://www.onoticiasdatrofa.pt/o-problema-de-portugal-nao-e-saber-e-fazer/",
    },
    {
      titulo: "A utopia de empobrecer para salvar o mundo",
      temas: ["ambiente", "economia"],
      fonte: "Diamantino Costa · O Notícias da Trofa",
      data: "2026-07-17",
      href: "https://www.onoticiasdatrofa.pt/a-utopia-de-empobrecer-para-salvar-o-mundo/",
    },
    {
      titulo: "O país que, afinal, era mais pobre do que pensávamos",
      temas: ["economia"],
      fonte: "Diamantino Costa · O Notícias da Trofa",
      data: "2026-07-08",
      href: "https://www.onoticiasdatrofa.pt/o-pais-que-afinal-era-mais-pobre-do-que-pensavamos/",
    },
    {
      titulo: "Gerir bem é importante. Mas pode não ser suficiente",
      temas: ["contas"],
      fonte: "Diamantino Costa · O Notícias da Trofa",
      data: "2026-06-23",
      href: "https://www.onoticiasdatrofa.pt/gerir-bem-e-importante-mas-pode-nao-ser-suficiente/",
    },
    {
      titulo: "Dependentes de Bruxelas",
      temas: ["economia"],
      fonte: "Diamantino Costa · O Notícias da Trofa",
      data: "2026-06-10",
      href: "https://www.onoticiasdatrofa.pt/dependentes-de-bruxelas/",
    },
    {
      titulo: "O conforto enganador das contas certas",
      temas: ["contas"],
      fonte: "Diamantino Costa · O Notícias da Trofa",
      data: "2026-05-09",
      href: "https://www.onoticiasdatrofa.pt/o-conforto-enganador-das-contas-certas/",
    },
    {
      titulo: "Portugal, a dívida e o bloqueio à inovação",
      temas: ["contas", "economia"],
      fonte: "Diamantino Costa · O Notícias da Trofa",
      data: "2026-04-11",
      href: "https://www.onoticiasdatrofa.pt/portugal-a-divida-e-o-bloqueio-a-inovacao/",
    },
    {
      titulo: "Menos ecrã, mais vida!",
      temas: ["sociedade"],
      fonte: "Diamantino Costa · O Notícias da Trofa",
      data: "2026-03-30",
      href: "https://www.onoticiasdatrofa.pt/menos-ecra-mais-vida/",
    },
    {
      titulo: "Acordos pós-eleitorais, governabilidade e transparência",
      temas: ["democracia", "camara"],
      fonte: "Diamantino Costa · O Notícias da Trofa",
      data: "2025-12-16",
      href: "https://www.onoticiasdatrofa.pt/acordos-pos-eleitorais-governabilidade-e-transparencia/",
    },
    {
      titulo: "Um Estado que sufoca – e uma Câmara que o imita",
      temas: ["camara", "impostos"],
      fonte: "Diamantino Costa · O Notícias da Trofa",
      data: "2025-07-25",
      href: "https://www.onoticiasdatrofa.pt/folha-liberal-um-estado-que-sufoca-e-uma-camara-que-o-imita/",
    },
    {
      titulo: "O labirinto eleitoral português: uma crítica à desproporcionalidade representativa",
      temas: ["democracia"],
      fonte: "Diamantino Costa · O Notícias da Trofa",
      data: "2025-04-28",
      href: "https://www.onoticiasdatrofa.pt/folha-liberal-o-labirinto-eleitoral-portugues-uma-critica-a-desproporcionalidade-representativa/",
    },
    {
      titulo: "Perder, mas insistir!",
      temas: ["democracia"],
      fonte: "Diamantino Costa · O Notícias da Trofa",
      data: "2025-04-01",
      href: "https://www.onoticiasdatrofa.pt/folha-liberal-perder-mas-insistir/",
    },
    {
      titulo: "Buracos e Cartazes!",
      temas: ["camara"],
      fonte: "Diamantino Costa · O Notícias da Trofa",
      data: "2025-03-15",
      href: "https://www.onoticiasdatrofa.pt/folha-liberal-buracos-e-cartazes/",
    },
    {
      titulo: "Liberalismo e Sindicalismo",
      temas: ["economia"],
      fonte: "Diamantino Costa · O Notícias da Trofa",
      data: "2025-03-08",
      href: "https://www.onoticiasdatrofa.pt/folha-liberal-liberalismo-e-sindicalismo/",
    },
    {
      titulo: "União de Freguesias em Portugal: Uma análise das Vantagens e Desvantagens",
      temas: ["camara"],
      fonte: "Diamantino Costa · O Notícias da Trofa",
      data: "2025-02-03",
      href: "https://www.onoticiasdatrofa.pt/uniao-de-freguesias-em-portugal-uma-analise-das-vantagens-e-desvantagens/",
    },
    {
      titulo: "Literacia Financeira: Um Investimento para o Futuro",
      temas: ["educacao", "sociedade"],
      fonte: "Diamantino Costa · O Notícias da Trofa",
      data: "2025-01-19",
      href: "https://www.onoticiasdatrofa.pt/folha-liberal-literacia-financeira-um-investimento-para-o-futuro/",
    },
    {
      titulo: "Sistema fiscal português pouco competitivo",
      temas: ["impostos"],
      fonte: "Diamantino Costa · O Notícias da Trofa",
      data: "2025-01-04",
      href: "https://www.onoticiasdatrofa.pt/folha-liberal-sistema-fiscal-portugues-pouco-competitivo/",
    },
    {
      titulo: "Atendimento na Saúde é atendimento telefónico?",
      temas: ["saude"],
      fonte: "Diamantino Costa · O Notícias da Trofa",
      data: "2024-12-23",
      href: "https://www.onoticiasdatrofa.pt/folha-liberal-atendimento-na-saude-e-atendimento-telefonico/",
    },
    {
      titulo: "A situação do INEM espelha a situação do país",
      temas: ["saude"],
      fonte: "Diamantino Costa · O Notícias da Trofa",
      data: "2024-11-23",
      href: "https://www.onoticiasdatrofa.pt/folha-liberal-a-situacao-do-inem-espelha-a-situacao-do-pais/",
    },
    {
      titulo: "Leis que não se cumprem e orçamentos escondidos!",
      temas: ["camara", "contas"],
      fonte: "Diamantino Costa · O Notícias da Trofa",
      data: "2024-11-08",
      href: "https://www.onoticiasdatrofa.pt/folha-liberal-leis-que-nao-se-cumprem-e-orcamentos-escondidos/",
    },
    {
      titulo: "É assim tão importante 1% de IRC?",
      temas: ["impostos"],
      fonte: "Diamantino Costa · O Notícias da Trofa",
      data: "2024-10-30",
      href: "https://www.onoticiasdatrofa.pt/folha-liberal-e-assim-tao-importante-1-de-irc/",
    },
    {
      titulo: "Dizer que se dá com uma mão e tirar com as duas",
      temas: ["impostos"],
      fonte: "Diamantino Costa · O Notícias da Trofa",
      data: "2024-09-28",
      href: "https://www.onoticiasdatrofa.pt/folha-liberal-dizer-que-se-da-com-uma-mao-e-tirar-com-as-duas/",
    },
    {
      titulo: "Não sei, não quero saber e não respondo",
      temas: ["camara"],
      fonte: "Diamantino Costa · O Notícias da Trofa",
      data: "2024-07-28",
      href: "https://www.onoticiasdatrofa.pt/folha-liberal-nao-sei-nao-quero-saber-e-nao-respondo/",
    },
    {
      titulo: "Estado grande",
      temas: ["contas"],
      fonte: "Diamantino Costa · O Notícias da Trofa",
      data: "2024-07-17",
      href: "https://www.onoticiasdatrofa.pt/folha-liberal-estado-grande/",
    },
    {
      titulo: "O relatório de gestão da Câmara da Trofa",
      temas: ["camara", "contas"],
      fonte: "Diamantino Costa · O Notícias da Trofa",
      data: "2024-07-03",
      href: "https://www.onoticiasdatrofa.pt/folha-liberal-o-relatorio-de-gestao-da-camara-da-trofa/",
    },
    {
      titulo: "As eleições europeias",
      temas: ["democracia"],
      fonte: "Diamantino Costa · O Notícias da Trofa",
      data: "2024-06-14",
      href: "https://www.onoticiasdatrofa.pt/folha-liberal-as-eleicoes-europeias/",
    },
    {
      titulo: "De volta ao défice?",
      temas: ["contas"],
      fonte: "Diamantino Costa · O Notícias da Trofa",
      data: "2024-06-03",
      href: "https://www.onoticiasdatrofa.pt/folha-liberal-de-volta-ao-defice/",
    },
    {
      titulo: "O país das meias-verdades!",
      temas: ["democracia"],
      fonte: "Diamantino Costa · O Notícias da Trofa",
      data: "2024-05-19",
      href: "https://www.onoticiasdatrofa.pt/folha-liberal-o-pais-das-meias-verdades/",
    },
    {
      titulo: "Viva a Europa!",
      temas: ["democracia"],
      fonte: "Diamantino Costa · O Notícias da Trofa",
      data: "2024-05-03",
      href: "https://www.onoticiasdatrofa.pt/folha-liberal-viva-a-europa/",
    },
    {
      titulo: "Governo novo, vícios velhos",
      temas: ["democracia"],
      fonte: "Diamantino Costa · O Notícias da Trofa",
      data: "2024-04-24",
      href: "https://www.onoticiasdatrofa.pt/folha-liberal-governo-novo-vicios-velhos/",
    },
    {
      titulo: "A política sem risco é uma chatice, mas sem ética é uma vergonha",
      temas: ["democracia"],
      fonte: "Diamantino Costa · O Notícias da Trofa",
      data: "2024-04-10",
      href: "https://www.onoticiasdatrofa.pt/folha-liberal-a-politica-sem-risco-e-uma-chatice-mas-sem-etica-e-uma-vergonha/",
    },
    {
      titulo: "Copo meio cheio ou meio vazio!",
      temas: ["democracia"],
      fonte: "Diamantino Costa · O Notícias da Trofa",
      data: "2024-03-26",
      href: "https://www.onoticiasdatrofa.pt/folha-liberal-copo-meio-cheio-ou-meio-vazio/",
    },
    {
      titulo: "Oportunidade de mudar para avançar!",
      temas: ["democracia"],
      fonte: "Diamantino Costa · O Notícias da Trofa",
      data: "2024-01-29",
      href: "https://www.onoticiasdatrofa.pt/folha-liberal-oportunidade-de-mudar-para-avancar/",
    },
    {
      titulo: "Outra vez o IMI…",
      temas: ["impostos", "camara"],
      fonte: "Diamantino Costa · O Notícias da Trofa",
      data: "2024-01-16",
      href: "https://www.onoticiasdatrofa.pt/folha-liberal-outra-vez-o-imi/",
    },
    {
      titulo: "Não há corrupção boa!",
      temas: ["democracia"],
      fonte: "Diamantino Costa · O Notícias da Trofa",
      data: "2023-12-31",
      href: "https://www.onoticiasdatrofa.pt/folha-liberal-nao-ha-corrupcao-boa/",
    },
    {
      titulo: "A culpa é de Hondt…",
      temas: ["democracia"],
      fonte: "Diamantino Costa · O Notícias da Trofa",
      data: "2023-12-18",
      href: "https://www.onoticiasdatrofa.pt/folha-liberal-a-culpa-e-de-hondt/",
    },
    {
      titulo: "Transparência Municipal na Trofa: Uma Análise Crítica",
      temas: ["camara"],
      fonte: "Diamantino Costa · O Notícias da Trofa",
      data: "2023-12-07",
      href: "https://www.onoticiasdatrofa.pt/trofa-liberal-transparencia-municipal-na-trofa-uma-analise-critica/",
    },
    {
      titulo: "Quando o sábio aponta para a lua, o tolo só vê o dedo",
      temas: ["democracia"],
      fonte: "Diamantino Costa · O Notícias da Trofa",
      data: "2023-11-17",
      href: "https://www.onoticiasdatrofa.pt/folha-liberal-quando-o-sabio-aponta-para-a-luao-tolo-so-ve-o-dedo/",
    },
    {
      titulo: "Luzes… Câmara… distração!",
      temas: ["camara"],
      fonte: "Diamantino Costa · O Notícias da Trofa",
      data: "2023-11-04",
      href: "https://www.onoticiasdatrofa.pt/folha-liberal-luzes-camara-distracao/",
    },
    {
      titulo: "O Orçamento do Estado para 2024",
      temas: ["contas", "impostos"],
      fonte: "Diamantino Costa · O Notícias da Trofa",
      data: "2023-10-25",
      href: "https://www.onoticiasdatrofa.pt/folha-liberal-o-orcamento-do-estado-para-2024/",
    },
    {
      titulo: "Afinal quem é que investe 8 milhões de euros na educação, na Trofa?",
      temas: ["educacao", "camara"],
      fonte: "Diamantino Costa · O Notícias da Trofa",
      data: "2023-10-09",
      href: "https://www.onoticiasdatrofa.pt/folha-liberal-afinal-quem-e-que-investe-8-milhoes-de-euros-na-educacao-na-trofa/",
    },
    {
      titulo: "Para a Câmara não há “silly season”",
      temas: ["camara"],
      fonte: "Diamantino Costa · O Notícias da Trofa",
      data: "2023-09-12",
      href: "https://www.onoticiasdatrofa.pt/folha-liberal-para-a-camara-nao-ha-silly-season/",
    },
    {
      titulo: "O estado da nação",
      temas: ["economia"],
      fonte: "Diamantino Costa · O Notícias da Trofa",
      data: "2023-07-31",
      href: "https://www.onoticiasdatrofa.pt/folha-liberal-o-estado-da-nacao/",
    },
    {
      titulo: "Qual é melhor? Inflação alta ou juros baixos?",
      temas: ["economia"],
      fonte: "Diamantino Costa · O Notícias da Trofa",
      data: "2023-07-19",
      href: "https://www.onoticiasdatrofa.pt/folha-liberal-qual-e-melhor-inflacao-alta-ou-juros-baixos/",
    },
    {
      titulo: "A dificuldade do Governo em fazer cálculos",
      temas: ["contas"],
      fonte: "Diamantino Costa · O Notícias da Trofa",
      data: "2023-07-04",
      href: "https://www.onoticiasdatrofa.pt/folha-liberal-a-dificuldade-do-governo-em-fazer-calculos/",
    },
    {
      titulo: "Aviões, comboios, bicicletas e trotinetes",
      temas: ["mobilidade"],
      fonte: "Diamantino Costa · O Notícias da Trofa",
      data: "2023-06-19",
      href: "https://www.onoticiasdatrofa.pt/folha-liberal-avioes-comboios-bicicletas-e-trotinetes/",
    },
    {
      titulo: "Portugal no topo… dos impostos mais altos",
      temas: ["impostos"],
      fonte: "Diamantino Costa · O Notícias da Trofa",
      data: "2023-06-06",
      href: "https://www.onoticiasdatrofa.pt/folha-liberal-portugal-no-topo-dos-impostos-mais-altos/",
    },
    {
      titulo: "É por “patriotismo”…",
      temas: ["economia"],
      fonte: "Diamantino Costa · O Notícias da Trofa",
      data: "2023-05-22",
      href: "https://www.onoticiasdatrofa.pt/folha-liberal-e-por-patriotismo/",
    },
    {
      titulo: "Sociedade Civil e 25 de Abril",
      temas: ["sociedade", "democracia"],
      fonte: "Diamantino Costa · O Notícias da Trofa",
      data: "2023-05-14",
      href: "https://www.onoticiasdatrofa.pt/folha-liberal-sociedade-civil-e-25-de-abril/",
    },
    {
      titulo: "Gestão pública e gestão privada",
      temas: ["economia"],
      fonte: "Diamantino Costa · O Notícias da Trofa",
      data: "2023-04-24",
      href: "https://www.onoticiasdatrofa.pt/folha-liberal-gestao-publica-e-gestao-privada/",
    },
    {
      titulo: "A taxa de participação no IRS na Trofa",
      temas: ["impostos", "camara"],
      fonte: "Diamantino Costa · O Notícias da Trofa",
      data: "2023-04-09",
      href: "https://www.onoticiasdatrofa.pt/folha-liberal-a-taxa-de-participacao-no-irs-na-trofafolha-liberal/",
    },
    {
      titulo: "A Trofa tem mesmo a maior taxa de IMI da Área Metropolitana do Porto",
      temas: ["impostos", "camara"],
      fonte: "Diamantino Costa · O Notícias da Trofa",
      data: "2023-03-25",
      href: "https://www.onoticiasdatrofa.pt/folha-liberal-a-trofa-tem-mesmo-a-maior-taxa-de-imi-da-area-metropolitana-do-porto/",
    },
    {
      titulo: "Com a verdade me enganas…",
      temas: ["economia"],
      fonte: "Diamantino Costa · O Notícias da Trofa",
      data: "2023-03-12",
      href: "https://www.onoticiasdatrofa.pt/folha-liberal-com-a-verdade-me-enganas/",
    },
    {
      titulo: "Trofa com grande audiência na Ribeira Grande",
      temas: ["camara"],
      fonte: "Diamantino Costa · O Notícias da Trofa",
      data: "2023-02-28",
      href: "https://www.onoticiasdatrofa.pt/folha-liberal-trofa-com-grande-audiencia-na-ribeira-grande/",
    },
    {
      titulo: "Cada vez mais dependentes do Estado",
      temas: ["social"],
      fonte: "Diamantino Costa · O Notícias da Trofa",
      data: "2023-02-14",
      href: "https://www.onoticiasdatrofa.pt/folha-liberal-cada-vez-mais-dependentes-do-estado/",
    },
    {
      titulo: "A greve dos professores e a contratação municipal",
      temas: ["educacao"],
      fonte: "Diamantino Costa · O Notícias da Trofa",
      data: "2023-01-29",
      href: "https://www.onoticiasdatrofa.pt/a-greve-dos-professores-e-a-contratacao-municipal/",
    },
    {
      titulo: "O IMI e o orçamento da Câmara da Trofa",
      temas: ["impostos", "camara"],
      fonte: "Diamantino Costa · O Notícias da Trofa",
      data: "2023-01-13",
      href: "https://www.onoticiasdatrofa.pt/folha-liberal-o-imi-e-o-orcamento-da-camara-da-trofa/",
    },
    {
      titulo: "Estado social ao contrário",
      temas: ["social"],
      fonte: "Diamantino Costa · O Notícias da Trofa",
      data: "2022-12-30",
      href: "https://www.onoticiasdatrofa.pt/folha-liberal-estado-social-ao-contrario/",
    },
    {
      titulo: "Orçamentos",
      temas: ["contas"],
      fonte: "Diamantino Costa · O Notícias da Trofa",
      data: "2022-12-16",
      href: "https://www.onoticiasdatrofa.pt/folha-liberal-orcamentos/",
    },
    {
      titulo: "Adeus Metro até à Trofa",
      temas: ["mobilidade"],
      fonte: "Diamantino Costa · O Notícias da Trofa",
      data: "2022-12-08",
      href: "https://www.onoticiasdatrofa.pt/folha-liberal-adeus-metro-ate-a-trofa/",
    },
    {
      titulo: "Braços ao ar!",
      temas: ["democracia"],
      fonte: "Diamantino Costa · O Notícias da Trofa",
      data: "2022-11-21",
      href: "https://www.onoticiasdatrofa.pt/folha-liberal-bracos-ao-ar/",
    },
    {
      titulo: "Não! Não era um orçamento liberal!",
      temas: ["contas"],
      fonte: "Diamantino Costa · O Notícias da Trofa",
      data: "2022-11-04",
      href: "https://www.onoticiasdatrofa.pt/folha-liberal-nao-nao-era-um-orcamento-liberal/",
    },
    {
      titulo: "O Orçamento de Estado",
      temas: ["contas"],
      fonte: "Diamantino Costa · O Notícias da Trofa",
      data: "2022-10-20",
      href: "https://www.onoticiasdatrofa.pt/folha-liberal-o-orcamento-de-estado/",
    },
    {
      titulo: "Contratações e equilíbrio orçamental",
      temas: ["camara", "contas"],
      fonte: "Diamantino Costa · O Notícias da Trofa",
      data: "2022-10-07",
      href: "https://www.onoticiasdatrofa.pt/folha-liberal-contratacoes-e-equilibrio-orcamental/",
    },
    {
      titulo: "Lucros excessivos",
      temas: ["economia", "impostos"],
      fonte: "Diamantino Costa · O Notícias da Trofa",
      data: "2022-09-13",
      href: "https://www.onoticiasdatrofa.pt/folha-liberal-lucros-excessivos/",
    },
    {
      titulo: "Receita fiscal recorde! Serviços públicos mínimos",
      temas: ["impostos"],
      fonte: "Diamantino Costa · O Notícias da Trofa",
      data: "2022-08-05",
      href: "https://www.onoticiasdatrofa.pt/folha-liberal-receita-fiscal-recorde-servicos-publicos-minimos/",
    },
    {
      titulo: "Salários (Parte 2)",
      temas: ["economia"],
      fonte: "Diamantino Costa · O Notícias da Trofa",
      data: "2022-07-22",
      href: "https://www.onoticiasdatrofa.pt/folha-liberal-salarios-parte-2/",
    },
    {
      titulo: "Salários",
      temas: ["economia"],
      fonte: "Diamantino Costa · O Notícias da Trofa",
      data: "2022-07-07",
      href: "https://www.onoticiasdatrofa.pt/folha-liberal-salarios/",
    },
  ],
  comunicados: [
    {
      titulo: "A Iniciativa Liberal da Trofa reafirma a defesa do Metro ligeiro até à Trofa",
      fonte: "Comunicado",
      data: "2026-09-06",
      slug: "metro-ligeiro-ate-a-trofa",
      href: "/imprensa/comunicados/metro-ligeiro-ate-a-trofa",
      documento: "https://drive.google.com/file/d/18maEmy2VDbClEd6jUgvitJkUQsZOqz3P/view",
      corpo: [
        {
          paragrafos: [
            "A Iniciativa Liberal da Trofa defende, desde a fundação do núcleo, a chegada do Metro ligeiro à Trofa. Esta posição consta do documento de orientação política e do nosso programa eleitoral. Perante a atual situação do projeto, reafirmamos esta posição.",
            "A Linha de Metro da Trofa, consagrada no projeto inicial do Metro do Porto, seria construída sobre o ramal existente da antiga linha estreita, desativada em 2002 com essa mesma promessa. Mais de duas décadas depois, a promessa continua por cumprir. O projeto atual aproxima o Metro da Trofa, mas deixa os últimos quilómetros dependentes de uma ligação em Metrobus, com transbordo no Muro.",
            "O Metro para a Trofa é uma causa que sempre uniu a população. Cabe à Câmara Municipal unir esforços, da mesma forma, junto das forças políticas do concelho, em torno de uma posição comum e de uma exigência conjunta perante o Governo e a Metro do Porto.",
          ],
        },
        {
          titulo: "Projeto atual",
          paragrafos: [
            "O traçado atualmente previsto não é, para nós, o melhor para a Trofa. Defendemos o traçado que mais serve a população: que aproxima o Metro das zonas residenciais, dos serviços e do comércio local, com impacto positivo na vida quotidiana dos trofenses.",
            "Sobre o traçado, podemos discutir. Sobre o tipo de transporte, não: a Iniciativa Liberal da Trofa não pode aceitar a opção de Metrobus entre o Muro e a Interface da Trofa.",
            "O troço tem cerca de 7 km. Para um percurso desta dimensão, consideramos injustificável criar um sistema que obrigue os passageiros a sair de um veículo e a mudar para outro na estação do Muro, quando o objetivo deve ser proporcionar uma ligação simples, direta e competitiva. O transbordo no Muro faz exatamente o oposto: acrescenta tempo e complexidade, retirando atratividade a uma viagem que devia ser rápida e cómoda.",
          ],
        },
        {
          titulo: "Interface da Trofa como grande nó intermodal",
          paragrafos: [
            "A criação deste transbordo penaliza toda a linha, mas retira especial importância à Interface da Trofa, local que poderia assumir-se como uma porta de entrada na AMP a norte, servindo não apenas a Trofa, mas toda a região envolvente.",
            "É precisamente aí que devemos concentrar a capacidade de ligação entre diferentes modos de transporte, criando uma rede verdadeiramente integrada que no futuro possa receber ainda mais operadores, já presentes nas principais cidades do país.",
          ],
        },
        {
          titulo: "Investir para décadas",
          paragrafos: [
            "Existe ainda uma questão que não pode ser ignorada: a escala da infraestrutura e do investimento previsto, que inclui a construção de um túnel de grandes dimensões. Não faz sentido limitar desde já essa infraestrutura a um sistema de autocarros.",
            "Acompanhamos a urgência de resolver este problema, mas a Iniciativa Liberal da Trofa não aceita uma solução provisória, com mais promessas, para um problema estrutural. Adiar a decisão certa só vai encarecer a solução final. Defendemos uma solução definitiva, pensada para o futuro da Trofa e da região, capaz de tornar o transporte coletivo verdadeiramente atrativo.",
            "A nossa posição é simples: Metro ligeiro até à Trofa. Pela Trofa. Pelo futuro.",
          ],
        },
      ],
    },
    {
      titulo: "IL Trofa toma nota do acordo de maioria entre a Câmara e o PS",
      fonte: "Instagram",
      data: "2025-11-24",
      href: "https://www.instagram.com/p/DRc-eUEjIQ-/",
    },
  ],
};

export function ordenados(cat: Categoria): Item[] {
  // Ordenação estável: itens com a mesma data (ou sem data) mantêm a ordem em que estão acima.
  return [...itens[cat]].sort((a, b) => (b.data ?? "").localeCompare(a.data ?? ""));
}

export function formatarData(iso?: string): string | null {
  if (!iso) return null;
  return new Intl.DateTimeFormat("pt-PT", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(iso));
}

// Artigos de opinião novos: banner na página inicial no dia em que saem e no dia seguinte (data de Lisboa; pedido do
// Ivo, 04/12/2026). Só os que têm página própria no site: os do Diamantino n'O Notícias da Trofa não levam banner
// (05/12/2026). A página inicial volta a ser gerada de hora a hora, por isso o banner entra e sai sozinho.
export function artigosNovos(agora?: Date): Item[] {
  const h = hojeEmLisboa(agora);
  const hoje = Date.UTC(h.ano, h.mes - 1, h.dia);
  return ordenados("artigos").filter((a) => {
    if (!a.data || !a.slug) return false;
    const [ano, mes, dia] = a.data.split("-").map(Number);
    const dias = Math.round((hoje - Date.UTC(ano, mes - 1, dia)) / 86_400_000);
    return dias === 0 || dias === 1;
  });
}

// Autores dos artigos de opinião (filtro com as caras em /imprensa/artigos). O autor é o campo `autor` ou, nos
// artigos de fora, a primeira parte da fonte ("Diamantino Costa · O Notícias da Trofa" → "Diamantino Costa").
export function autorDe(i: Item): string | undefined {
  return i.autor ?? i.fonte?.split(" · ")[0];
}

// Caras dos autores: redondas, fundo azul #009de0 (como as da equipa). Quem escrever pela primeira vez entra no
// filtro sozinho; juntar aqui a foto dele (sem foto aparecem as iniciais).
export const FOTOS_AUTORES: Record<string, string> = {
  "Diamantino Costa": "/images/autores/diamantino-costa.webp",
  "José Pedro Reis": "/images/equipa/jose-pedro-reis.png",
  "Bruno Magalhães": "/images/equipa/bruno-magalhaes.png",
  "Ivo Silva": "/images/equipa/ivo-silva.png",
};

// "Bruno Magalhães" → "bruno-magalhaes" (vai no endereço: /imprensa/artigos?autor=bruno-magalhaes).
export function slugAutor(nome: string) {
  return nome.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

// Autores de uma lista de artigos, do que tem mais artigos para o que tem menos (empate: nome).
export function autoresDe(lista: Item[]) {
  const n = new Map<string, number>();
  for (const i of lista) {
    const a = autorDe(i);
    if (a) n.set(a, (n.get(a) ?? 0) + 1);
  }
  return [...n.entries()].sort((x, y) => y[1] - x[1] || x[0].localeCompare(y[0], "pt")).map(([nome, total]) => ({ nome, n: total, slug: slugAutor(nome) }));
}
