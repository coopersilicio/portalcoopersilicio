import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  Timestamp,
  updateDoc,
  where,
} from 'firebase/firestore';
import { db, handleFirestoreError, LGPD_POLICY_VERSION, OperationType } from '../firebase';
import {
  BlogPostRecord,
  ConversionEventRecord,
  ConversionEventType,
  CrmSettingsRecord,
  LeadInput,
  LeadRecord,
  LeadStatus,
  OfficialMaterialSpec,
  OptOutInput,
  OptOutRecord,
} from '../types';

export const WHATSAPP_NUMBER = '5519991400855';
export const WHATSAPP_DISPLAY = '(19) 99140-0855';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function cleanStr(value: string | undefined, maxLen: number): string {
  return (value ?? '').trim().slice(0, maxLen);
}

function timestampToMs(val: unknown): number {
  if (val instanceof Timestamp) {
    return val.toMillis();
  }
  return Date.now();
}

export function isValidEmailFormat(email: string): boolean {
  const trimmed = email.trim();
  return trimmed.length >= 5 && trimmed.length <= 160 && EMAIL_REGEX.test(trimmed);
}

export function buildWhatsAppUrl(customMessage: string): string {
  const encoded = encodeURIComponent(customMessage);
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encoded}`;
}

export async function trackConversionEvent(
  eventType: ConversionEventType,
  pagePath: string,
  targetId: string
): Promise<void> {
  const path = 'conversionEvents';
  try {
    await addDoc(collection(db, path), {
      eventType,
      pagePath: cleanStr(pagePath || '/', 120) || '/',
      targetId: cleanStr(targetId || 'portal', 100) || 'portal',
      createdAt: serverTimestamp(),
    });
  } catch (error) {
    console.warn('Registro de evento não pôde ser concluído:', error);
  }
}

export async function submitLead(input: LeadInput): Promise<string> {
  const name = cleanStr(input.name, 120);
  const email = cleanStr(input.email, 160).toLowerCase();
  const whatsapp = cleanStr(input.whatsapp, 32);
  const company = cleanStr(input.company, 140);
  const cnpj = cleanStr(input.cnpj, 24);
  const city = cleanStr(input.city, 100);
  const interest = cleanStr(input.interest, 160);
  const sourceSlug = cleanStr(input.sourceSlug, 100) || 'portal';
  const message = cleanStr(input.message, 1500);

  if (name.length < 2) {
    throw new Error('Informe seu nome completo (mínimo de 2 caracteres).');
  }
  if (!isValidEmailFormat(email)) {
    throw new Error('Informe um endereço de e-mail válido.');
  }
  if (!input.lgpdConsent) {
    throw new Error('É necessário concordar com a Política de Privacidade e LGPD.');
  }

  const path = 'leads';
  const payload: Record<string, unknown> = {
    name,
    email,
    interest: interest || 'Atendimento Coopersilício',
    sourceType: input.sourceType,
    sourceSlug,
    lgpdConsent: true,
    lgpdPolicyVersion: LGPD_POLICY_VERSION,
    status: 'new',
    crmSynced: false,
    createdAt: serverTimestamp(),
  };

  if (whatsapp) payload.whatsapp = whatsapp;
  if (company) payload.company = company;
  if (cnpj) payload.cnpj = cnpj;
  if (city) payload.city = city;
  if (message) payload.message = message;

  try {
    const docRef = await addDoc(collection(db, path), payload);

    const eventMap: Record<LeadInput['sourceType'], ConversionEventType> = {
      commercial: 'lead_submit',
      b2b: 'lead_submit',
      contact: 'lead_submit',
      material: 'material_download',
      newsletter: 'newsletter_submit',
    };

    void trackConversionEvent(eventMap[input.sourceType], `/${sourceSlug}`, `${input.sourceType}:${sourceSlug}`);
    return docRef.id;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function submitOptOut(input: OptOutInput): Promise<string> {
  const email = cleanStr(input.email, 160).toLowerCase();
  const whatsapp = cleanStr(input.whatsapp, 32);
  const reason = cleanStr(input.reason, 500);

  if (!isValidEmailFormat(email)) {
    throw new Error('Informe um endereço de e-mail válido para concluir o descadastramento.');
  }

  const path = 'optOuts';
  const payload: Record<string, unknown> = {
    email,
    status: 'pending',
    createdAt: serverTimestamp(),
  };
  if (whatsapp) payload.whatsapp = whatsapp;
  if (reason) payload.reason = reason;

  try {
    const docRef = await addDoc(collection(db, path), payload);
    void trackConversionEvent('opt_out', '/descadastro', 'lgpd-opt-out');
    return docRef.id;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function fetchOfficialMaterials(): Promise<Record<string, Partial<OfficialMaterialSpec>>> {
  const path = 'materials';
  try {
    const snap = await getDocs(query(collection(db, path), limit(20)));
    const result: Record<string, Partial<OfficialMaterialSpec>> = {};
    snap.forEach((docSnap) => {
      const data = docSnap.data();
      result[docSnap.id] = {
        slug: String(data.slug ?? docSnap.id),
        title: typeof data.title === 'string' ? data.title : undefined,
        subtitle: typeof data.subtitle === 'string' ? data.subtitle : undefined,
        summary: typeof data.summary === 'string' ? data.summary : undefined,
        status: data.status === 'published' ? 'published' : 'pending_official_file',
        officialUrl: typeof data.officialUrl === 'string' ? data.officialUrl : '',
      };
    });
    return result;
  } catch {
    return {};
  }
}

export async function fetchPublishedBlogPosts(): Promise<BlogPostRecord[]> {
  const path = 'blogPosts';
  try {
    const q = query(
      collection(db, path),
      where('status', '==', 'published'),
      limit(30)
    );
    const snap = await getDocs(q);
    const items: BlogPostRecord[] = [];
    snap.forEach((docSnap) => {
      const data = docSnap.data();
      items.push({
        id: docSnap.id,
        slug: String(data.slug ?? docSnap.id),
        title: String(data.title ?? ''),
        category: String(data.category ?? 'Institucional'),
        publishedAtLabel: String(data.publishedAtLabel ?? ''),
        excerpt: String(data.excerpt ?? ''),
        content: String(data.content ?? ''),
        status: 'published',
        updatedAtMs: timestampToMs(data.updatedAt),
      });
    });
    return items.sort((a, b) => b.updatedAtMs - a.updatedAtMs);
  } catch {
    return [];
  }
}

// --- Admin Queries & Mutations ---

export async function fetchAdminLeads(): Promise<LeadRecord[]> {
  const path = 'leads';
  try {
    const q = query(collection(db, path), orderBy('createdAt', 'desc'), limit(200));
    const snap = await getDocs(q);
    return snap.docs.map((d) => {
      const data = d.data();
      return {
        id: d.id,
        name: String(data.name ?? ''),
        email: String(data.email ?? ''),
        whatsapp: data.whatsapp ? String(data.whatsapp) : '',
        company: data.company ? String(data.company) : '',
        cnpj: data.cnpj ? String(data.cnpj) : '',
        city: data.city ? String(data.city) : '',
        interest: String(data.interest ?? ''),
        sourceType: data.sourceType ?? 'contact',
        sourceSlug: String(data.sourceSlug ?? ''),
        message: data.message ? String(data.message) : '',
        lgpdConsent: Boolean(data.lgpdConsent),
        lgpdPolicyVersion: String(data.lgpdPolicyVersion ?? LGPD_POLICY_VERSION),
        status: data.status ?? 'new',
        crmSynced: Boolean(data.crmSynced),
        createdAtMs: timestampToMs(data.createdAt),
        updatedAtMs: data.updatedAt ? timestampToMs(data.updatedAt) : undefined,
      };
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function updateLeadStatus(
  leadId: string,
  status: LeadStatus,
  crmSynced: boolean
): Promise<void> {
  const path = `leads/${leadId}`;
  try {
    await updateDoc(doc(db, 'leads', leadId), {
      status,
      crmSynced,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function deleteLeadRecord(leadId: string): Promise<void> {
  const path = `leads/${leadId}`;
  try {
    await deleteDoc(doc(db, 'leads', leadId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function fetchAdminOptOuts(): Promise<OptOutRecord[]> {
  const path = 'optOuts';
  try {
    const q = query(collection(db, path), orderBy('createdAt', 'desc'), limit(100));
    const snap = await getDocs(q);
    return snap.docs.map((d) => {
      const data = d.data();
      return {
        id: d.id,
        email: String(data.email ?? ''),
        whatsapp: data.whatsapp ? String(data.whatsapp) : '',
        reason: data.reason ? String(data.reason) : '',
        status: data.status === 'processed' ? 'processed' : 'pending',
        createdAtMs: timestampToMs(data.createdAt),
      };
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function markOptOutProcessed(optOutId: string): Promise<void> {
  const path = `optOuts/${optOutId}`;
  try {
    await updateDoc(doc(db, 'optOuts', optOutId), {
      status: 'processed',
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function fetchAdminConversionEvents(): Promise<ConversionEventRecord[]> {
  const path = 'conversionEvents';
  try {
    const q = query(collection(db, path), orderBy('createdAt', 'desc'), limit(300));
    const snap = await getDocs(q);
    return snap.docs.map((d) => {
      const data = d.data();
      return {
        id: d.id,
        eventType: data.eventType,
        pagePath: String(data.pagePath ?? '/'),
        targetId: String(data.targetId ?? ''),
        createdAtMs: timestampToMs(data.createdAt),
      };
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function saveOfficialMaterial(
  material: OfficialMaterialSpec
): Promise<void> {
  const path = `materials/${material.slug}`;
  const cleanUrl = cleanStr(material.officialUrl, 500);
  if (cleanUrl && !/^https?:\/\//i.test(cleanUrl)) {
    throw new Error('A URL do material oficial deve iniciar com https:// ou http://');
  }
  try {
    await setDoc(doc(db, 'materials', material.slug), {
      slug: cleanStr(material.slug, 100),
      title: cleanStr(material.title, 160),
      subtitle: cleanStr(material.subtitle, 240),
      summary: cleanStr(material.summary, 1200),
      status: cleanUrl ? 'published' : material.status,
      officialUrl: cleanUrl,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function fetchAllBlogPostsAdmin(): Promise<BlogPostRecord[]> {
  const path = 'blogPosts';
  try {
    const q = query(collection(db, path), limit(100));
    const snap = await getDocs(q);
    return snap.docs.map((d) => {
      const data = d.data();
      return {
        id: d.id,
        slug: String(data.slug ?? d.id),
        title: String(data.title ?? ''),
        category: String(data.category ?? 'Institucional'),
        publishedAtLabel: String(data.publishedAtLabel ?? ''),
        excerpt: String(data.excerpt ?? ''),
        content: String(data.content ?? ''),
        status: data.status === 'published' ? 'published' : 'draft',
        updatedAtMs: timestampToMs(data.updatedAt),
      };
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function saveBlogPostAdmin(
  post: Omit<BlogPostRecord, 'id' | 'updatedAtMs'>
): Promise<void> {
  const safeSlug = post.slug
    .toLowerCase()
    .replace(/[^a-z0-9_-]/g, '-')
    .replace(/-+/g, '-')
    .slice(0, 100);

  if (safeSlug.length < 2) {
    throw new Error('Slug inválido para publicação.');
  }

  const path = `blogPosts/${safeSlug}`;
  try {
    await setDoc(doc(db, 'blogPosts', safeSlug), {
      slug: safeSlug,
      title: cleanStr(post.title, 180),
      category: cleanStr(post.category, 60) || 'Institucional',
      publishedAtLabel: cleanStr(post.publishedAtLabel, 40),
      excerpt: cleanStr(post.excerpt, 400),
      content: cleanStr(post.content, 8000),
      status: post.status,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function deleteBlogPostAdmin(postId: string): Promise<void> {
  const path = `blogPosts/${postId}`;
  try {
    await deleteDoc(doc(db, 'blogPosts', postId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function fetchCrmSettings(): Promise<CrmSettingsRecord> {
  const path = 'crmSettings/default';
  try {
    const snap = await getDoc(doc(db, 'crmSettings', 'default'));
    if (!snap.exists()) {
      return {
        provider: 'none',
        webhookUrl: '',
        apiHeaderName: 'Authorization',
        enabled: false,
      };
    }
    const data = snap.data();
    return {
      provider: data.provider ?? 'none',
      webhookUrl: String(data.webhookUrl ?? ''),
      apiHeaderName: String(data.apiHeaderName ?? 'Authorization'),
      enabled: Boolean(data.enabled),
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
  }
}

export async function saveCrmSettings(settings: CrmSettingsRecord): Promise<void> {
  const cleanWebhook = cleanStr(settings.webhookUrl, 500);
  if (cleanWebhook && !cleanWebhook.startsWith('https://')) {
    throw new Error('A URL de Webhook do CRM deve utilizar protocolo HTTPS.');
  }
  const path = 'crmSettings/default';
  try {
    await setDoc(doc(db, 'crmSettings', 'default'), {
      provider: settings.provider,
      webhookUrl: cleanWebhook,
      apiHeaderName: cleanStr(settings.apiHeaderName, 80),
      enabled: Boolean(settings.enabled),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export function exportLeadsToCsv(leads: LeadRecord[]): void {
  const headers = [
    'ID',
    'Data_Criacao',
    'Nome',
    'Email',
    'WhatsApp',
    'Empresa',
    'CNPJ',
    'Cidade',
    'Interesse',
    'Origem',
    'Pagina_Isca',
    'Consentimento_LGPD',
    'Versao_LGPD',
    'Status',
    'CRM_Sincronizado',
    'Mensagem',
  ];

  const escapeCsv = (value: string | boolean) => {
    const str = String(value ?? '').replace(/"/g, '""');
    return `"${str}"`;
  };

  const rows = leads.map((lead) =>
    [
      lead.id,
      new Date(lead.createdAtMs).toISOString(),
      lead.name,
      lead.email,
      lead.whatsapp ?? '',
      lead.company ?? '',
      lead.cnpj ?? '',
      lead.city ?? '',
      lead.interest,
      lead.sourceType,
      lead.sourceSlug,
      lead.lgpdConsent ? 'Sim' : 'Não',
      lead.lgpdPolicyVersion,
      lead.status,
      lead.crmSynced ? 'Sim' : 'Não',
      lead.message ?? '',
    ]
      .map(escapeCsv)
      .join(';')
  );

  const csvContent = '\uFEFF' + [headers.join(';'), ...rows].join('\n');
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `coopersilicio-leads-${new Date().toISOString().slice(0, 10)}.csv`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
