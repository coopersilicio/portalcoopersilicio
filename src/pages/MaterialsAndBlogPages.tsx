import { useState } from 'react';
import { ArrowLeft, ArrowRight, BookOpen, Check, FileText } from 'lucide-react';
import { LeadCaptureForm } from '../components/LeadCaptureForm';
import { BlogPostRecord, OfficialMaterialSpec, RoutePath } from '../types';

export function MateriaisPage({
  materials,
  onNavigate,
}: {
  materials: OfficialMaterialSpec[];
  onNavigate: (path: RoutePath) => void;
}) {
  return (
    <main>
      <section className="bg-slate-50 border-b border-slate-200 py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
          <p className="text-xs font-medium text-emerald-700 mb-3">
            Iscas Digitais · Educação e Governança
          </p>
          <h1
            className="font-bold text-slate-900 tracking-tight leading-[1.12] mb-5"
            style={{ fontSize: 'clamp(2rem, 3.5vw, 3rem)' }}
          >
            Materiais Gratuitos
          </h1>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-3xl">
            Guias, cartilhas e checklists estruturados pela Coopersilício para apoiar empresas,
            instituições e cidadãos na gestão de resíduos eletroeletrônicos e economia circular.
          </p>
        </div>
      </section>

      <section className="py-16 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-8">
          {materials.map((material) => (
            <article
              key={material.slug}
              className="border border-slate-200 rounded-xl p-8 bg-slate-50 flex flex-col justify-between space-y-6"
            >
              <div className="space-y-3">
                <p className="text-xs font-medium text-slate-500">
                  {material.formatLabel} · {material.audience}
                </p>
                <h2 className="text-xl font-bold text-slate-900">{material.title}</h2>
                <p className="text-sm text-slate-600 leading-relaxed">{material.summary}</p>
                <ul className="space-y-2 pt-2">
                  {material.topics.slice(0, 3).map((topic) => (
                    <li
                      key={topic}
                      className="flex items-start gap-2 text-xs text-slate-700 leading-relaxed"
                    >
                      <Check className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{topic}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-slate-200">
                <span className="text-xs text-slate-500">
                  {material.status === 'published' && material.officialUrl
                    ? 'Arquivo oficial disponível'
                    : 'Espaço pronto para arquivo oficial'}
                </span>
                <button
                  type="button"
                  onClick={() => onNavigate(`/materiais/${material.slug}`)}
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-white bg-emerald-700 rounded-lg hover:bg-emerald-800 transition-colors"
                >
                  Acessar material
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}

export function MaterialLandingPage({
  material,
  onNavigate,
}: {
  material: OfficialMaterialSpec;
  onNavigate: (path: RoutePath) => void;
}) {
  return (
    <main>
      <section className="bg-slate-50 border-b border-slate-200 py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <button
            type="button"
            onClick={() => onNavigate('/materiais')}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-slate-900 mb-6"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            Voltar para todos os materiais
          </button>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-6 space-y-6">
              <p className="text-xs font-medium text-emerald-700">
                {material.formatLabel} · {material.audience}
              </p>
              <h1
                className="font-bold text-slate-900 tracking-tight leading-[1.12]"
                style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.75rem)' }}
              >
                {material.title}
              </h1>
              <p className="text-base text-slate-600 leading-relaxed">{material.subtitle}</p>
              <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                {material.summary}
              </p>

              <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
                <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
                  <FileText className="w-4 h-4 text-sky-800" aria-hidden="true" />
                  <span>Estrutura prevista para o material oficial</span>
                </div>
                <ul className="space-y-2.5">
                  {material.topics.map((topic) => (
                    <li
                      key={topic}
                      className="flex items-start gap-2.5 text-sm text-slate-600 leading-relaxed"
                    >
                      <Check
                        className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{topic}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-4 rounded-xl border border-sky-200 bg-sky-50 text-xs text-sky-950 leading-relaxed">
                {material.status === 'published' && material.officialUrl
                  ? 'O arquivo oficial deste material já está publicado. Preencha o formulário ao lado para liberar o link de download imediato.'
                  : material.officialNote}
              </div>
            </div>

            <div className="lg:col-span-6 bg-white border border-slate-200 rounded-xl p-6 sm:p-10">
              <LeadCaptureForm
                mode="material"
                sourceSlug={material.slug}
                defaultInterest={`Material: ${material.title}`}
                title={
                  material.status === 'published' && material.officialUrl
                    ? 'Preencha para baixar gratuitamente'
                    : 'Cadastre-se para receber o material oficial'
                }
                subtitle="Seu contato é protegido pela LGPD e utilizado apenas para envio do material e comunicações solicitadas."
                submitLabel={
                  material.status === 'published' && material.officialUrl
                    ? 'Liberar download gratuito'
                    : 'Solicitar material oficial'
                }
                officialMaterialUrl={material.officialUrl}
                materialTitle={material.title}
                onNavigate={onNavigate}
              />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export function BlogPage({
  posts,
  loading,
  onNavigate,
}: {
  posts: BlogPostRecord[];
  loading: boolean;
  onNavigate: (path: RoutePath) => void;
}) {
  const [selectedCategory, setSelectedCategory] = useState<string>('Todas');
  const [activePost, setActivePost] = useState<BlogPostRecord | null>(null);

  const categories = ['Todas', ...Array.from(new Set(posts.map((p) => p.category)))];
  const visiblePosts =
    selectedCategory === 'Todas'
      ? posts
      : posts.filter((p) => p.category === selectedCategory);

  return (
    <main>
      <section className="bg-slate-50 border-b border-slate-200 py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
          <p className="text-xs font-medium text-emerald-700 mb-3">
            Comunicação Oficial · Notícias e Artigos
          </p>
          <h1
            className="font-bold text-slate-900 tracking-tight leading-[1.12] mb-5"
            style={{ fontSize: 'clamp(2rem, 3.5vw, 3rem)' }}
          >
            Blog e Notícias
          </h1>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-3xl">
            Espaço editorial para comunicados oficiais da Coopersilício, datas do Repara Café,
            campanhas de coleta e conteúdos sobre economia circular.
          </p>
        </div>
      </section>

      <section className="py-16 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {activePost ? (
            <article className="max-w-3xl space-y-6">
              <button
                type="button"
                onClick={() => setActivePost(null)}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-slate-900"
              >
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                Voltar para lista de notícias
              </button>
              <div className="space-y-2">
                <p className="text-xs font-medium text-slate-500">
                  {activePost.category}
                  {activePost.publishedAtLabel ? ` · ${activePost.publishedAtLabel}` : ''}
                </p>
                <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
                  {activePost.title}
                </h2>
              </div>
              <div className="prose prose-slate max-w-none text-base text-slate-700 leading-relaxed whitespace-pre-line border-t border-slate-200 pt-6">
                {activePost.content || activePost.excerpt}
              </div>
            </article>
          ) : loading ? (
            <div className="p-10 border border-slate-200 rounded-xl bg-slate-50 text-sm text-slate-600">
              Carregando publicações oficiais...
            </div>
          ) : posts.length === 0 ? (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-7 p-8 border border-slate-200 rounded-xl bg-slate-50 space-y-4">
                <div className="flex items-center gap-2 text-sky-900 font-semibold text-base">
                  <BookOpen className="w-5 h-5 text-emerald-700" aria-hidden="true" />
                  <span>Área editorial pronta para publicações oficiais</span>
                </div>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Não inventamos notícias ou releases fictícios. Esta seção exibe automaticamente os
                  comunicados e artigos publicados pela equipe da Coopersilício no Painel
                  Administrativo.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                  <div className="p-4 rounded-lg bg-white border border-slate-200">
                    <p className="text-xs font-medium text-slate-500 mb-1">Editoria 01</p>
                    <p className="text-sm font-semibold text-slate-900">Agenda Repara Café</p>
                  </div>
                  <div className="p-4 rounded-lg bg-white border border-slate-200">
                    <p className="text-xs font-medium text-slate-500 mb-1">Editoria 02</p>
                    <p className="text-sm font-semibold text-slate-900">Educação e ESG</p>
                  </div>
                  <div className="p-4 rounded-lg bg-white border border-slate-200">
                    <p className="text-xs font-medium text-slate-500 mb-1">Editoria 03</p>
                    <p className="text-sm font-semibold text-slate-900">Notas Institucionais</p>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5 p-6 sm:p-8 border border-slate-200 rounded-xl bg-white">
                <LeadCaptureForm
                  mode="newsletter"
                  sourceSlug="blog-newsletter"
                  title="Receba as primeiras publicações"
                  subtitle="Inscreva-se para ser avisado quando novos comunicados e materiais oficiais forem lançados."
                  submitLabel="Inscrever-se"
                  onNavigate={onNavigate}
                />
              </div>
            </div>
          ) : (
            <div className="space-y-8">
              <div className="flex flex-wrap items-center gap-2">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-3.5 py-1.5 text-xs font-medium rounded-lg transition-colors ${
                      selectedCategory === cat
                        ? 'bg-slate-900 text-white'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {visiblePosts.map((post) => (
                  <article
                    key={post.id}
                    className="border border-slate-200 rounded-xl p-6 bg-slate-50 flex flex-col justify-between space-y-4"
                  >
                    <div className="space-y-2.5">
                      <p className="text-xs font-medium text-slate-500">
                        {post.category}
                        {post.publishedAtLabel ? ` · ${post.publishedAtLabel}` : ''}
                      </p>
                      <h2 className="text-lg font-semibold text-slate-900">{post.title}</h2>
                      <p className="text-sm text-slate-600 leading-relaxed">{post.excerpt}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setActivePost(post)}
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-emerald-700 hover:text-emerald-800 self-start"
                    >
                      Ler publicação
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </article>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
