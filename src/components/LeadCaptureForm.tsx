import { FormEvent, useState } from 'react';
import { CheckCircle2, Download, ExternalLink, AlertCircle } from 'lucide-react';
import { INTEREST_OPTIONS } from '../data/portalContent';
import { buildWhatsAppUrl, submitLead, trackConversionEvent } from '../services/leadService';
import { LeadSourceType, RoutePath } from '../types';

interface LeadCaptureFormProps {
  mode: 'quick' | 'b2b' | 'material' | 'contact' | 'newsletter';
  sourceSlug: string;
  defaultInterest?: string;
  title?: string;
  subtitle?: string;
  submitLabel?: string;
  officialMaterialUrl?: string;
  materialTitle?: string;
  onNavigate?: (path: RoutePath) => void;
}

export function LeadCaptureForm({
  mode,
  sourceSlug,
  defaultInterest = INTEREST_OPTIONS[0],
  title,
  subtitle,
  submitLabel = 'Enviar solicitação',
  officialMaterialUrl,
  materialTitle,
  onNavigate,
}: LeadCaptureFormProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [company, setCompany] = useState('');
  const [cnpj, setCnpj] = useState('');
  const [city, setCity] = useState('Campinas - SP');
  const [interest, setInterest] = useState(defaultInterest);
  const [message, setMessage] = useState('');
  const [lgpdConsent, setLgpdConsent] = useState(false);

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [receiptId, setReceiptId] = useState<string | null>(null);

  const sourceTypeMap: Record<LeadCaptureFormProps['mode'], LeadSourceType> = {
    quick: 'commercial',
    b2b: 'b2b',
    material: 'material',
    contact: 'contact',
    newsletter: 'newsletter',
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setSubmitting(true);

    try {
      const id = await submitLead({
        name,
        email,
        whatsapp,
        company,
        cnpj,
        city,
        interest: mode === 'newsletter' ? 'Novidades e Agenda Coopersilício' : interest,
        sourceType: sourceTypeMap[mode],
        sourceSlug,
        message,
        lgpdConsent,
      });
      setReceiptId(id);
    } catch (err) {
      setErrorMsg(
        err instanceof Error
          ? err.message
          : 'Não foi possível enviar os dados. Verifique os campos e tente novamente.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (receiptId) {
    const waUrl = buildWhatsAppUrl(
      `Olá, Coopersilício! Acabei de enviar uma solicitação pelo portal (protocolo ${receiptId.slice(
        0,
        8
      )}) sobre: ${materialTitle || interest}.`
    );

    return (
      <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-6 sm:p-8 space-y-4">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="w-6 h-6 text-emerald-700 shrink-0 mt-0.5" aria-hidden="true" />
          <div className="space-y-1.5">
            <h3 className="text-lg font-semibold text-slate-900">
              {mode === 'material'
                ? 'Cadastro confirmado'
                : mode === 'newsletter'
                ? 'Inscrição realizada com sucesso'
                : 'Solicitação registrada com sucesso'}
            </h3>
            <p className="text-sm text-slate-700 leading-relaxed">
              {mode === 'material' && officialMaterialUrl
                ? 'Seu acesso ao material oficial da Coopersilício foi liberado abaixo.'
                : mode === 'material'
                ? 'Seu interesse neste material foi registrado em nosso banco de dados. Assim que a equipe da Coopersilício publicar o arquivo oficial, você receberá o link atualizado.'
                : 'Nossa equipe recebeu seus dados com segurança e consentimento LGPD registrado. Retornaremos pelo e-mail ou WhatsApp informado.'}
            </p>
            <p className="text-xs font-mono text-slate-600 pt-1 tabular-nums">
              Protocolo: {receiptId}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-2">
          {mode === 'material' && officialMaterialUrl && (
            <a
              href={officialMaterialUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                void trackConversionEvent(
                  'material_download',
                  `/materiais/${sourceSlug}`,
                  `download:${sourceSlug}`
                )
              }
              className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-white bg-emerald-700 rounded-lg hover:bg-emerald-800 transition-colors"
            >
              <Download className="w-4 h-4" aria-hidden="true" />
              Acessar Material Oficial
            </a>
          )}

          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() =>
              void trackConversionEvent('whatsapp_click', `/${sourceSlug}`, 'form-receipt-wa')
            }
            className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-sky-900 bg-white border border-sky-200 rounded-lg hover:bg-sky-50 transition-colors"
          >
            <ExternalLink className="w-4 h-4" aria-hidden="true" />
            Agilizar pelo WhatsApp
          </a>

          <button
            type="button"
            onClick={() => {
              setReceiptId(null);
              setName('');
              setEmail('');
              setWhatsapp('');
              setMessage('');
            }}
            className="px-3 py-2 text-xs font-medium text-slate-600 hover:text-slate-900 underline"
          >
            Enviar novo cadastro
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4" noValidate>
      {(title || subtitle) && (
        <div className="space-y-1.5 pb-1">
          {title && <h3 className="text-xl font-semibold text-slate-900">{title}</h3>}
          {subtitle && <p className="text-sm text-slate-600 leading-relaxed">{subtitle}</p>}
        </div>
      )}

      {errorMsg && (
        <div
          role="alert"
          className="flex items-start gap-2.5 p-3.5 rounded-lg bg-red-50 border border-red-200 text-sm text-red-800"
        >
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
          <span>{errorMsg}</span>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className={mode === 'newsletter' ? 'sm:col-span-2' : ''}>
          <label htmlFor={`${sourceSlug}-name`} className="block text-sm font-medium text-slate-700 mb-1.5">
            Nome completo *
          </label>
          <input
            id={`${sourceSlug}-name`}
            type="text"
            required
            maxLength={120}
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Seu nome"
            className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-700 focus:border-emerald-700"
          />
        </div>

        <div className={mode === 'newsletter' ? 'sm:col-span-2' : ''}>
          <label htmlFor={`${sourceSlug}-email`} className="block text-sm font-medium text-slate-700 mb-1.5">
            E-mail *
          </label>
          <input
            id={`${sourceSlug}-email`}
            type="email"
            required
            maxLength={160}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="nome@empresa.com.br"
            className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-700 focus:border-emerald-700"
          />
        </div>

        {mode !== 'newsletter' && (
          <div>
            <label htmlFor={`${sourceSlug}-whatsapp`} className="block text-sm font-medium text-slate-700 mb-1.5">
              WhatsApp / Telefone
            </label>
            <input
              id={`${sourceSlug}-whatsapp`}
              type="tel"
              maxLength={32}
              value={whatsapp}
              onChange={(e) => setWhatsapp(e.target.value)}
              placeholder="(19) 99999-9999"
              className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-700 focus:border-emerald-700"
            />
          </div>
        )}

        {(mode === 'b2b' || mode === 'material' || mode === 'contact') && (
          <div>
            <label htmlFor={`${sourceSlug}-company`} className="block text-sm font-medium text-slate-700 mb-1.5">
              Empresa ou Instituição {mode === 'b2b' ? '*' : '(opcional)'}
            </label>
            <input
              id={`${sourceSlug}-company`}
              type="text"
              required={mode === 'b2b'}
              maxLength={140}
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              placeholder="Nome da organização"
              className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-700 focus:border-emerald-700"
            />
          </div>
        )}

        {mode === 'b2b' && (
          <>
            <div>
              <label htmlFor={`${sourceSlug}-cnpj`} className="block text-sm font-medium text-slate-700 mb-1.5">
                CNPJ (opcional)
              </label>
              <input
                id={`${sourceSlug}-cnpj`}
                type="text"
                maxLength={24}
                value={cnpj}
                onChange={(e) => setCnpj(e.target.value)}
                placeholder="00.000.000/0001-00"
                className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-700 focus:border-emerald-700"
              />
            </div>

            <div>
              <label htmlFor={`${sourceSlug}-city`} className="block text-sm font-medium text-slate-700 mb-1.5">
                Cidade / Região
              </label>
              <input
                id={`${sourceSlug}-city`}
                type="text"
                maxLength={100}
                value={city}
                onChange={(e) => setCity(e.target.value)}
                placeholder="Campinas - SP"
                className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-700 focus:border-emerald-700"
              />
            </div>
          </>
        )}

        {mode !== 'newsletter' && mode !== 'material' && (
          <div className={mode === 'quick' ? '' : 'sm:col-span-2'}>
            <label htmlFor={`${sourceSlug}-interest`} className="block text-sm font-medium text-slate-700 mb-1.5">
              Interesse principal *
            </label>
            <select
              id={`${sourceSlug}-interest`}
              value={interest}
              onChange={(e) => setInterest(e.target.value)}
              className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-700 focus:border-emerald-700"
            >
              {INTEREST_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>
        )}

        {(mode === 'b2b' || mode === 'contact') && (
          <div className="sm:col-span-2">
            <label htmlFor={`${sourceSlug}-message`} className="block text-sm font-medium text-slate-700 mb-1.5">
              Detalhes da demanda ou volume estimado (opcional)
            </label>
            <textarea
              id={`${sourceSlug}-message`}
              rows={3}
              maxLength={1500}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Descreva brevemente o tipo de equipamento, frequência ou dúvida."
              className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-700 focus:border-emerald-700"
            />
          </div>
        )}
      </div>

      {/* Consentimento explícito LGPD */}
      <div className="pt-1">
        <label className="flex items-start gap-2.5 cursor-pointer text-xs text-slate-600 leading-relaxed">
          <input
            type="checkbox"
            checked={lgpdConsent}
            onChange={(e) => setLgpdConsent(e.target.checked)}
            className="mt-0.5 h-4 w-4 rounded border-slate-300 text-emerald-700 focus:ring-emerald-700 shrink-0"
          />
          <span>
            Concordo com o tratamento dos meus dados para retorno sobre esta solicitação, conforme a{' '}
            <a
              href="/lgpd"
              onClick={(e) => {
                if (onNavigate) {
                  e.preventDefault();
                  onNavigate('/lgpd');
                }
              }}
              className="font-medium text-sky-800 underline hover:text-emerald-700"
            >
              Política de Privacidade e LGPD
            </a>
            . Posso solicitar{' '}
            <a
              href="/descadastro"
              onClick={(e) => {
                if (onNavigate) {
                  e.preventDefault();
                  onNavigate('/descadastro');
                }
              }}
              className="font-medium text-sky-800 underline hover:text-emerald-700"
            >
              descadastramento a qualquer momento
            </a>
            .
          </span>
        </label>
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="w-full sm:w-auto px-6 py-3 text-sm font-medium text-white bg-emerald-700 rounded-lg hover:bg-emerald-800 disabled:opacity-60 transition-colors duration-150 whitespace-nowrap"
      >
        {submitting ? 'Registrando com segurança...' : submitLabel}
      </button>
    </form>
  );
}
