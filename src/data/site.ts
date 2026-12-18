export interface NavItem {
  label: string;
  href: string;
}

export interface ReviewItem {
  author: string;
  date: string;
  text: string;
  rating: number;
}

export interface ObrigadoConfig {
  slug: string;
  title: string;
  seoTitle: string;
  description: string;
  redirectUrl: string;
  delaySeconds: number;
}

export interface LegalSection {
  heading?: string;
  paragraphs: string[];
}

export const SITE = {
  name: 'Dr. Vitor Gustavo de Oliveira',
  shortTitle: 'Dr. Vitor Gustavo de Oliveira',
  specialty: 'Especialista em Cirurgia do Joelho',
  tagline: 'Tratamento Ortopédico do Joelho e Trauma do Esporte',
  crm: 'CRM 5934 MS - RQE 3296',
  url: 'https://drvitoroliveira.com',
  gtmId: import.meta.env.PUBLIC_GTM_ID || 'GTM-NJTRCQZ',
  gtagId: 'GT-K8GS7Z6',
  phoneDisplay: '(67) 3327-2365',
  phoneHref: 'tel:+556733272365',
  whatsappDisplay: '(67) 9 9273-5785',
  whatsappNumber: '5567992735785',
  whatsappObrigadoHref: '/obrigado/',
  whatsappDirectDefault:
    'https://wa.me/5567992735785?text=Ol%C3%A1%2C%20encontrei%20o%20*Dr.%20Vitor%20Gustavo%20de%20Oliveira*%20pelo%20*site*%20e%20gostaria%20de%20agendar%20uma%20consulta%20com%20ele.',
  email: 'dr.vitor.oliveira@gmail.com',
  hoursFull: 'De segunda a sexta, das 8h às 17h',
  hoursFooterContact: 'Segunda - sexta, 08:00 - 17:00',
  hoursDays: 'Segunda - Sexta',
  hoursTime: '08:00 - 17:00',
  address:
    'Av. Afonso Pena 4785 - Sala 502 (Edifício The Place) CEP: 79040-010, Campo Grande/MS',
  mapUrl: 'https://goo.gl/maps/cTYKj6ezDKupugzn6',
  socials: {
    facebook: 'https://www.facebook.com/Dr-Vitor-Gustavo-104075205271001',
    instagram: 'https://www.instagram.com/drvitorgoliveira/',
    youtube: 'https://www.youtube.com/channel/UCW1ZWEMvJ_vvhyaM1xUtaHw',
  },
  navLinks: [
    { label: 'Home', href: '/' },
    { label: 'Sobre', href: '/#sobre' },
    { label: 'Joelho', href: '/joelho/' },
    { label: 'Tratamentos', href: '/#tratamentos' },
    { label: 'Estrutura', href: '/#estrutura' },
    { label: 'Blog', href: '/#blog' },
  ] as NavItem[],
  credentialsShort: [
    'Médico ortopedista formado pela Universidade Estadual de Londrina (UEL).',
    'Especialização em Cirurgia de Joelho e Videoartroscopia pela Universidade de São Paulo (USP).',
    'Título de Especialista em Cirurgia de Joelho conferido pela Sociedade Brasileira de Cirurgia de Joelho (SBCJ).',
  ],
  credentialsFull: [
    'Médico ortopedista formado pela Universidade Estadual de Londrina (UEL).',
    'Especialização em Cirurgia de Joelho e Videoartroscopia pela Universidade de São Paulo (USP).',
    'Título de Especialista em Cirurgia de Joelho conferido pela Sociedade Brasileira de Cirurgia de Joelho (SBCJ).',
    'Membro ativo da International Society of Arthroscopy, Knee Surgery and Orthopaedic Sports Medicine (Isakos).',
    'Membro titular da Sociedade Brasileira de Cirurgia de Joelho (SBCJ).',
    'Membro titular da Sociedade Brasileira de Ortopedia e Traumatologia (SBOT).',
    'Título de Especialista em Ortopedia e Traumatologia pela AMB.',
  ],
  reviewsCount: 116,
  reviews: [
    {
      author: 'Eliane Gabilane',
      date: '04/01/2025',
      text: 'Excelente! Doutor Vitor super atencioso!',
      rating: 5,
    },
    {
      author: 'Antonio Barbosa',
      date: '20/09/2024',
      text: 'Excelente atendimento em todos os quesitos.',
      rating: 5,
    },
    {
      author: 'Hildebrando Junior',
      date: '19/09/2024',
      text: 'Muito bom, Dr. Vitor Gustavo foi bem didático e bem técnico, ótimo atendimento.',
      rating: 5,
    },
    {
      author: 'Guizamboni Lovatel',
      date: '22/08/2024',
      text: 'Ótimo!',
      rating: 5,
    },
    {
      author: 'Mariete Rosa',
      date: '13/08/2024',
      text: 'Foi excelente! Super bem atendida e com os encaminhamentos necessários!',
      rating: 5,
    },
    {
      author: 'Pamela Paula',
      date: '06/08/2024',
      text: 'Adorei a consulta com o Dr., extremamente profissional, explica super bem, deixando sem nenhuma dúvida do tratamento.',
      rating: 5,
    },
    {
      author: 'Andrea Gaspar',
      date: '05/08/2024',
      text: 'Excelente! Dr. Vitor foi muito atencioso e empático com minha situação! Super indico!',
      rating: 5,
    },
    {
      author: 'Marcia Mazina',
      date: '01/08/2024',
      text: 'Atendimento ótimo, competência e seriedade.',
      rating: 5,
    },
  ] as ReviewItem[],
  joelhoTopics: [
    {
      title: 'Condropatia Patelar',
      text: 'Principal causa de dor crônica no joelho, a condropatia patelar é uma lesão resultante de sobrecarga na cartilagem da patela, também conhecida como condromalácea, hipertensão patelofemoral, dor anterior do joelho ou síndrome patelofemoral. O tratamento, na maioria das vezes, é clínico, e a cirurgia indicada quando houver falha no tratamento conservador.',
    },
    {
      title: 'Lesão Ligamentar',
      text: 'Normalmente decorrente de trauma ou entorse, é um tipo de lesão altamente incapacitante, que causa dor, edema e instabilidade (sensação de “falseio”) do joelho. Responsável por grande parte dos afastamentos dos atletas das suas atividades, o tratamento cirúrgico contra esse tipo de lesão é o mais indicado na maioria dos casos.',
    },
    {
      title: 'Lesões Meniscais',
      text: 'Os meniscos são os “amortecedores” do joelho. Suas funções e importância foram mais bem compreendidas nos últimos anos, quando foram considerados estruturas nobres. O tratamento cirúrgico, quando indicado, é realizado através de técnicas de reparos e suturas das lesões, sem a necessidade de ressecá-los, como se fazia antigamente.',
    },
    {
      title: 'Artrose',
      text: 'Também conhecida como osteoartrose ou osteoartrite, deve ser entendida como um desgaste das estruturas que compõem a articulação. É uma das doenças mais prevalentes na população mundial e, ao contrário do que muitos imaginam, não acomete só pessoas idosas.',
    },
  ],
  obrigadoPages: {
    obrigado: {
      slug: 'obrigado',
      title: 'Obrigado!',
      seoTitle: 'Obrigado - Dr. Vitor Gustavo de Oliveira',
      description: 'Recebemos o seu contato. Você será redirecionado para o WhatsApp.',
      redirectUrl:
        'https://wa.me/5567992735785?text=Ol%C3%A1%2C%20encontrei%20o%20*Dr.%20Vitor%20Gustavo%20de%20Oliveira*%20pelo%20*site*%20e%20gostaria%20de%20agendar%20uma%20consulta%20com%20ele.',
      delaySeconds: 1.8,
    },
    'obrigado-cirurgia-do-joelho': {
      slug: 'obrigado-cirurgia-do-joelho',
      title: 'Obrigado!',
      seoTitle: 'Obrigado - Cirurgia do Joelho - Dr. Vitor Gustavo de Oliveira',
      description: 'Recebemos o seu contato. Você será redirecionado para o WhatsApp.',
      redirectUrl:
        'https://wa.me/5567992735785?text=Ol%C3%A1%2C%20encontrei%20o%20*Dr.%20Vitor%20Gustavo%20de%20Oliveira*%20pelo%20*site*%20e%20gostaria%20de%20agendar%20uma%20consulta%20cirurgia%20no%20joelho',
      delaySeconds: 1.8,
    },
    'obrigado-viscossuplementacao': {
      slug: 'obrigado-viscossuplementacao',
      title: 'Obrigado!',
      seoTitle: 'Obrigado - Viscossuplementação - Dr. Vitor Gustavo de Oliveira',
      description: 'Recebemos o seu contato. Você será redirecionado para o WhatsApp.',
      redirectUrl:
        'https://wa.me/5567992735785?text=Ol%C3%A1%2C%20encontrei%20o%20*Dr.%20Vitor%20Gustavo%20de%20Oliveira*%20pelo%20*site*%20e%20gostaria%20de%20agendar%20uma%20consulta%20para%20avaliacao%20de%20viscossuplementacao.',
      delaySeconds: 1.8,
    },
    'obrigado-videoartroscopia': {
      slug: 'obrigado-videoartroscopia',
      title: 'Obrigado!',
      seoTitle: 'Obrigado - Videoartroscopia - Dr. Vitor Gustavo de Oliveira',
      description: 'Recebemos o seu contato. Você será redirecionado para o WhatsApp.',
      redirectUrl:
        'https://wa.me/5567992735785?text=Ol%C3%A1%2C%20encontrei%20o%20*Dr.%20Vitor%20Gustavo%20de%20Oliveira*%20pelo%20*site*%20e%20gostaria%20de%20agendar%20uma%20consulta%20para%20avaliacao%20de%20videoartroscopia.',
      delaySeconds: 1.8,
    },
  } as Record<string, ObrigadoConfig>,
  privacySections: [
    {
      paragraphs: [
        'O Dr. Vitor Gustavo de Oliveira valoriza a privacidade e a segurança das informações dos usuários. Esta política de privacidade descreve como coletamos, usamos e protegemos os dados pessoais de acordo com a Lei Geral de Proteção de Dados (LGPD), o Código de Ética Médica Brasileira e a Resolução CFM nº 2.336/2023.',
      ],
    },
    {
      heading: '1. Coleta de Informações',
      paragraphs: [
        '1.1. Informações Pessoais: Podemos coletar informações pessoais, como nome, e-mail, telefone e outras informações de contato, quando fornecidas voluntariamente pelos usuários, por exemplo, ao preencher formulários de contato, agendamento de consultas ou cadastro em nosso site.',
        '1.2. Informações de Saúde: Em algumas circunstâncias, podemos solicitar informações de saúde, como histórico médico e sintomas, para fornecer serviços médicos adequados. Todas as informações de saúde são tratadas com a mais alta confidencialidade e são protegidas de acordo com as regulamentações aplicáveis.',
        '1.3. Informações de Navegação: Podemos coletar automaticamente informações sobre a visita dos usuários ao site, como endereço IP, tipo de navegador, páginas acessadas e tempo de permanência. Essas informações são usadas para melhorar a experiência do usuário e para fins estatísticos, sendo tratadas de forma agregada e anônima.',
      ],
    },
    {
      heading: '2. Uso das Informações',
      paragraphs: [
        '2.1. As informações pessoais e de saúde são utilizadas exclusivamente para os fins para os quais foram fornecidas, como agendamento de consultas, envio de comunicações relevantes sobre saúde, prestação de serviços médicos e atendimento ao cliente.',
        '2.2. Não compartilhamos, vendemos ou alugamos informações pessoais a terceiros sem o consentimento expresso dos usuários, exceto quando exigido por lei ou mediante solicitação judicial.',
      ],
    },
    {
      heading: '3. Proteção de Dados',
      paragraphs: [
        '3.1. Implementamos medidas de segurança físicas, técnicas e organizacionais para proteger as informações pessoais contra acesso não autorizado, uso indevido, alteração ou destruição.',
        '3.2. Todos os funcionários e prestadores de serviços que têm acesso a informações pessoais são obrigados a manter a confidencialidade e segurança dos dados.',
      ],
    },
    {
      heading: '4. Direitos dos Usuários',
      paragraphs: [
        '4.1. Os usuários têm o direito de acessar, corrigir, atualizar ou excluir suas informações pessoais a qualquer momento, mediante solicitação.',
        '4.2. Os usuários podem optar por não receber comunicações de marketing ou newsletters, seguindo as instruções de cancelamento de inscrição incluídas em cada comunicação.',
      ],
    },
    {
      heading: '5. Consentimento',
      paragraphs: [
        'Ao utilizar nosso site, você concorda com a coleta, uso e divulgação de suas informações pessoais de acordo com esta Política de Privacidade.',
      ],
    },
    {
      heading: '6. Alterações nesta Política',
      paragraphs: [
        'Reservamo-nos o direito de atualizar esta Política de Privacidade periodicamente para refletir mudanças em nossas práticas de privacidade. Recomendamos que os usuários revisem esta política regularmente para se manterem informados sobre como protegemos suas informações.',
      ],
    },
    {
      heading: 'Contato',
      paragraphs: [
        'Se você tiver dúvidas ou preocupações sobre esta Política de Privacidade ou sobre o uso de suas informações pessoais, entre em contato conosco através das informações de contato fornecidas em nosso site.',
        'Data de entrada em vigor: 13/05/2024.',
        'Esta Política de Privacidade é regida e interpretada de acordo com as leis brasileiras.',
      ],
    },
  ] as LegalSection[],
  termsSections: [
    {
      paragraphs: [
        'Bem-vindo aos Termos de Uso do site Dr. Vitor Gustavo de Oliveira. Ao acessar ou utilizar nosso site, você concorda com estes termos e condições. Por favor, leia atentamente antes de prosseguir.',
      ],
    },
    {
      heading: '1. Aceitação dos Termos',
      paragraphs: [
        'Ao acessar ou usar nosso site, você concorda em cumprir estes Termos de Uso e todas as leis e regulamentos aplicáveis. Se você não concorda com algum destes termos, por favor, não utilize nosso site.',
      ],
    },
    {
      heading: '2. Uso do Site',
      paragraphs: [
        'O uso do nosso site é destinado apenas para fins informativos e educativos, em conformidade com a Resolução CFM nº 2.336/2023, e não constitui a prestação de serviços médicos ou substituição de consulta presencial. Não nos responsabilizamos pelo uso indevido das informações contidas neste site.',
      ],
    },
    {
      heading: '3. Propriedade Intelectual',
      paragraphs: [
        'Todos os materiais disponíveis em nosso site, incluindo textos, imagens, logotipos, vídeos e gráficos, são protegidos por direitos autorais e são de propriedade exclusiva do Dr. Vitor Gustavo de Oliveira ou de nossos licenciadores.',
      ],
    },
    {
      heading: '4. Responsabilidade do Usuário',
      paragraphs: [
        'Você é responsável por garantir a precisão e atualização das informações pessoais fornecidas. Além disso, você concorda em não usar nosso site para qualquer finalidade ilegal ou não autorizada.',
      ],
    },
    {
      heading: '5. Links para Sites de Terceiros',
      paragraphs: [
        'Nosso site pode conter links para sites de terceiros que não são controlados ou operados por nós. Não nos responsabilizamos pelo conteúdo ou práticas de privacidade desses sites.',
      ],
    },
    {
      heading: '6. Limitação de Responsabilidade',
      paragraphs: [
        'Em nenhuma circunstância o Dr. Vitor Gustavo de Oliveira, funcionários, afiliados ou parceiros serão responsáveis por quaisquer danos diretos, indiretos, incidentais, especiais, consequenciais ou punitivos decorrentes do uso ou incapacidade de usar nosso site.',
      ],
    },
    {
      heading: '7. Alterações nos Termos de Uso',
      paragraphs: [
        'Reservamo-nos o direito de atualizar ou modificar estes Termos de Uso a qualquer momento, sem aviso prévio. Recomendamos que você revise periodicamente esta página para estar ciente de quaisquer alterações.',
      ],
    },
    {
      heading: '8. Jurisdição e Lei Aplicável',
      paragraphs: [
        'Estes Termos de Uso serão regidos e interpretados de acordo com as leis brasileiras. Qualquer disputa decorrente destes termos será submetida à jurisdição exclusiva dos tribunais brasileiros.',
      ],
    },
    {
      heading: 'Contato',
      paragraphs: [
        'Se você tiver dúvidas ou preocupações sobre estes Termos de Uso, entre em contato conosco através das informações fornecidas em nosso site.',
        'Data de entrada em vigor: 30/07/2025.',
      ],
    },
  ] as LegalSection[],
} as const;
