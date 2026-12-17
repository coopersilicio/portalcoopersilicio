import { ArrowRight, Check } from 'lucide-react';
import { LeadCaptureForm } from '../components/LeadCaptureForm';
import { SafeImage } from '../components/SafeImage';
import { INSTITUTIONAL_INFO, PORTAL_IMAGES } from '../data/portalContent';
import { RoutePath } from '../types';

interface PageProps {
  onNavigate: (path: RoutePath) => void;
}

function PageHeader({
  kicker,
  title,
  description,
}: {
  kicker: string;
  title: string;
  description: string;
}) {
  return (
    <section className="bg-slate-50 border-b border-slate-200 py-14 lg:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
        <p className="text-xs font-medium text-emerald-700 mb-3">{kicker}</p>
        <h1
          className="font-bold text-slate-900 tracking-tight leading-[1.12] mb-5"
          style={{ fontSize: 'clamp(2rem, 3.5vw, 3rem)' }}
        >
          {title}
        </h1>
        <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-3xl">
          {description}
        </p>
      </div>
    </section>
  );
}

export function QuemSomosPage({ onNavigate }: PageProps) {
  return (
    <main>
      <PageHeader
        kicker="Institucional · Campinas, SP"
        title="Quem Somos"
        description={`${INSTITUTIONAL_INFO.fullName}, atuando na interseção entre economia circular, tecnologia limpa e trabalho cooperado.`}
      />

      <section className="py-16 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          <div className="lg:col-span-6 space-y-6">
            <h2 className="text-2xl font-bold text-slate-900">
              Economia circular gerida por profissionais cooperados
            </h2>
            <p className="text-base text-slate-600 leading-relaxed">
              A Coopersilício nasceu com o propósito de estruturar o recebimento, a triagem e a
              desmontagem de resíduos eletroeletrônicos em Campinas (SP), transformando um passivo
              ambiental complexo em oportunidade de trabalho digno e qualificado.
            </p>
            <p className="text-base text-slate-600 leading-relaxed">
              Com base técnica consolidada a partir de capacitações especializadas — incluindo
              ações em parceria com o Centro de Tecnologia da Informação Renato Archer (CTI) — a
              cooperativa atua com foco na valorização de componentes, na prevenção à contaminação
              do solo e no fortalecimento da comunidade local.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="p-5 rounded-xl border border-slate-200 bg-slate-50 space-y-1.5">
                <h3 className="text-sm font-semibold text-slate-900">Missão</h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Promover a logística reversa de eletroeletrônicos com inclusão produtiva e
                  educação ambiental.
                </p>
              </div>
              <div className="p-5 rounded-xl border border-slate-200 bg-slate-50 space-y-1.5">
                <h3 className="text-sm font-semibold text-slate-900">Documentação Oficial</h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Espaço preparado para publicação do estatuto, licenças e relatórios oficiais da
                  cooperativa.
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="h-72 sm:h-96 lg:h-full rounded-xl overflow-hidden border border-slate-200">
              <SafeImage
                src={PORTAL_IMAGES.hero}
                alt="Equipe cooperativa trabalhando na triagem de eletroeletrônicos"
                fallbackTitle="Sede Coopersilício Campinas"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-slate-50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-10">
            <LeadCaptureForm
              mode="quick"
              sourceSlug="quem-somos"
              title="Converse com a direção da Coopersilício"
              subtitle="Tem interesse em parcerias institucionais, visitas técnicas ou apoio a projetos cooperativos?"
              submitLabel="Enviar contato institucional"
              onNavigate={onNavigate}
            />
          </div>
        </div>
      </section>
    </main>
  );
}

