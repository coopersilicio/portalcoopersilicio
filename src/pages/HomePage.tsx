import { ArrowRight, Building2, BookOpen, Cpu, Leaf, Users } from 'lucide-react';
import { LeadCaptureForm } from '../components/LeadCaptureForm';
import { SafeImage } from '../components/SafeImage';
import { INSTITUTIONAL_INFO, PORTAL_IMAGES } from '../data/portalContent';
import { buildWhatsAppUrl, trackConversionEvent } from '../services/leadService';
import { OfficialMaterialSpec, RoutePath } from '../types';

interface HomePageProps {
  materials: OfficialMaterialSpec[];
  onNavigate: (path: RoutePath) => void;
}

export function HomePage({ materials, onNavigate }: HomePageProps) {
  const whatsappUrl = buildWhatsAppUrl(
    'Olá, Coopersilício! Gostaria de solicitar atendimento para reciclagem de eletroeletrônicos ou soluções ESG.'
  );

  return (
    <main>
      {/* 1. Hero Section */}
      <section className="border-b border-slate-200 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-7 flex flex-col justify-between space-y-8">
              <div className="space-y-6">
                <p className="text-xs font-medium text-sky-800 tracking-wide">
                  {INSTITUTIONAL_INFO.city} · Economia Circular · Inclusão Produtiva
                </p>
                <h1
                  className="font-bold text-slate-900 tracking-tight leading-[1.1]"
                  style={{ fontSize: 'clamp(2.25rem, 4vw, 3.5rem)' }}
                >
                  Reciclagem de eletroeletrônicos com rigor técnico e impacto social
                </h1>
                <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
                  A Coopersilício conecta empresas, instituições e cidadãos à logística reversa de
                  equipamentos eletroeletrônicos, fortalecendo metas ESG e o trabalho cooperado em
                  Campinas e região.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate('/solucoes-ambientais')}
                  className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-medium text-white bg-emerald-700 rounded-lg hover:bg-emerald-800 transition-colors duration-150 whitespace-nowrap"
                >
                  Solicitar Atendimento Ambiental
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <a
                  href="/materiais"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/materiais');
                  }}
                  className="inline-flex items-center gap-1.5 px-4 py-3 text-sm font-medium text-slate-700 hover:text-emerald-700 transition-colors whitespace-nowrap"
                >
                  Acessar materiais gratuitos
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="h-72 sm:h-96 lg:h-full w-full rounded-xl overflow-hidden border border-slate-200 bg-slate-100">
                <SafeImage
                  src={PORTAL_IMAGES.hero}
                  alt="Operação de desmontagem e triagem organizada de resíduos eletroeletrônicos na Coopersilício"
                  fallbackTitle="Coopersilício · Manufatura Reversa"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* 4-Column Anchor Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-12 pt-10 border-t border-slate-200">
            <div className="space-y-1.5">
              <div className="flex items-center gap-2 text-sky-900 font-semibold text-sm">
                <Cpu className="w-4 h-4 text-emerald-700 shrink-0" aria-hidden="true" />
                <span>Manufatura Reversa</span>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">
                Coleta, triagem e desmontagem técnica de equipamentos eletroeletrônicos.
              </p>
            </div>
            <div className="space-y-1.5">
              <div className="flex items-center gap-2 text-sky-900 font-semibold text-sm">
                <Building2 className="w-4 h-4 text-emerald-700 shrink-0" aria-hidden="true" />
                <span>Conformidade ESG</span>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">
                Atendimento corporativo para metas ambientais, sociais e de governança.
              </p>
            </div>
            <div className="space-y-1.5">
              <div className="flex items-center gap-2 text-sky-900 font-semibold text-sm">
                <BookOpen className="w-4 h-4 text-emerald-700 shrink-0" aria-hidden="true" />
                <span>Educação Ambiental</span>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">
                Oficinas, palestras e ações comunitárias com foco em economia circular.
              </p>
            </div>
            <div className="space-y-1.5">
              <div className="flex items-center gap-2 text-sky-900 font-semibold text-sm">
                <Users className="w-4 h-4 text-emerald-700 shrink-0" aria-hidden="true" />
                <span>Inclusão Produtiva</span>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">
                Cooperativa de trabalho estruturada com capacitação e impacto social local.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Asymmetric Bento Grid: Soluções & Projetos */}
      <section className="py-16 lg:py-24 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12 space-y-3">
            <p className="text-xs font-medium text-emerald-700">Frentes de Atuação</p>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
              Soluções integradas para destinação de eletrônicos e cultura circular
            </h2>
            <p className="text-base text-slate-600 leading-relaxed">
              Conheça nossas frentes operacionais e socioambientais desenhadas para empresas,
              escolas, condomínios e comunidade.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* 01. Reciclagem de Eletroeletrônicos (col-span-2) */}
            <article className="lg:col-span-2 bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col sm:flex-row">
              <div className="sm:w-1/2 h-56 sm:h-auto bg-slate-100">
                <SafeImage
                  src={PORTAL_IMAGES.electronics}
                  alt="Técnicos realizando desmontagem de placas e hardware eletrônico"
                  fallbackTitle="Reciclagem de Eletroeletrônicos"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="sm:w-1/2 p-7 flex flex-col justify-between space-y-5">
                <div className="space-y-3">
                  <p className="text-xs font-medium text-slate-500">
                    Serviço Operacional · Empresas e Cidadãos
                  </p>
                  <h3 className="text-xl font-semibold text-slate-900">
                    01. Reciclagem de Eletroeletrônicos
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    Recebimento, triagem e manufatura reversa de computadores, periféricos,
                    telecomunicações e eletroportáteis, evitando o descarte irregular em aterros.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate('/reciclagem-eletroeletronicos')}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-emerald-700 hover:text-emerald-800 self-start"
                >
                  Ver fluxo de reciclagem
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </article>

            {/* 02. Gestão ESG */}
            <article className="bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col">
              <div className="h-48 bg-slate-100">
                <SafeImage
                  src={PORTAL_IMAGES.esg}
                  alt="Reunião corporativa sobre sustentabilidade e gestão ESG"
                  fallbackTitle="Gestão ESG"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-7 flex-1 flex flex-col justify-between space-y-5">
                <div className="space-y-3">
                  <p className="text-xs font-medium text-slate-500">Atendimento B2B · Governança</p>
                  <h3 className="text-xl font-semibold text-slate-900">02. Gestão ESG</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    Alinhamento da destinação de ativos de TI e resíduos tecnológicos às metas
                    ambientais e sociais da sua empresa.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate('/gestao-esg')}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-emerald-700 hover:text-emerald-800 self-start"
                >
                  Conhecer soluções ESG
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </article>

            {/* 03. Educação Ambiental */}
            <article className="bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col">
              <div className="h-48 bg-slate-100">
                <SafeImage
                  src={PORTAL_IMAGES.educacao}
                  alt="Oficina educativa de economia circular e componentes eletrônicos"
                  fallbackTitle="Educação Ambiental"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-7 flex-1 flex flex-col justify-between space-y-5">
                <div className="space-y-3">
                  <p className="text-xs font-medium text-slate-500">
                    Escolas · Empresas · Comunidade
                  </p>
                  <h3 className="text-xl font-semibold text-slate-900">03. Educação Ambiental</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    Palestras, oficinas práticas e sensibilização sobre consumo consciente e
                    impactos dos resíduos eletroeletrônicos.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate('/educacao-ambiental')}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-emerald-700 hover:text-emerald-800 self-start"
                >
                  Agendar atividade educativa
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </article>

            {/* 04. Econsciência e Repara Café (col-span-2) */}
            <article className="lg:col-span-2 bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col sm:flex-row">
              <div className="sm:w-1/2 h-56 sm:h-auto bg-slate-100">
                <SafeImage
                  src={PORTAL_IMAGES.reparaCafe}
                  alt="Participantes do Repara Café reparando equipamentos eletrônicos em comunidade"
                  fallbackTitle="Econsciência e Repara Café"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="sm:w-1/2 p-7 flex flex-col justify-between space-y-5">
                <div className="space-y-3">
                  <p className="text-xs font-medium text-slate-500">
                    Projetos Comunitários · Cultura do Reparo
                  </p>
                  <h3 className="text-xl font-semibold text-slate-900">
                    04. Econsciência e Repara Café
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    Iniciativas que promovem o reparo colaborativo, a extensão da vida útil de
                    aparelhos e o engajamento comunitário antes do descarte definitivo.
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-5">
                  <button
                    type="button"
                    onClick={() => onNavigate('/econsciencia-repara-cafe')}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-emerald-700 hover:text-emerald-800"
                  >
                    Conhecer os projetos
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('/projetos-sociais')}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-sky-800 hover:text-sky-900"
                  >
                    Projetos Sociais
                  </button>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* 3. Institutional Transparency & Official Data Readiness */}
      <section className="py-16 lg:py-20 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5 space-y-4">
              <p className="text-xs font-medium text-sky-800">Base Cooperativa e Transparência</p>
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
                Estrutura preparada para dados oficiais e parcerias institucionais
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Com sede em Campinas (SP) e capacitação técnica construída em parceria com
                instituições de pesquisa como o CTI Renato Archer, a Coopersilício mantém espaços
                dedicados para publicação de relatórios oficiais, certidões e indicadores auditados.
              </p>
              <button
                type="button"
                onClick={() => onNavigate('/quem-somos')}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-emerald-700 hover:text-emerald-800 pt-1"
              >
                Conhecer a história da Coopersilício
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="p-6 rounded-xl border border-slate-200 bg-slate-50 space-y-2">
                <p className="text-xs font-medium text-slate-500">Localização Operacional</p>
                <p className="text-lg font-semibold text-slate-900">Campinas e Região, SP</p>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {INSTITUTIONAL_INFO.address}
                </p>
              </div>
              <div className="p-6 rounded-xl border border-slate-200 bg-slate-50 space-y-2">
                <p className="text-xs font-medium text-slate-500">Modelo de Governança</p>
                <p className="text-lg font-semibold text-slate-900">Cooperativa de Trabalho</p>
                <p className="text-sm text-slate-600 leading-relaxed">
                  União de profissionais especializados em triagem e reciclagem de eletroeletrônicos.
                </p>
              </div>
              <div className="p-6 rounded-xl border border-slate-200 bg-slate-50 space-y-2">
                <p className="text-xs font-medium text-slate-500">Indicadores Ambientais</p>
                <p className="text-lg font-semibold text-slate-900">Espaço para Dados Oficiais</p>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Área reservada para inserção dos volumes reciclados e balanços oficiais validados
                  pela cooperativa.
                </p>
              </div>
              <div className="p-6 rounded-xl border border-slate-200 bg-slate-50 space-y-2">
                <p className="text-xs font-medium text-slate-500">Documentação Corporativa</p>
                <p className="text-lg font-semibold text-slate-900">Espaço para Certificados</p>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Estrutura pronta para disponibilizar modelos de comprovação de destinação e
                  materiais técnicos oficiais.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Materiais Gratuitos (Iscas Digitais) */}
      <section className="py-16 lg:py-24 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div className="space-y-2 max-w-2xl">
              <p className="text-xs font-medium text-emerald-700">Biblioteca Educativa e Corporativa</p>
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
                Materiais gratuitos sobre resíduos eletroeletrônicos e ESG
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/materiais')}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-sky-800 hover:text-emerald-700 whitespace-nowrap"
            >
              Ver todos os materiais
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {materials.map((item) => (
              <div
                key={item.slug}
                className="bg-white border border-slate-200 rounded-xl p-7 flex flex-col justify-between space-y-5"
              >
                <div className="space-y-2.5">
                  <p className="text-xs font-medium text-slate-500">
                    {item.audience} ·{' '}
                    {item.status === 'published' && item.officialUrl
                      ? 'Material oficial disponível'
                      : 'Espaço oficial preparado'}
                  </p>
                  <h3 className="text-lg font-semibold text-slate-900">{item.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{item.summary}</p>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate(`/materiais/${item.slug}`)}
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-sky-900 bg-sky-50 border border-sky-200 rounded-lg hover:bg-sky-100 transition-colors self-start"
                >
                  Acessar página do material
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Dual Lead Capture & Newsletter */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-7 bg-slate-50 border border-slate-200 rounded-xl p-6 sm:p-10">
              <LeadCaptureForm
                mode="quick"
                sourceSlug="home-atendimento"
                title="Solicite contato comercial ou agende uma coleta"
                subtitle="Preencha os dados essenciais para que a equipe da Coopersilício retorne pelo canal mais ágil."
                submitLabel="Solicitar atendimento"
                onNavigate={onNavigate}
              />
            </div>

            <div className="lg:col-span-5 space-y-6">
              <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8">
                <LeadCaptureForm
                  mode="newsletter"
                  sourceSlug="home-newsletter"
                  title="Receba novidades da Coopersilício"
                  subtitle="Cadastre seu e-mail para acompanhar datas do Repara Café, novos materiais oficiais e ações de educação ambiental."
                  submitLabel="Inscrever-se nas novidades"
                  onNavigate={onNavigate}
                />
              </div>

              <div className="bg-slate-900 text-white rounded-xl p-6 sm:p-8 space-y-4">
                <div className="flex items-center gap-2 text-emerald-400 text-sm font-medium">
                  <Leaf className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Atendimento Direto</span>
                </div>
                <h3 className="text-lg font-semibold">Prefere conversar agora pelo WhatsApp?</h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  Fale diretamente com nossa equipe em Campinas pelo número{' '}
                  {INSTITUTIONAL_INFO.whatsappDisplay}.
                </p>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    void trackConversionEvent('whatsapp_click', '/', 'home-cta-whatsapp')
                  }
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium bg-emerald-600 text-white rounded-lg hover:bg-emerald-500 transition-colors"
                >
                  Iniciar conversa no WhatsApp
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
