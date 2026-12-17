import { FormEvent, useCallback, useEffect, useState } from 'react';
import { onAuthStateChanged, signInWithPopup, signOut, User } from 'firebase/auth';
import {
  CheckCircle2,
  Download,
  FileText,
  LogIn,
  LogOut,
  RefreshCw,
  Shield,
  Trash2,
  Webhook,
} from 'lucide-react';
import { ADMIN_PRIMARY_EMAIL, auth, googleProvider } from '../firebase';
import {
  deleteBlogPostAdmin,
  deleteLeadRecord,
  exportLeadsToCsv,
  fetchAdminConversionEvents,
  fetchAdminLeads,
  fetchAdminOptOuts,
  fetchAllBlogPostsAdmin,
  fetchCrmSettings,
  markOptOutProcessed,
  saveBlogPostAdmin,
  saveCrmSettings,
  saveOfficialMaterial,
  updateLeadStatus,
} from '../services/leadService';
import {
  BlogPostRecord,
  ConversionEventRecord,
  CrmProvider,
  CrmSettingsRecord,
  LeadRecord,
  LeadStatus,
  OfficialMaterialSpec,
  OptOutRecord,
} from '../types';

interface AdminDashboardPageProps {
  materials: OfficialMaterialSpec[];
  onRefreshPublicContent: () => Promise<void>;
}

type AdminTab = 'overview' | 'leads' | 'lgpd' | 'content' | 'crm';

const STATUS_LABELS: Record<LeadStatus, string> = {
  new: 'Novo',
  contacted: 'Em contato',
  qualified: 'Qualificado',
  converted: 'Convertido',
  unsubscribed: 'Descadastrado',
};

