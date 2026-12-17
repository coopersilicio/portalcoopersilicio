import { OfficialMaterialSpec, RoutePath } from '../types';

export const PORTAL_IMAGES = {
  hero: '/src/assets/images/hero_coopersilicio_circular_1797533272900.jpg',
  electronics: '/src/assets/images/solucoes_eletroeletronicos_1797533271692.jpg',
  esg: '/src/assets/images/gestao_esg_corporativo_1797533273524.jpg',
  reparaCafe: '/src/assets/images/repara_cafe_comunidade_1797533273724.jpg',
  educacao: '/src/assets/images/educacao_ambiental_oficina_1797533274209.jpg',
};

export const INSTITUTIONAL_INFO = {
  name: 'Coopersilício',
  fullName:
    'Cooperativa de Trabalho de Profissionais em Reciclagem de Resíduos Eletroeletrônicos',
  city: 'Campinas, SP',
  address: 'Rua Francisco Teodoro, 750 — Vila Industrial, Campinas — SP',
  email: 'contatocoopersilicio@gmail.com',
  whatsappDisplay: '(19) 99140-0855',
  siteLegacyUrl: 'https://sites.google.com/view/coopersilicio/inicio',
};

export interface NavItem {
  label: string;
  path: RoutePath;
}

export const PRIMARY_NAV_ITEMS: NavItem[] = [
  { label: 'Quem Somos', path: '/quem-somos' },
  { label: 'Soluções', path: '/solucoes-ambientais' },
  { label: 'Projetos', path: '/econsciencia-repara-cafe' },
  { label: 'Materiais', path: '/materiais' },
  { label: 'Contato', path: '/contato' },
];

export const ALL_PORTAL_PAGES: {
  group: string;
  items: { label: string; path: RoutePath; description: string }[];
}[] = [
  {
    group: 'Institucional',
    items: [
      {
        label: 'Página Inicial',
        path: '/',
        description: 'Visão geral da atuação da Coopersilício.',
      },
      {
        label: 'Quem Somos',
        path: '/quem-somos',
        description: 'História cooperativa, economia solidária e missão.',
      },
      {
        label: 'Projetos Sociais',
        path: '/projetos-sociais',
        description: 'Inclusão produtiva e geração de trabalho e renda.',
      },
      {
        label: 'Blog e Notícias',
        path: '/blog',
        description: 'Comunicados oficiais e agenda da cooperativa.',
      },
    ],
  },
  {
    group: 'Serviços Ambientais',
    items: [
      {
        label: 'Soluções Ambientais',
        path: '/solucoes-ambientais',
        description: 'Atendimento estruturado para empresas e instituições.',
      },
      {
        label: 'Reciclagem de Eletroeletrônicos',
        path: '/reciclagem-eletroeletronicos',
        description: 'Coleta, triagem, desmontagem e manufatura reversa.',
      },
      {
        label: 'Gestão ESG',
        path: '/gestao-esg',
        description: 'Apoio a metas ambientais, sociais e de governança.',
      },
      {
        label: 'Educação Ambiental',
        path: '/educacao-ambiental',
        description: 'Oficinas, palestras e sensibilização comunitária.',
      },
      {
        label: 'Econsciência e Repara Café',
        path: '/econsciencia-repara-cafe',
        description: 'Cultura do reparo e extensão da vida útil.',
      },
    ],
  },
  {
    group: 'Conteúdo & Governança',
    items: [
      {
        label: 'Materiais Gratuitos',
        path: '/materiais',
        description: 'Guias, cartilhas e checklists para download.',
      },
      {
        label: 'Contato',
        path: '/contato',
        description: 'Canais comerciais, WhatsApp e endereço.',
      },
      {
        label: 'Privacidade e LGPD',
        path: '/lgpd',
        description: 'Política de tratamento de dados e direitos.',
      },
      {
        label: 'Descadastramento',
        path: '/descadastro',
        description: 'Solicite a remoção do seu contato das comunicações.',
      },
    ],
  },
];

