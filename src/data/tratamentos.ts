export interface TextSegment {
  text: string;
  href?: string;
  bold?: boolean;
}

export type ContentBlock =
  | { type: 'h2'; text: string }
  | { type: 'h3'; text: string }
  | { type: 'paragraph'; segments: TextSegment[] }
  | { type: 'list'; items: string[] };

export interface FaqItem {
  question: string;
  answer: string[];
}

export interface Tratamento {
  slug: string;
  title: string;
  seoTitle: string;
  seoDescription: string;
  cardExcerpt: string;
  ctaHref: string;
  showOnHome: boolean;
  categorySlug?: string;
  blocks: ContentBlock[];
  faq?: FaqItem[];
}

export const TRATAMENTOS: Tratamento[] = [
  {
    slug: 'videoartroscopia-do-joelho',
    title: 'Videoartroscopia do joelho',
    seoTitle: 'Videoartroscopia do joelho - Dr. Vitor Gustavo de Oliveira',
    seoDescription:
      'Técnica cirúrgica minimamente invasiva utilizada para visualizar e tratar diferentes alterações dentro da articulação do joelho.',
    cardExcerpt:
      'Técnica cirúrgica moderna que permite ao cirurgião ortopédico diagnosticar…',
    ctaHref: '/obrigado-videoartroscopia/',
    showOnHome: true,
    categorySlug: 'videoartroscopia',
    blocks: [
      {
        type: 'paragraph',
        segments: [
          {
            text: 'A videoartroscopia é uma técnica cirúrgica minimamente invasiva utilizada para visualizar e tratar diferentes alterações dentro da articulação do joelho por meio de pequenas incisões.',
          },
        ],
      },
      {
        type: 'paragraph',
        segments: [
          {
            text: 'Pode ser indicada em casos selecionados de lesões do menisco, ligamentos, cartilagem e outras alterações articulares que estejam causando dor, limitação dos movimentos, instabilidade ou dificuldade para realizar determinadas atividades.',
          },
        ],
      },
      {
        type: 'paragraph',
        segments: [
          {
            text: 'Por meio de uma pequena câmera introduzida na articulação, o cirurgião consegue visualizar as estruturas internas do joelho em detalhes e, quando indicado, realizar o tratamento durante o procedimento.',
          },
        ],
      },
      {
        type: 'paragraph',
        segments: [
          {
            text: 'A necessidade da cirurgia depende do tipo de lesão, dos sintomas, dos exames e da resposta aos tratamentos realizados anteriormente.',
          },
        ],
      },
    ],
  },
  {
    slug: 'viscossuplementacao',
    title: 'Viscossuplementação',
    seoTitle: 'Viscossuplementação - Dr. Vitor Gustavo de Oliveira',
    seoDescription:
      'Indicado para casos de lesões de cartilagem e artrose, é um procedimento realizado com a aplicação de ácido hialurônico na articulação do joelho.',
    cardExcerpt:
      'Indicado para casos de lesões de cartilagem, é um procedimento…',
    ctaHref: '/obrigado-viscossuplementacao/',
    showOnHome: true,
    categorySlug: 'viscossuplementacao',
    blocks: [
      {
        type: 'paragraph',
        segments: [
          {
            text: 'A viscossuplementação é um procedimento realizado com a aplicação de ácido hialurônico diretamente na articulação do joelho. Pode ser considerada em casos selecionados de artrose, desgaste ou alterações da cartilagem que provocam dor, rigidez e dificuldade para realizar atividades do dia a dia.',
          },
        ],
      },
      {
        type: 'paragraph',
        segments: [
          {
            text: 'O objetivo do tratamento é melhorar as condições da articulação e, quando bem indicado, contribuir para o controle da dor e para uma melhor função do joelho. A indicação depende do diagnóstico, do grau de comprometimento da articulação, dos sintomas e dos tratamentos já realizados anteriormente.',
          },
        ],
      },
    ],
  },
  {
    slug: 'reconstrucao-ligamentar',
    title: 'Reconstrução ligamentar',
    seoTitle: 'Reconstrução ligamentar - Dr. Vitor Gustavo de Oliveira',
    seoDescription:
      'Técnica cirúrgica aplicada geralmente por meio de videoartroscopia que reconstrói os ligamentos rompidos do joelho e restaura a estabilidade articular.',
    cardExcerpt:
      'Técnica cirúrgica aplicada geralmente por meio de videoartroscopia…',
    ctaHref: '/obrigado/',
    showOnHome: true,
    blocks: [
      {
        type: 'paragraph',
        segments: [
          {
            text: 'Técnica cirúrgica aplicada geralmente por meio de videoartroscopia (minimamente invasiva), que reconstrói os ligamentos rompidos do joelho com o uso de enxertos e restaura a estabilidade da articulação.',
          },
        ],
      },
      {
        type: 'paragraph',
        segments: [
          {
            text: 'Os ligamentos mais reconstruídos são: ligamento cruzado anterior (LCA), complexo ligamentar medial (LCM, CPM), ligamento patelo-femoral medial (LPFM), ligamento cruzado posterior (LCP), complexo ligamentar lateral (CPL) e ligamento patelar (LP).',
          },
        ],
      },
    ],
  },
  {
    slug: 'sutura-ou-reparo-meniscal',
    title: 'Sutura ou reparo meniscal',
    seoTitle: 'Sutura ou reparo meniscal - Dr. Vitor Gustavo de Oliveira',
    seoDescription:
      'Técnica que permite ao cirurgião ortopédico dar pontos no menisco lesionado, preservando sua integridade.',
    cardExcerpt:
      'Técnica que permite ao cirurgião ortopédico “dar pontos” no menisco…',
    ctaHref: '/obrigado/',
    showOnHome: true,
    blocks: [
      {
        type: 'paragraph',
        segments: [
          {
            text: 'Técnica que permite ao cirurgião ortopédico “dar pontos” no menisco lesionado, preservando sua integridade e evitando a necessidade de ressecção dessa nobre estrutura.',
          },
        ],
      },
    ],
  },
  {
    slug: 'meniscectomia',
    title: 'Meniscectomia',
    seoTitle: 'Meniscectomia - Dr. Vitor Gustavo de Oliveira',
    seoDescription:
      'Técnica utilizada quando houver lesões muito extensas, antigas e em áreas do menisco que contraindiquem a sutura.',
    cardExcerpt:
      'Técnica utilizada quando houver lesões muito extensas, antigas e em…',
    ctaHref: '/obrigado/',
    showOnHome: false,
    blocks: [
      {
        type: 'paragraph',
        segments: [
          {
            text: 'Técnica utilizada quando houver lesões muito extensas, antigas e em áreas do menisco que contraindiquem a sutura. Nela, é retirada a parte lesionada do menisco.',
          },
        ],
      },
    ],
  },
  {
    slug: 'artroplastias-de-joelho',
    title: 'Artroplastia de joelho (prótese)',
    seoTitle: 'Artroplastia de joelho (prótese) - Dr. Vitor Gustavo de Oliveira',
    seoDescription:
      'Indicada para pacientes com artrose avançada do joelho quando tratamentos não cirúrgicos não controlam os sintomas.',
    cardExcerpt:
      'Indicada para os pacientes com artrose avançada do joelho…',
    ctaHref: '/obrigado/',
    showOnHome: false,
    blocks: [
      {
        type: 'paragraph',
        segments: [
          {
            text: 'A artrose avançada do joelho pode provocar dor persistente, rigidez e dificuldade para atividades simples do dia a dia, como caminhar, subir escadas, levantar-se ou permanecer em pé por mais tempo.',
          },
        ],
      },
      {
        type: 'paragraph',
        segments: [
          {
            text: 'Quando essas limitações se tornam importantes e os tratamentos não cirúrgicos já não proporcionam controle adequado dos sintomas, a artroplastia de joelho — também conhecida como prótese de joelho — pode ser considerada.',
          },
        ],
      },
      {
        type: 'paragraph',
        segments: [
          {
            text: 'Na cirurgia, as superfícies articulares comprometidas pelo desgaste são substituídas por componentes protéticos. O objetivo é tratar a articulação comprometida e proporcionar melhores condições para redução da dor e recuperação da função do joelho.',
          },
        ],
      },
      {
        type: 'paragraph',
        segments: [
          {
            text: 'A indicação depende do grau da artrose, dos sintomas, das limitações do paciente, dos exames e dos tratamentos já realizados. Por isso, a decisão pela prótese deve ser feita após uma avaliação individualizada.',
          },
        ],
      },
    ],
  },
  {
    slug: 'cirurgia-de-joelho',
    title: 'Cirurgia de Joelho',
    seoTitle: 'Cirurgia de Joelho - Dr. Vitor Gustavo de Oliveira',
    seoDescription:
      'Dor persistente, dificuldade para caminhar, instabilidade ou travamentos podem estar relacionados a problemas na articulação do joelho.',
    cardExcerpt:
      'Cirurgia de joelho: quando o tratamento cirúrgico pode ser necessário…',
    ctaHref: '/obrigado-cirurgia-do-joelho/',
    showOnHome: false,
    categorySlug: 'cirugia-do-joelho',
    blocks: [
      {
        type: 'h2',
        text: 'Cirurgia de joelho: quando o tratamento cirúrgico pode ser necessário',
      },
      {
        type: 'paragraph',
        segments: [
          {
            text: 'Dor persistente, dificuldade para caminhar, instabilidade, travamentos ou limitação dos movimentos podem estar relacionados a diferentes problemas na articulação do joelho.',
          },
        ],
      },
      {
        type: 'paragraph',
        segments: [
          {
            text: 'A cirurgia de joelho pode fazer parte do tratamento de determinadas lesões ligamentares, alterações nos meniscos, problemas da cartilagem, artrose e outras condições que comprometem a função da articulação.',
          },
        ],
      },
      {
        type: 'paragraph',
        segments: [
          {
            text: 'A indicação cirúrgica, no entanto, não depende apenas do diagnóstico. É necessário considerar os sintomas, o grau da lesão, os exames, as limitações do paciente e os tratamentos já realizados.',
          },
        ],
      },
      {
        type: 'paragraph',
        segments: [
          {
            text: 'A avaliação com um ortopedista dedicado ao joelho permite entender qual é a condição da articulação e se o tratamento cirúrgico realmente é a alternativa mais adequada para o caso.',
          },
        ],
      },
      {
        type: 'h2',
        text: 'Por que consultar um ortopedista especializado em cirurgia de joelho?',
      },
      { type: 'h3', text: 'Avaliação detalhada do joelho' },
      {
        type: 'paragraph',
        segments: [
          {
            text: 'A decisão por uma cirurgia começa pelo diagnóstico. A avaliação clínica, associada aos exames de imagem quando necessários, ajuda a identificar a origem dos sintomas e a extensão da alteração no joelho.',
          },
        ],
      },
      { type: 'h3', text: 'Tratamento de acordo com cada diagnóstico' },
      {
        type: 'paragraph',
        segments: [
          {
            text: 'Nem todo problema no joelho precisa de cirurgia. Dependendo da condição, podem existir alternativas de tratamento não cirúrgico.',
          },
        ],
      },
      {
        type: 'paragraph',
        segments: [
          {
            text: 'Quando a cirurgia é indicada, o procedimento é definido de acordo com a lesão e as necessidades de cada paciente.',
          },
        ],
      },
      { type: 'h3', text: 'Planejamento do tratamento e da recuperação' },
      {
        type: 'paragraph',
        segments: [
          {
            text: 'O tipo de cirurgia interfere diretamente nos cuidados após o procedimento e no processo de reabilitação.',
          },
        ],
      },
      {
        type: 'paragraph',
        segments: [
          {
            text: 'Por isso, orientação e acompanhamento são importantes desde a indicação até o retorno progressivo às atividades.',
          },
        ],
      },
    ],
    faq: [
      {
        question: 'Quando é indicada a cirurgia de joelho?',
        answer: [
          'A indicação depende da doença ou lesão identificada, da intensidade dos sintomas, da limitação provocada no dia a dia e da resposta aos tratamentos já realizados.',
          'Em alguns casos, a cirurgia pode ser considerada quando o tratamento conservador não proporciona o controle adequado dos sintomas ou quando a própria característica da lesão exige abordagem cirúrgica.',
        ],
      },
      {
        question: 'O que esperar após uma cirurgia de joelho?',
        answer: [
          'O pós-operatório varia de acordo com o procedimento realizado. Dor, inchaço e limitação temporária dos movimentos podem ocorrer nos primeiros dias.',
          'As orientações sobre apoio, movimentação, medicações, fisioterapia e cuidados com o joelho são definidas individualmente após a cirurgia.',
        ],
      },
      {
        question: 'Com quanto tempo poderei voltar às minhas atividades?',
        answer: [
          'Não existe um único prazo para todas as cirurgias do joelho.',
          'O tempo de recuperação depende do procedimento realizado, da lesão tratada, das características do paciente e da evolução durante a reabilitação.',
          'O retorno às atividades é realizado de forma progressiva e orientada durante o acompanhamento.',
        ],
      },
    ],
  },
  {
    slug: 'dor-no-joelho',
    title: 'Dor no joelho',
    seoTitle: 'Dor no joelho - Dr. Vitor Gustavo de Oliveira',
    seoDescription:
      'Descubra a causa da dor no joelho e trate com segurança em Campo Grande/MS. Nem sempre é preciso operar.',
    cardExcerpt:
      'Descubra a causa e trate com segurança. Nem sempre é…',
    ctaHref: '/obrigado/',
    showOnHome: false,
    blocks: [
      {
        type: 'h2',
        text: 'Dor no joelho? Descubra o que está por trás do incômodo e como tratar.',
      },
      {
        type: 'paragraph',
        segments: [
          { text: 'Se você sente ' },
          { text: 'dor ao subir escadas', bold: true },
          { text: ', ' },
          { text: 'estalos ao dobrar o joelho', bold: true },
          { text: ' ou uma ' },
          { text: 'sensação constante de desconforto', bold: true },
          {
            text: ', saiba que você não está sozinho. Esses sintomas são mais comuns do que parecem — e ignorá-los pode levar a complicações sérias.',
          },
        ],
      },
      {
        type: 'h2',
        text: 'O que pode estar causando a sua dor no joelho?',
      },
      {
        type: 'paragraph',
        segments: [
          {
            text: 'A dor no joelho pode ter diferentes causas. Algumas são leves e passageiras, outras podem exigir atenção especializada. Veja os problemas mais comuns:',
          },
        ],
      },
      {
        type: 'list',
        items: [
          'Lesões no menisco',
          'Artrose (desgaste da cartilagem)',
          'Condromalácia patelar (dor anterior no joelho)',
          'Lesões ligamentares (como LCA)',
          'Bursite',
          'Sobrecarga ou esforço repetitivo',
        ],
      },
      {
        type: 'paragraph',
        segments: [
          { text: 'Importante: ', bold: true },
          {
            text: 'Apenas uma avaliação médica pode identificar corretamente a causa da dor.',
          },
        ],
      },
      {
        type: 'h2',
        text: 'Quando procurar um ortopedista?',
      },
      {
        type: 'paragraph',
        segments: [
          { text: 'Você deve buscar um especialista se apresentar:' },
        ],
      },
      {
        type: 'list',
        items: [
          'Dor persistente por mais de 7 dias',
          'Inchaço, vermelhidão ou calor na região',
          'Sensação de falseio ou instabilidade',
          'Estalos dolorosos ou travamento',
          'Diminuição da mobilidade ou limitação de movimentos',
        ],
      },
      {
        type: 'h2',
        text: 'Como é feita a avaliação do joelho?',
      },
      {
        type: 'paragraph',
        segments: [
          { text: 'O primeiro passo é uma ' },
          { text: 'consulta detalhada', bold: true },
          {
            text: ', onde o médico avalia seu histórico e realiza exames físicos. Se necessário, são solicitados exames complementares, como:',
          },
        ],
      },
      {
        type: 'list',
        items: ['Raio-X', 'Ultrassonografia', 'Ressonância magnética'],
      },
      {
        type: 'paragraph',
        segments: [
          {
            text: 'Tudo para identificar com precisão a origem da dor e indicar o melhor caminho.',
          },
        ],
      },
      {
        type: 'h2',
        text: 'Tratamentos disponíveis: nem sempre é cirurgia!',
      },
      {
        type: 'paragraph',
        segments: [
          {
            text: 'Muitos pacientes se preocupam achando que terão que operar, mas a ',
          },
          {
            text: 'maioria dos casos pode ser tratada sem cirurgia',
            bold: true,
          },
          { text: '. Veja os principais caminhos:' },
        ],
      },
      {
        type: 'list',
        items: [
          'Fisioterapia e exercícios de fortalecimento',
          'Medicamentos e anti-inflamatórios',
          'Infiltrações no joelho (quando indicadas)',
          'Procedimentos minimamente invasivos',
          'Cirurgias corretivas (somente quando necessário)',
        ],
      },
    ],
  },
];

export const HOME_TRATAMENTOS = TRATAMENTOS.filter((t) => t.showOnHome);