export function SolucoesAmbientaisPage({ onNavigate }: PageProps) {
  const pillars = [
    {
      title: '01. Diagnóstico e Alinhamento Inicial',
      text: 'Levantamento dos tipos de equipamentos inservíveis gerados pela empresa, condomínio ou órgão público.',
    },
    {
      title: '02. Coleta ou Recebimento Programado',
      text: 'Organização logística adequada para retirada em lote ou entrega voluntária na unidade de Campinas.',
    },
    {
      title: '03. Manufatura Reversa e Triagem',
      text: 'Separação criteriosa de metais, placas, plásticos e componentes para encaminhamento responsável.',
    },
    {
      title: '04. Espaço para Comprovação Documental',
      text: 'Fluxo preparado para emissão e arquivamento dos documentos oficiais exigidos pelo cliente.',
    },
  ];

  return (
    <main>
      <PageHeader
        kicker="Atendimento B2B e Institucional"
        title="Soluções Ambientais"
        description="Estruturamos processos de destinação de eletroeletrônicos para empresas, instituições de ensino, condomínios e eventos corporativos."
      />

      <section className="py-16 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-14">
            {pillars.map((p) => (
              <div key={p.title} className="p-6 rounded-xl border border-slate-200 bg-slate-50 space-y-2.5">
                <h2 className="text-base font-semibold text-slate-900">{p.title}</h2>
                <p className="text-sm text-slate-600 leading-relaxed">{p.text}</p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5 space-y-5">
              <h2 className="text-2xl font-bold text-slate-900">
                Cadastro de empresas interessadas em soluções ambientais
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Informe os dados da sua organização para receber uma avaliação de atendimento e
                alinhar o cronograma de coleta ou parceria contínua.
              </p>
              <div className="pt-2 space-y-2">
                <button
                  type="button"
                  onClick={() => onNavigate('/reciclagem-eletroeletronicos')}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-sky-800 hover:text-emerald-700"
                >
                  Ver detalhes técnicos de reciclagem
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-7 bg-slate-50 border border-slate-200 rounded-xl p-6 sm:p-10">
              <LeadCaptureForm
                mode="b2b"
                sourceSlug="solucoes-ambientais-b2b"
                defaultInterest="Reciclagem de Eletroeletrônicos (Empresa / B2B)"
                title="Cadastro Empresarial"
                subtitle="Preencha os dados para atendimento comercial dedicado."
                submitLabel="Solicitar atendimento empresarial"
                onNavigate={onNavigate}
              />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export function ReciclagemPage({ onNavigate }: PageProps) {
  const categories = [
    {
      group: 'Informática e Escritório',
      items: 'Computadores, notebooks, servidores, monitores, teclados, mouses e impressoras.',
    },
    {
      group: 'Telecomunicações e Conectividade',
      items: 'Roteadores, switches, aparelhos telefônicos, centrais e cabos diversos.',
    },
    {
      group: 'Eletroportáteis e Uso Doméstico',
      items: 'Pequenos eletrodomésticos, fontes, carregadores e equipamentos fora de uso.',
    },
    {
      group: 'Espaço para Lista Oficial Completa',
      items: 'Área reservada para inserção da tabela oficial de itens aceitos e restrições da Coopersilício.',
    },
  ];

  return (
    <main>
      <PageHeader
        kicker="Logística Reversa · Manufatura Reversa"
        title="Reciclagem de Eletroeletrônicos"
        description="Da coleta à desmontagem criteriosa: conheça como os equipamentos eletroeletrônicos retornam ao ciclo produtivo com responsabilidade socioambiental."
      />

      <section className="py-16 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          <div className="lg:col-span-6">
            <div className="h-72 sm:h-96 lg:h-full rounded-xl overflow-hidden border border-slate-200">
              <SafeImage
                src={PORTAL_IMAGES.electronics}
                alt="Bancada de desmontagem de eletroeletrônicos na Coopersilício"
                fallbackTitle="Desmontagem Técnica"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-6 space-y-6">
            <h2 className="text-2xl font-bold text-slate-900">
              Categorias atendidas e espaço para lista oficial
            </h2>
            <div className="space-y-4">
              {categories.map((cat) => (
                <div key={cat.group} className="p-5 rounded-xl border border-slate-200 bg-slate-50">
                  <h3 className="text-sm font-semibold text-slate-900 mb-1">{cat.group}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{cat.items}</p>
                </div>
              ))}
            </div>
            <div className="pt-2">
              <button
                type="button"
                onClick={() => onNavigate('/materiais/guia-descarte-correto-eletronicos')}
                className="inline-flex items-center gap-2 text-sm font-medium text-emerald-700 hover:text-emerald-800"
              >
                Acessar Guia de descarte correto de eletrônicos
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-slate-50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 bg-white border border-slate-200 rounded-xl p-6 sm:p-10">
          <LeadCaptureForm
            mode="quick"
            sourceSlug="reciclagem-eletroeletronicos"
            defaultInterest="Descarte de Eletrônicos (Pessoa Física / Condomínio)"
            title="Agendar entrega ou consultar recebimento"
            subtitle="Informe o tipo de equipamento e sua região para orientarmos o melhor ponto ou coleta."
            submitLabel="Consultar recebimento"
            onNavigate={onNavigate}
          />
        </div>
      </section>
    </main>
  );
}

export function GestaoEsgPage({ onNavigate }: PageProps) {
  const esgItems = [
    'E (Ambiental): Desvio de resíduos eletroeletrônicos de aterros e mitigação de riscos de metais pesados.',
    'S (Social): Geração de trabalho, renda e capacitação técnica para profissionais cooperados.',
    'G (Governança): Rastreabilidade do encaminhamento e alinhamento a políticas internas de compliance.',
  ];

  return (
    <main>
      <PageHeader
        kicker="Sustentabilidade Corporativa"
        title="Gestão ESG e Economia Circular"
        description="Integre a destinação de resíduos tecnológicos à estratégia ESG da sua organização por meio de parceria direta com uma cooperativa especializada."
      />

      <section className="py-16 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          <div className="lg:col-span-6 space-y-6">
            <h2 className="text-2xl font-bold text-slate-900">
              Como a parceria com a Coopersilício apoia pilares ESG
            </h2>
            <ul className="space-y-4">
              {esgItems.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 p-4 rounded-xl border border-slate-200 bg-slate-50 text-sm text-slate-700 leading-relaxed"
                >
                  <Check className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="pt-2">
              <button
                type="button"
                onClick={() => onNavigate('/materiais/checklist-esg')}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-sky-900 bg-sky-50 border border-sky-200 rounded-lg hover:bg-sky-100 transition-colors"
              >
                Acessar Checklist ESG Gratuito
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="h-72 sm:h-96 lg:h-full rounded-xl overflow-hidden border border-slate-200">
              <SafeImage
                src={PORTAL_IMAGES.esg}
                alt="Ambiente corporativo sustentável e alinhamento ESG"
                fallbackTitle="Gestão ESG Coopersilício"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-slate-50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 bg-white border border-slate-200 rounded-xl p-6 sm:p-10">
          <LeadCaptureForm
            mode="b2b"
            sourceSlug="gestao-esg"
            defaultInterest="Gestão ESG e Logística Reversa"
            title="Solicitar proposta ESG para sua empresa"
            subtitle="Nossa equipe retorna com os próximos passos para parcerias corporativas e relatórios."
            submitLabel="Solicitar proposta ESG"
            onNavigate={onNavigate}
          />
        </div>
      </section>
    </main>
  );
}

export function EducacaoAmbientalPage({ onNavigate }: PageProps) {
  return (
    <main>
      <PageHeader
        kicker="Conscientização e Formação"
        title="Educação Ambiental"
        description="Ações educativas, palestras e oficinas voltadas a escolas, universidades, empresas e comunidades sobre consumo consciente e economia circular."
      />

      <section className="py-16 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          <div className="lg:col-span-6">
            <div className="h-72 sm:h-96 lg:h-full rounded-xl overflow-hidden border border-slate-200">
              <SafeImage
                src={PORTAL_IMAGES.educacao}
                alt="Atividade prática de educação ambiental sobre componentes eletrônicos"
                fallbackTitle="Educação Ambiental"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
          <div className="lg:col-span-6 space-y-6">
            <h2 className="text-2xl font-bold text-slate-900">
              Formatos preparados para sua instituição
            </h2>
            <div className="space-y-4">
              <div className="p-5 rounded-xl border border-slate-200 bg-slate-50">
                <h3 className="text-sm font-semibold text-slate-900 mb-1">
                  Palestras e Semanas do Meio Ambiente / SIPAT
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Encontros presenciais ou on-line para equipes corporativas e estudantes sobre o
                  ciclo de vida dos eletrônicos.
                </p>
              </div>
              <div className="p-5 rounded-xl border border-slate-200 bg-slate-50">
                <h3 className="text-sm font-semibold text-slate-900 mb-1">
                  Campanhas de Coleta Educativa
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Mobilização interna em condomínios, escolas e empresas combinada à entrega
                  consciente de equipamentos.
                </p>
              </div>
              <div className="p-5 rounded-xl border border-slate-200 bg-slate-50">
                <h3 className="text-sm font-semibold text-slate-900 mb-1">
                  Espaço para Conteúdo Pedagógico Oficial
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Conectado diretamente à Cartilha de economia circular para distribuição aos
                  participantes.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/materiais/cartilha-economia-circular')}
              className="inline-flex items-center gap-2 text-sm font-medium text-emerald-700 hover:text-emerald-800"
            >
              Conhecer a Cartilha de economia circular
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>

      <section className="py-16 bg-slate-50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 bg-white border border-slate-200 rounded-xl p-6 sm:p-10">
          <LeadCaptureForm
            mode="contact"
            sourceSlug="educacao-ambiental"
            defaultInterest="Educação Ambiental / Palestras e Oficinas"
            title="Solicitar palestra ou oficina educativa"
            subtitle="Conte sobre sua escola, empresa ou comunidade para alinharmos agenda e formato."
            submitLabel="Solicitar agendamento"
            onNavigate={onNavigate}
          />
        </div>
      </section>
    </main>
  );
}

export function EconscienciaReparaCafePage({ onNavigate }: PageProps) {
  return (
    <main>
      <PageHeader
        kicker="Projetos Especiais · Cultura do Reparo"
        title="Econsciência e Repara Café"
        description="Iniciativas que estimulam a consciência ecológica, o reparo colaborativo e o prolongamento da vida útil de aparelhos eletrônicos."
      />

      <section className="py-16 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          <div className="lg:col-span-6 space-y-6">
            <div className="p-6 rounded-xl border border-slate-200 bg-slate-50 space-y-2.5">
              <p className="text-xs font-medium text-emerald-700">Projeto Econsciência</p>
              <h2 className="text-xl font-semibold text-slate-900">
                Consumo responsável e sensibilização socioambiental
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                O programa Econsciência reúne ações educativas, conteúdo informativo e mobilização
                cidadã para aproximar a comunidade dos princípios da economia circular. Espaço
                preparado para inserção da agenda e materiais oficiais do projeto.
              </p>
            </div>

            <div className="p-6 rounded-xl border border-slate-200 bg-slate-50 space-y-2.5">
              <p className="text-xs font-medium text-sky-800">Movimento Repara Café</p>
              <h2 className="text-xl font-semibold text-slate-900">
                Reparo comunitário antes do descarte
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                Inspirado na cultura global de Repair Cafés, o encontro aproxima reparadores,
                voluntários e moradores para diagnosticar e recuperar pequenos aparelhos, reduzindo a
                geração prematura de resíduos e compartilhando conhecimento técnico.
              </p>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="h-72 sm:h-96 lg:h-full rounded-xl overflow-hidden border border-slate-200">
              <SafeImage
                src={PORTAL_IMAGES.reparaCafe}
                alt="Encontro colaborativo de reparo comunitário no Repara Café"
                fallbackTitle="Repara Café Coopersilício"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-slate-50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 bg-white border border-slate-200 rounded-xl p-6 sm:p-10">
          <LeadCaptureForm
            mode="quick"
            sourceSlug="econsciencia-repara-cafe"
            defaultInterest="Econsciência e Repara Café"
            title="Participe, apoie ou receba a agenda dos encontros"
            subtitle="Cadastre-se como interessado, reparador voluntário ou espaço parceiro para edições do Repara Café e ações do Econsciência."
            submitLabel="Quero participar"
            onNavigate={onNavigate}
          />
        </div>
      </section>
    </main>
  );
}

export function ProjetosSociaisPage({ onNavigate }: PageProps) {
  return (
    <main>
      <PageHeader
        kicker="Impacto Social · Economia Solidária"
        title="Projetos Sociais"
        description="A reciclagem tecnológica na Coopersilício tem as pessoas no centro: inclusão produtiva, capacitação contínua e fortalecimento comunitário."
      />

      <section className="py-16 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-7 rounded-xl border border-slate-200 bg-slate-50 space-y-2.5">
            <h2 className="text-lg font-semibold text-slate-900">Trabalho Cooperado e Renda</h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Estruturação de oportunidades de trabalho autogestionado na cadeia de valorização de
              resíduos eletroeletrônicos.
            </p>
          </div>
          <div className="p-7 rounded-xl border border-slate-200 bg-slate-50 space-y-2.5">
            <h2 className="text-lg font-semibold text-slate-900">Capacitação Técnica</h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Formação em boas práticas de desmontagem segura, identificação de componentes e gestão
              cooperativa.
            </p>
          </div>
          <div className="p-7 rounded-xl border border-slate-200 bg-slate-50 space-y-2.5">
            <h2 className="text-lg font-semibold text-slate-900">Espaço para Editais e Parceiros</h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Área reservada para apresentação de projetos sociais vigentes, apoiadores oficiais e
              prestações de contas.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 bg-slate-50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 bg-white border border-slate-200 rounded-xl p-6 sm:p-10">
          <LeadCaptureForm
            mode="contact"
            sourceSlug="projetos-sociais"
            defaultInterest="Projetos Sociais e Parcerias"
            title="Apoie os projetos sociais da Coopersilício"
            subtitle="Empresas, fundações e voluntários podem entrar em contato para construir parcerias de impacto."
            submitLabel="Propor parceria social"
            onNavigate={onNavigate}
          />
        </div>
      </section>
    </main>
  );
}