export const DEFAULT_OFFICIAL_MATERIALS: OfficialMaterialSpec[] = [
  {
    slug: 'guia-gestao-residuos-eletroeletronicos',
    title: 'Guia de gestão de resíduos eletroeletrônicos',
    subtitle: 'Estrutura de referência para empresas, condomínios e instituições.',
    audience: 'Empresas, gestores de TI e facilities',
    formatLabel: 'Material Institucional · Espaço Oficial',
    summary:
      'Página preparada para disponibilizar o guia oficial da Coopersilício sobre inventário interno, segregação, armazenamento temporário e encaminhamento adequado de equipamentos eletroeletrônicos.',
    topics: [
      'Classificação inicial de ativos eletroeletrônicos inservíveis',
      'Boas práticas de acondicionamento antes da coleta',
      'Fluxo de solicitação de retirada e rastreabilidade documental',
      'Espaço reservado para normas e orientações técnicas oficiais da cooperativa',
    ],
    officialNote:
      'Conteúdo técnico oficial em preparação pela equipe Coopersilício. O link do arquivo definitivo pode ser publicado a qualquer momento no Painel Administrativo.',
    status: 'pending_official_file',
    officialUrl: '',
  },
  {
    slug: 'checklist-esg',
    title: 'Checklist ESG para descarte e economia circular',
    subtitle: 'Verificação prática de alinhamento ambiental e social corporativo.',
    audience: 'Equipes de ESG, sustentabilidade e compras',
    formatLabel: 'Checklist Corporativo · Espaço Oficial',
    summary:
      'Página dedicada ao checklist oficial para organizações avaliarem como a destinação de resíduos eletroeletrônicos junto a cooperativas fortalece pilares ambientais, sociais e de governança.',
    topics: [
      'Mapeamento de pontos de geração de resíduos tecnológicos',
      'Critérios de seleção de parceiros de logística reversa',
      'Integração entre impacto ambiental e inclusão produtiva cooperativa',
      'Espaço reservado para critérios de auditoria e evidências oficiais',
    ],
    officialNote:
      'Checklist oficial reservado para inserção do documento validado pela Coopersilício.',
    status: 'pending_official_file',
    officialUrl: '',
  },
  {
    slug: 'cartilha-economia-circular',
    title: 'Cartilha de economia circular',
    subtitle: 'Conceitos, reparo, reuso e papel das cooperativas de reciclagem.',
    audience: 'Escolas, universidades, parceiros e comunidade',
    formatLabel: 'Cartilha Educativa · Espaço Oficial',
    summary:
      'Landing page preparada para receber a cartilha educativa oficial da Coopersilício sobre extensão da vida útil de dispositivos, cultura do reparo e ciclo circular dos materiais.',
    topics: [
      'Do modelo linear à economia circular aplicada a eletrônicos',
      'Iniciativas comunitárias de reparo e educação ambiental',
      'Papel dos profissionais cooperados na cadeia de valorização',
      'Espaço reservado para referências pedagógicas oficiais',
    ],
    officialNote:
      'Espaço estruturado para publicação da cartilha oficial em PDF pela equipe da cooperativa.',
    status: 'pending_official_file',
    officialUrl: '',
  },
  {
    slug: 'guia-descarte-correto-eletronicos',
    title: 'Guia de descarte correto de eletrônicos',
    subtitle: 'Orientações diretas para cidadãos e pequenos geradores.',
    audience: 'Cidadãos, residências e comércio local',
    formatLabel: 'Guia Prático · Espaço Oficial',
    summary:
      'Página de apresentação para o guia prático de entrega voluntária e descarte consciente de aparelhos domésticos, cabos, periféricos e equipamentos fora de uso.',
    topics: [
      'O que separar antes de entregar seus equipamentos',
      'Cuidados básicos no transporte e armazenamento doméstico',
      'Canais de atendimento e agendamento com a Coopersilício',
      'Espaço reservado para relação oficial de itens aceitos e pontos de entrega',
    ],
    officialNote:
      'Material oficial aguardando inserção do PDF definitivo pela Coopersilício.',
    status: 'pending_official_file',
    officialUrl: '',
  },
];

