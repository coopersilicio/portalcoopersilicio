export type RoutePath =
  | '/'
  | '/quem-somos'
  | '/solucoes-ambientais'
  | '/reciclagem-eletroeletronicos'
  | '/gestao-esg'
  | '/educacao-ambiental'
  | '/econsciencia-repara-cafe'
  | '/projetos-sociais'
  | '/blog'
  | '/materiais'
  | '/contato'
  | '/lgpd'
  | '/descadastro'
  | '/painel'
  | `/materiais/${string}`;

export type LeadSourceType = 'commercial' | 'b2b' | 'material' | 'contact' | 'newsletter';
export type LeadStatus = 'new' | 'contacted' | 'qualified' | 'converted' | 'unsubscribed';

export interface LeadInput {
  name: string;
  email: string;
  whatsapp?: string;
  company?: string;
  cnpj?: string;
  city?: string;
  interest: string;
  sourceType: LeadSourceType;
  sourceSlug: string;
  message?: string;
  lgpdConsent: boolean;
}

export interface LeadRecord extends LeadInput {
  id: string;
  lgpdPolicyVersion: string;
  status: LeadStatus;
  crmSynced: boolean;
  createdAtMs: number;
  updatedAtMs?: number;
}

export interface OptOutInput {
  email: string;
  whatsapp?: string;
  reason?: string;
}

export interface OptOutRecord extends OptOutInput {
  id: string;
  status: 'pending' | 'processed';
  createdAtMs: number;
}

export type ConversionEventType =
  | 'lead_submit'
  | 'material_download'
  | 'whatsapp_click'
  | 'newsletter_submit'
  | 'opt_out';

export interface ConversionEventRecord {
  id: string;
  eventType: ConversionEventType;
  pagePath: string;
  targetId: string;
  createdAtMs: number;
}

export interface OfficialMaterialSpec {
  slug: string;
  title: string;
  subtitle: string;
  audience: string;
  formatLabel: string;
  summary: string;
  topics: string[];
  officialNote: string;
  status: 'pending_official_file' | 'published';
  officialUrl: string;
}

export interface BlogPostRecord {
  id: string;
  slug: string;
  title: string;
  category: string;
  publishedAtLabel: string;
  excerpt: string;
  content: string;
  status: 'draft' | 'published';
  updatedAtMs: number;
}

export type CrmProvider = 'none' | 'rd_station' | 'hubspot' | 'pipedrive' | 'custom_webhook';

export interface CrmSettingsRecord {
  provider: CrmProvider;
  webhookUrl: string;
  apiHeaderName: string;
  enabled: boolean;
}