export function AdminDashboardPage({
  materials,
  onRefreshPublicContent,
}: AdminDashboardPageProps) {
  const [authReady, setAuthReady] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [activeTab, setActiveTab] = useState<AdminTab>('overview');

  const [loadingData, setLoadingData] = useState(false);
  const [authError, setAuthError] = useState('');
  const [feedback, setFeedback] = useState('');

  const [leads, setLeads] = useState<LeadRecord[]>([]);
  const [optOuts, setOptOuts] = useState<OptOutRecord[]>([]);
  const [events, setEvents] = useState<ConversionEventRecord[]>([]);
  const [blogPosts, setBlogPosts] = useState<BlogPostRecord[]>([]);
  const [crmSettings, setCrmSettings] = useState<CrmSettingsRecord>({
    provider: 'none',
    webhookUrl: '',
    apiHeaderName: 'Authorization',
    enabled: false,
  });

  const [leadFilterSource, setLeadFilterSource] = useState<string>('all');
  const [leadFilterStatus, setLeadFilterStatus] = useState<string>('all');

  // Material editing state
  const [materialUrls, setMaterialUrls] = useState<Record<string, string>>({});

  // Blog editor state
  const [postSlug, setPostSlug] = useState('');
  const [postTitle, setPostTitle] = useState('');
  const [postCategory, setPostCategory] = useState('Institucional');
  const [postDateLabel, setPostDateLabel] = useState('2026');
  const [postExcerpt, setPostExcerpt] = useState('');
  const [postContent, setPostContent] = useState('');
  const [postStatus, setPostStatus] = useState<'draft' | 'published'>('published');

  useEffect(() => {
    const map: Record<string, string> = {};
    materials.forEach((m) => {
      map[m.slug] = m.officialUrl || '';
    });
    setMaterialUrls(map);
  }, [materials]);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setAuthReady(true);
    });
    return unsubscribe;
  }, []);

  const loadAdminData = useCallback(async () => {
    if (!user) return;
    setLoadingData(true);
    setAuthError('');
    try {
      const [leadsRes, optOutsRes, eventsRes, postsRes, crmRes] = await Promise.all([
        fetchAdminLeads(),
        fetchAdminOptOuts(),
        fetchAdminConversionEvents(),
        fetchAllBlogPostsAdmin(),
        fetchCrmSettings(),
      ]);
      setLeads(leadsRes);
      setOptOuts(optOutsRes);
      setEvents(eventsRes);
      setBlogPosts(postsRes);
      setCrmSettings(crmRes);
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      if (msg.includes('Missing or insufficient permissions') || msg.includes('permission-denied')) {
        setAuthError(
          `A conta autenticada (${user.email}) não possui permissão de administrador. Entre com a conta oficial ${ADMIN_PRIMARY_EMAIL}.`
        );
      } else {
        setAuthError('Não foi possível carregar os dados administrativos.');
      }
    } finally {
      setLoadingData(false);
    }
  }, [user]);

  useEffect(() => {
    if (authReady && user) {
      void loadAdminData();
    }
  }, [authReady, user, loadAdminData]);

  const handleLogin = async () => {
    setAuthError('');
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (err) {
      setAuthError(
        err instanceof Error ? err.message : 'Falha ao autenticar com o Google.'
      );
    }
  };

  const handleLogout = async () => {
    await signOut(auth);
    setLeads([]);
    setOptOuts([]);
    setEvents([]);
  };

  const handleStatusChange = async (lead: LeadRecord, nextStatus: LeadStatus) => {
    await updateLeadStatus(lead.id, nextStatus, lead.crmSynced);
    setLeads((prev) =>
      prev.map((l) => (l.id === lead.id ? { ...l, status: nextStatus } : l))
    );
  };

  const handleToggleCrmSynced = async (lead: LeadRecord) => {
    const nextSynced = !lead.crmSynced;
    await updateLeadStatus(lead.id, lead.status, nextSynced);
    setLeads((prev) =>
      prev.map((l) => (l.id === lead.id ? { ...l, crmSynced: nextSynced } : l))
    );
  };

  const handleDeleteLead = async (leadId: string) => {
    await deleteLeadRecord(leadId);
    setLeads((prev) => prev.filter((l) => l.id !== leadId));
  };

  const handleProcessOptOut = async (opt: OptOutRecord) => {
    await markOptOutProcessed(opt.id);
    const matchingLeads = leads.filter(
      (l) => l.email.toLowerCase() === opt.email.toLowerCase() && l.status !== 'unsubscribed'
    );
    for (const lead of matchingLeads) {
      await updateLeadStatus(lead.id, 'unsubscribed', lead.crmSynced);
    }
    setOptOuts((prev) =>
      prev.map((o) => (o.id === opt.id ? { ...o, status: 'processed' } : o))
    );
    setLeads((prev) =>
      prev.map((l) =>
        l.email.toLowerCase() === opt.email.toLowerCase()
          ? { ...l, status: 'unsubscribed' }
          : l
      )
    );
    setFeedback(`Descadastramento de ${opt.email} processado.`);
  };

  const handleSaveMaterialUrl = async (mat: OfficialMaterialSpec) => {
    setFeedback('');
    const url = (materialUrls[mat.slug] ?? '').trim();
    await saveOfficialMaterial({
      ...mat,
      officialUrl: url,
      status: url ? 'published' : 'pending_official_file',
    });
    await onRefreshPublicContent();
    setFeedback(`Material "${mat.title}" atualizado com sucesso.`);
  };

  const handleSavePost = async (e: FormEvent) => {
    e.preventDefault();
    setFeedback('');
    await saveBlogPostAdmin({
      slug: postSlug || postTitle,
      title: postTitle,
      category: postCategory,
      publishedAtLabel: postDateLabel,
      excerpt: postExcerpt,
      content: postContent,
      status: postStatus,
    });
    setPostSlug('');
    setPostTitle('');
    setPostExcerpt('');
    setPostContent('');
    await loadAdminData();
    await onRefreshPublicContent();
    setFeedback('Publicação salva com sucesso.');
  };

  const handleSaveCrm = async (e: FormEvent) => {
    e.preventDefault();
    setFeedback('');
    await saveCrmSettings(crmSettings);
    setFeedback('Configurações de integração CRM salvas.');
  };

  if (!authReady) {
    return (
      <main className="py-20 max-w-4xl mx-auto px-4 text-sm text-slate-600">
        Verificando autenticação...
      </main>
    );
  }

  if (!user) {
    return (
      <main className="py-20 bg-slate-50 min-h-[70vh]">
        <div className="max-w-lg mx-auto px-4">
          <div className="bg-white border border-slate-200 rounded-xl p-8 space-y-6">
            <div className="flex items-center gap-2.5 text-sky-900">
              <Shield className="w-5 h-5 text-emerald-700" aria-hidden="true" />
              <span className="text-sm font-semibold">Acesso Administrativo Restrito</span>
            </div>
            <div className="space-y-2">
              <h1 className="text-2xl font-bold text-slate-900">
                Painel de Conversões Coopersilício
              </h1>
              <p className="text-sm text-slate-600 leading-relaxed">
                Entre com a conta Google autorizada ({ADMIN_PRIMARY_EMAIL}) para visualizar leads,
                métricas de conversão, solicitações LGPD, arquivos oficiais e integração CRM.
              </p>
            </div>
            {authError && (
              <div className="p-3.5 rounded-lg bg-red-50 border border-red-200 text-xs text-red-800">
                {authError}
              </div>
            )}
            <button
              type="button"
              onClick={handleLogin}
              className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-white bg-emerald-700 rounded-lg hover:bg-emerald-800 transition-colors"
            >
              <LogIn className="w-4 h-4" aria-hidden="true" />
              Entrar com Google
            </button>
          </div>
        </div>
      </main>
    );
  }

  const filteredLeads = leads.filter((l) => {
    if (leadFilterSource !== 'all' && l.sourceType !== leadFilterSource) return false;
    if (leadFilterStatus !== 'all' && l.status !== leadFilterStatus) return false;
    return true;
  });

  const whatsappClicks = events.filter((e) => e.eventType === 'whatsapp_click').length;
  const materialDownloads = events.filter((e) => e.eventType === 'material_download').length;
  const newsletterSignups = leads.filter((l) => l.sourceType === 'newsletter').length;
  const pendingOptOuts = optOuts.filter((o) => o.status === 'pending').length;

  const sourceBreakdown = leads.reduce<Record<string, number>>((acc, item) => {
    const key = item.sourceSlug || item.sourceType;
    acc[key] = (acc[key] ?? 0) + 1;
    return acc;
  }, {});

  return (
    <main className="bg-slate-50 min-h-screen py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Header Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white border border-slate-200 rounded-xl p-6">
          <div>
            <p className="text-xs font-medium text-emerald-700">
              Administração · {user.email}
            </p>
            <h1 className="text-2xl font-bold text-slate-900">
              Painel de Conversões, Leads e Materiais
            </h1>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => void loadAdminData()}
              disabled={loadingData}
              className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium text-slate-700 bg-slate-100 rounded-lg hover:bg-slate-200 transition-colors"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loadingData ? 'animate-spin' : ''}`} />
              Atualizar
            </button>
            <button
              type="button"
              onClick={() => exportLeadsToCsv(filteredLeads)}
              className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium text-white bg-sky-800 rounded-lg hover:bg-sky-900 transition-colors"
            >
              <Download className="w-3.5 h-3.5" aria-hidden="true" />
              Exportar CSV ({filteredLeads.length})
            </button>
            <button
              type="button"
              onClick={() => void handleLogout()}
              className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium text-slate-700 border border-slate-300 rounded-lg hover:bg-slate-100 transition-colors"
            >
              <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
              Sair
            </button>
          </div>
        </div>

        {authError && (
          <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-sm text-red-800">
            {authError}
          </div>
        )}

        {feedback && (
          <div className="flex items-center gap-2 p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-sm text-emerald-900">
            <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" aria-hidden="true" />
            <span>{feedback}</span>
          </div>
        )}

        {/* Tabs */}
        <div className="flex flex-wrap items-center gap-2 border-b border-slate-200 pb-3">
          {(
            [
              ['overview', 'Resumo de Conversões'],
              ['leads', `Leads (${leads.length})`],
              ['lgpd', `LGPD / Descadastramentos (${pendingOptOuts})`],
              ['content', 'Materiais Oficiais & Blog'],
              ['crm', 'Integração CRM'],
            ] as [AdminTab, string][]
          ).map(([tabId, label]) => (
            <button
              key={tabId}
              type="button"
              onClick={() => setActiveTab(tabId)}
              className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors whitespace-nowrap ${
                activeTab === tabId
                  ? 'bg-slate-900 text-white'
                  : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-100'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Tab 1: Overview */}
        {activeTab === 'overview' && (
          <div className="space-y-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              <div className="bg-white border border-slate-200 rounded-xl p-5">
                <p className="text-xs font-medium text-slate-500">Total de Leads</p>
                <p className="text-3xl font-bold text-slate-900 mt-1 font-mono tabular-nums">
                  {leads.length}
                </p>
              </div>
              <div className="bg-white border border-slate-200 rounded-xl p-5">
                <p className="text-xs font-medium text-slate-500">Downloads / Materiais</p>
                <p className="text-3xl font-bold text-emerald-700 mt-1 font-mono tabular-nums">
                  {materialDownloads}
                </p>
              </div>
              <div className="bg-white border border-slate-200 rounded-xl p-5">
                <p className="text-xs font-medium text-slate-500">Cliques WhatsApp</p>
                <p className="text-3xl font-bold text-sky-800 mt-1 font-mono tabular-nums">
                  {whatsappClicks}
                </p>
              </div>
              <div className="bg-white border border-slate-200 rounded-xl p-5">
                <p className="text-xs font-medium text-slate-500">Novidades (Newsletter)</p>
                <p className="text-3xl font-bold text-slate-900 mt-1 font-mono tabular-nums">
                  {newsletterSignups}
                </p>
              </div>
              <div className="bg-white border border-slate-200 rounded-xl p-5">
                <p className="text-xs font-medium text-slate-500">Opt-outs Pendentes</p>
                <p className="text-3xl font-bold text-slate-900 mt-1 font-mono tabular-nums">
                  {pendingOptOuts}
                </p>
              </div>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
              <h2 className="text-lg font-semibold text-slate-900">
                Conversões por página / isca digital
              </h2>
              {Object.keys(sourceBreakdown).length === 0 ? (
                <p className="text-sm text-slate-500">
                  Nenhum lead registrado até o momento.
                </p>
              ) : (
                <div className="divide-y divide-slate-200">
                  {Object.entries(sourceBreakdown).map(([slug, count]) => (
                    <div
                      key={slug}
                      className="py-3 flex items-center justify-between text-sm"
                    >
                      <span className="font-medium text-slate-700">{slug}</span>
                      <span className="font-mono font-semibold text-slate-900 tabular-nums">
                        {count}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Tab 2: Leads */}
        {activeTab === 'leads' && (
          <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-5">
            <div className="flex flex-wrap items-center gap-3">
              <select
                value={leadFilterSource}
                onChange={(e) => setLeadFilterSource(e.target.value)}
                className="px-3 py-2 text-sm border border-slate-300 rounded-lg bg-white"
              >
                <option value="all">Todas as origens</option>
                <option value="commercial">Comercial Rápido</option>
                <option value="b2b">Empresas B2B</option>
                <option value="material">Materiais Gratuitos</option>
                <option value="contact">Contato Geral</option>
                <option value="newsletter">Newsletter</option>
              </select>

              <select
                value={leadFilterStatus}
                onChange={(e) => setLeadFilterStatus(e.target.value)}
                className="px-3 py-2 text-sm border border-slate-300 rounded-lg bg-white"
              >
                <option value="all">Todos os status</option>
                {Object.entries(STATUS_LABELS).map(([k, label]) => (
                  <option key={k} value={k}>
                    {label}
                  </option>
                ))}
              </select>
            </div>

            {filteredLeads.length === 0 ? (
              <p className="text-sm text-slate-500 py-6">
                Nenhum registro encontrado para os filtros aplicados.
              </p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-sm">
                  <thead>
                    <tr className="border-b border-slate-200 text-xs font-semibold text-slate-500">
                      <th className="py-3 pr-4">Data</th>
                      <th className="py-3 pr-4">Contato</th>
                      <th className="py-3 pr-4">Empresa / Interesse</th>
                      <th className="py-3 pr-4">Origem</th>
                      <th className="py-3 pr-4">Status</th>
                      <th className="py-3 pr-4">CRM</th>
                      <th className="py-3">Ações</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {filteredLeads.map((lead) => (
                      <tr key={lead.id} className="align-top">
                        <td className="py-3 pr-4 text-xs font-mono text-slate-600 tabular-nums whitespace-nowrap">
                          {new Date(lead.createdAtMs).toLocaleDateString('pt-BR')}
                        </td>
                        <td className="py-3 pr-4">
                          <p className="font-medium text-slate-900">{lead.name}</p>
                          <p className="text-xs text-slate-600">{lead.email}</p>
                          {lead.whatsapp && (
                            <p className="text-xs text-slate-500">{lead.whatsapp}</p>
                          )}
                        </td>
                        <td className="py-3 pr-4">
                          {lead.company && (
                            <p className="text-xs font-medium text-sky-900">{lead.company}</p>
                          )}
                          <p className="text-xs text-slate-700">{lead.interest}</p>
                          {lead.message && (
                            <p className="text-xs text-slate-500 mt-1 max-w-xs line-clamp-2">
                              {lead.message}
                            </p>
                          )}
                        </td>
                        <td className="py-3 pr-4 text-xs text-slate-600">
                          {lead.sourceType} · {lead.sourceSlug}
                        </td>
                        <td className="py-3 pr-4">
                          <select
                            value={lead.status}
                            onChange={(e) =>
                              void handleStatusChange(lead, e.target.value as LeadStatus)
                            }
                            className="px-2 py-1 text-xs border border-slate-300 rounded bg-white"
                          >
                            {Object.entries(STATUS_LABELS).map(([k, label]) => (
                              <option key={k} value={k}>
                                {label}
                              </option>
                            ))}
                          </select>
                        </td>
                        <td className="py-3 pr-4">
                          <button
                            type="button"
                            onClick={() => void handleToggleCrmSynced(lead)}
                            className={`px-2.5 py-1 text-xs rounded border ${
                              lead.crmSynced
                                ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                                : 'bg-slate-50 border-slate-200 text-slate-600'
                            }`}
                          >
                            {lead.crmSynced ? 'Sincronizado' : 'Pendente'}
                          </button>
                        </td>
                        <td className="py-3">
                          <button
                            type="button"
                            aria-label={`Remover lead ${lead.name}`}
                            onClick={() => void handleDeleteLead(lead.id)}
                            className="p-1.5 text-slate-400 hover:text-red-600 transition-colors"
                          >
                            <Trash2 className="w-4 h-4" aria-hidden="true" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {/* Tab 3: LGPD Opt-outs */}
        {activeTab === 'lgpd' && (
          <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
            <h2 className="text-lg font-semibold text-slate-900">
              Solicitações de Descadastramento LGPD
            </h2>
            {optOuts.length === 0 ? (
              <p className="text-sm text-slate-500">
                Nenhuma solicitação de descadastramento registrada.
              </p>
            ) : (
              <div className="divide-y divide-slate-200">
                {optOuts.map((opt) => (
                  <div
                    key={opt.id}
                    className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div className="space-y-1">
                      <p className="text-sm font-medium text-slate-900">
                        {opt.email}
                        {opt.whatsapp ? ` · ${opt.whatsapp}` : ''}
                      </p>
                      <p className="text-xs text-slate-500 tabular-nums">
                        Solicitado em {new Date(opt.createdAtMs).toLocaleString('pt-BR')} ·
                        Situação: {opt.status === 'processed' ? 'Processado' : 'Pendente'}
                      </p>
                      {opt.reason && (
                        <p className="text-xs text-slate-600">Motivo: {opt.reason}</p>
                      )}
                    </div>
                    {opt.status === 'pending' && (
                      <button
                        type="button"
                        onClick={() => void handleProcessOptOut(opt)}
                        className="px-4 py-2 text-xs font-medium text-white bg-slate-900 rounded-lg hover:bg-slate-800 whitespace-nowrap self-start sm:self-center"
                      >
                        Processar descadastramento
                      </button>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Tab 4: Official Materials & Blog */}
        {activeTab === 'content' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-6 bg-white border border-slate-200 rounded-xl p-6 space-y-5">
              <div className="flex items-center gap-2 text-slate-900 font-semibold">
                <FileText className="w-4 h-4 text-emerald-700" aria-hidden="true" />
                <h2>Links Oficiais das Iscas Digitais</h2>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Cole a URL pública (PDF hospedado, Google Drive ou servidor) para liberar o
                download imediato após o preenchimento do formulário em cada landing page.
              </p>

              <div className="space-y-4">
                {materials.map((mat) => (
                  <div key={mat.slug} className="p-4 rounded-lg border border-slate-200 bg-slate-50 space-y-2">
                    <p className="text-sm font-semibold text-slate-900">{mat.title}</p>
                    <input
                      type="url"
                      value={materialUrls[mat.slug] ?? ''}
                      onChange={(e) =>
                        setMaterialUrls((prev) => ({ ...prev, [mat.slug]: e.target.value }))
                      }
                      placeholder="https://.../arquivo-oficial.pdf"
                      className="w-full px-3 py-2 text-xs bg-white border border-slate-300 rounded-lg"
                    />
                    <button
                      type="button"
                      onClick={() => void handleSaveMaterialUrl(mat)}
                      className="px-3.5 py-1.5 text-xs font-medium text-white bg-emerald-700 rounded-lg hover:bg-emerald-800"
                    >
                      Salvar link oficial
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6 bg-white border border-slate-200 rounded-xl p-6 space-y-5">
              <h2 className="text-base font-semibold text-slate-900">
                Publicar Notícia ou Comunicado no Blog
              </h2>
              <form onSubmit={handleSavePost} className="space-y-3">
                <input
                  type="text"
                  required
                  value={postTitle}
                  onChange={(e) => setPostTitle(e.target.value)}
                  placeholder="Título da publicação oficial"
                  className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
                />
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <input
                    type="text"
                    value={postSlug}
                    onChange={(e) => setPostSlug(e.target.value)}
                    placeholder="slug-da-url"
                    className="px-3 py-2 text-sm border border-slate-300 rounded-lg"
                  />
                  <input
                    type="text"
                    value={postCategory}
                    onChange={(e) => setPostCategory(e.target.value)}
                    placeholder="Categoria"
                    className="px-3 py-2 text-sm border border-slate-300 rounded-lg"
                  />
                  <input
                    type="text"
                    value={postDateLabel}
                    onChange={(e) => setPostDateLabel(e.target.value)}
                    placeholder="Ex: Dezembro 2026"
                    className="px-3 py-2 text-sm border border-slate-300 rounded-lg"
                  />
                </div>
                <input
                  type="text"
                  value={postExcerpt}
                  onChange={(e) => setPostExcerpt(e.target.value)}
                  placeholder="Resumo curto para o card do blog"
                  className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
                />
                <textarea
                  rows={4}
                  value={postContent}
                  onChange={(e) => setPostContent(e.target.value)}
                  placeholder="Conteúdo completo da notícia ou comunicado..."
                  className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
                />
                <div className="flex items-center justify-between gap-3">
                  <select
                    value={postStatus}
                    onChange={(e) => setPostStatus(e.target.value as 'draft' | 'published')}
                    className="px-3 py-2 text-sm border border-slate-300 rounded-lg bg-white"
                  >
                    <option value="published">Publicado</option>
                    <option value="draft">Rascunho</option>
                  </select>
                  <button
                    type="submit"
                    className="px-4 py-2 text-sm font-medium text-white bg-slate-900 rounded-lg hover:bg-slate-800"
                  >
                    Salvar publicação
                  </button>
                </div>
              </form>

              {blogPosts.length > 0 && (
                <div className="pt-4 border-t border-slate-200 space-y-2">
                  <p className="text-xs font-semibold text-slate-500">Publicações cadastradas</p>
                  {blogPosts.map((post) => (
                    <div
                      key={post.id}
                      className="flex items-center justify-between text-xs py-2 border-b border-slate-100"
                    >
                      <span>
                        <strong>{post.title}</strong> ({post.status})
                      </span>
                      <button
                        type="button"
                        onClick={() => void deleteBlogPostAdmin(post.id).then(loadAdminData)}
                        className="text-red-600 hover:underline"
                      >
                        Excluir
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Tab 5: CRM Integration */}
        {activeTab === 'crm' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <form
              onSubmit={handleSaveCrm}
              className="lg:col-span-6 bg-white border border-slate-200 rounded-xl p-6 space-y-4"
            >
              <div className="flex items-center gap-2 text-slate-900 font-semibold">
                <Webhook className="w-4 h-4 text-sky-800" aria-hidden="true" />
                <h2>Configuração de Integração Futura com CRM</h2>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Configure o provedor e endpoint HTTPS para integração via Cloud Function ou
                ferramenta de automação (RD Station, HubSpot, Pipedrive, Make/n8n).
              </p>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Provedor de CRM
                </label>
                <select
                  value={crmSettings.provider}
                  onChange={(e) =>
                    setCrmSettings((prev) => ({
                      ...prev,
                      provider: e.target.value as CrmProvider,
                    }))
                  }
                  className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg bg-white"
                >
                  <option value="none">Exportação Manual (CSV)</option>
                  <option value="rd_station">RD Station Marketing / CRM</option>
                  <option value="hubspot">HubSpot</option>
                  <option value="pipedrive">Pipedrive</option>
                  <option value="custom_webhook">Webhook Customizado (HTTPS)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  URL do Webhook (HTTPS)
                </label>
                <input
                  type="url"
                  value={crmSettings.webhookUrl}
                  onChange={(e) =>
                    setCrmSettings((prev) => ({ ...prev, webhookUrl: e.target.value }))
                  }
                  placeholder="https://api.seudominio.com/webhooks/coopersilicio"
                  className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
                />
              </div>

              <div>
                <label className="flex items-center gap-2 text-xs text-slate-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={crmSettings.enabled}
                    onChange={(e) =>
                      setCrmSettings((prev) => ({ ...prev, enabled: e.target.checked }))
                    }
                    className="h-4 w-4 rounded border-slate-300"
                  />
                  <span>Ativar sinalização de integração CRM</span>
                </label>
              </div>

              <button
                type="submit"
                className="px-5 py-2.5 text-sm font-medium text-white bg-emerald-700 rounded-lg hover:bg-emerald-800"
              >
                Salvar configuração CRM
              </button>
            </form>

            <div className="lg:col-span-6 bg-slate-900 text-slate-200 rounded-xl p-6 space-y-4">
              <h3 className="text-sm font-semibold text-white">
                Contrato JSON padrão de saída para CRM
              </h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Cada documento salvo na coleção <code className="text-emerald-400">/leads</code>{' '}
                segue este formato padronizado para sincronização segura via Webhook ou Cloud
                Function:
              </p>
              <pre className="text-xs font-mono bg-slate-950 p-4 rounded-lg overflow-x-auto text-emerald-300">
{`{
  "name": "Maria Silva",
  "email": "maria@empresa.com.br",
  "whatsapp": "(19) 99999-9999",
  "company": "Empresa Exemplo Ltda",
  "interest": "Gestão ESG e Logística Reversa",
  "sourceType": "b2b",
  "sourceSlug": "solucoes-ambientais-b2b",
  "lgpdConsent": true,
  "lgpdPolicyVersion": "2026.1",
  "status": "new"
}`}
              </pre>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