export const INTEREST_OPTIONS = [
  'Reciclagem de Eletroeletrônicos (Empresa / B2B)',
  'Gestão ESG e Logística Reversa',
  'Descarte de Eletrônicos (Pessoa Física / Condomínio)',
  'Educação Ambiental / Palestras e Oficinas',
  'Econsciência e Repara Café',
  'Projetos Sociais e Parcerias',
  'Recebimento de Materiais Gratuitos',
];

export const PAGE_SEO_META: Record<string, { title: string; description: string }> = {
  '/': {
    title: 'Coopersilício — Reciclagem de Eletroeletrônicos, ESG e Economia Circular',
    description:
      'Cooperativa especializada em reciclagem de eletroeletrônicos, gestão ESG, educação ambiental e projetos de economia circular em Campinas e região.',
  },
  '/quem-somos': {
    title: 'Quem Somos — Coopersilício',
    description:
      'Conheça a Coopersilício, cooperativa de trabalho em reciclagem de resíduos eletroeletrônicos focada em economia circular e inclusão produtiva.',
  },
  '/solucoes-ambientais': {
    title: 'Soluções Ambientais para Empresas — Coopersilício',
    description:
      'Soluções estruturadas de destinação de eletroeletrônicos e atendimento corporativo em sustentabilidade com a Coopersilício.',
  },
  '/reciclagem-eletroeletronicos': {
    title: 'Reciclagem de Eletroeletrônicos — Coopersilício',
    description:
      'Coleta, triagem, desmontagem e manufatura reversa de equipamentos eletroeletrônicos com foco ambiental e social.',
  },
  '/gestao-esg': {
    title: 'Gestão ESG e Economia Circular — Coopersilício',
    description:
      'Conecte as metas ESG da sua empresa à logística reversa e à inclusão produtiva cooperativa.',
  },
  '/educacao-ambiental': {
    title: 'Educação Ambiental — Coopersilício',
    description:
      'Oficinas, palestras e ações educativas sobre consumo consciente e resíduos eletroeletrônicos.',
  },
  '/econsciencia-repara-cafe': {
    title: 'Econsciência e Repara Café — Coopersilício',
    description:
      'Iniciativas comunitárias de reparo colaborativo, extensão da vida útil de equipamentos e economia circular.',
  },
  '/projetos-sociais': {
    title: 'Projetos Sociais e Inclusão Produtiva — Coopersilício',
    description:
      'Trabalho cooperado, capacitação técnica e fortalecimento comunitário na cadeia da reciclagem tecnológica.',
  },
  '/blog': {
    title: 'Blog e Notícias — Coopersilício',
    description:
      'Comunicados oficiais, eventos, oficinas e novidades da Coopersilício.',
  },
  '/materiais': {
    title: 'Materiais Gratuitos — Guias e Checklists Coopersilício',
    description:
      'Acesse guias, cartilhas e checklists gratuitos sobre gestão de resíduos eletroeletrônicos, ESG e economia circular.',
  },
  '/contato': {
    title: 'Contato — Coopersilício',
    description:
      'Entre em contato com a Coopersilício em Campinas por formulário comercial ou WhatsApp.',
  },
  '/lgpd': {
    title: 'Privacidade e LGPD — Coopersilício',
    description:
      'Informações sobre consentimento, tratamento de dados pessoais e direitos do titular na Coopersilício.',
  },
  '/descadastro': {
    title: 'Descadastramento de Comunicações — Coopersilício',
    description:
      'Solicite a remoção do seu e-mail ou WhatsApp das comunicações da Coopersilício conforme a LGPD.',
  },
  '/painel': {
    title: 'Painel de Conversões e Leads — Coopersilício',
    description:
      'Área administrativa para acompanhamento de leads, materiais oficiais, descadastramentos e integração CRM.',
  },
};
