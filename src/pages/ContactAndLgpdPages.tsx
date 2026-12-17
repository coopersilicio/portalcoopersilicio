import { FormEvent, useState } from 'react';
import { AlertCircle, CheckCircle2, Mail, MapPin, MessageCircle, ShieldCheck } from 'lucide-react';
import { LeadCaptureForm } from '../components/LeadCaptureForm';
import { INSTITUTIONAL_INFO } from '../data/portalContent';
import { buildWhatsAppUrl, submitOptOut, trackConversionEvent } from '../services/leadService';
import { RoutePath } from '../types';

export function ContatoPage({ onNavigate }: { onNavigate: (path: RoutePath) => void }) {
  const whatsappUrl = buildWhatsAppUrl(
    'Olá, equipe Coopersilício! Gostaria de falar sobre coleta, parcerias ou dúvidas.'
  );

  return (
    <main>
      <section className="bg-slate-50 border-b border-slate-200 py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
          <p className="text-xs font-medium text-emerald-700 mb-3">
            Atendimento Comercial e Institucional
          </p>
          <h1
            className="font-bold text-slate-900 tracking-tight leading-[1.12] mb-5"
            style={{ fontSize: 'clamp(2rem, 3.5vw, 3rem)' }}
          >
            Contato
          </h1>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-3xl">
            Fale com a Coopersilício para solicitar coleta de eletroeletrônicos, propor parcerias
            ESG, agendar palestras ou tirar dúvidas sobre descarte consciente.
          </p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-6">
            <div className="p-6 rounded-xl border border-slate-200 bg-slate-50 space-y-4">
              <h2 className="text-lg font-semibold text-slate-900">Canais diretos</h2>

              <div className="flex items-start gap-3 text-sm text-slate-700">
                <MapPin className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="font-medium text-slate-900">Sede em Campinas — SP</p>
                  <p className="text-slate-600">{INSTITUTIONAL_INFO.address}</p>
                </div>
              </div>

              <div className="flex items-start gap-3 text-sm text-slate-700">
                <Mail className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="font-medium text-slate-900">E-mail institucional</p>
                  <a
                    href={`mailto:${INSTITUTIONAL_INFO.email}`}
                    className="text-sky-800 hover:underline"
                  >
                    {INSTITUTIONAL_INFO.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3 text-sm text-slate-700">
                <MessageCircle
                  className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div>
                  <p className="font-medium text-slate-900">WhatsApp</p>
                  <p className="text-slate-600 mb-2">{INSTITUTIONAL_INFO.whatsappDisplay}</p>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() =>
                      void trackConversionEvent('whatsapp_click', '/contato', 'contact-page-wa')
                    }
                    className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium text-white bg-emerald-700 rounded-lg hover:bg-emerald-800 transition-colors"
                  >
                    Abrir WhatsApp agora
                  </a>
                </div>
              </div>
            </div>

            <div className="p-6 rounded-xl border border-slate-200 bg-white space-y-2">
              <h3 className="text-sm font-semibold text-slate-900">Horário de atendimento</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Espaço preparado para confirmação dos horários oficiais de recebimento presencial pela
                equipe da cooperativa. Recomendamos agendamento prévio via formulário ou WhatsApp.
              </p>
            </div>
          </div>

          <div className="lg:col-span-7 bg-slate-50 border border-slate-200 rounded-xl p-6 sm:p-10">
            <LeadCaptureForm
              mode="contact"
              sourceSlug="contato-geral"
              title="Envie sua mensagem ou solicitação comercial"
              subtitle="Todos os contatos enviados aqui são armazenados com registro de consentimento LGPD."
              submitLabel="Enviar mensagem"
              onNavigate={onNavigate}
            />
          </div>
        </div>
      </section>
    </main>
  );
}

export function LgpdPage({ onNavigate }: { onNavigate: (path: RoutePath) => void }) {
  return (
    <main>
      <section className="bg-slate-50 border-b border-slate-200 py-14 lg:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-medium text-emerald-700 mb-3">
            Transparência e Conformidade · Lei nº 13.709/2018
          </p>
          <h1
            className="font-bold text-slate-900 tracking-tight leading-[1.12] mb-4"
            style={{ fontSize: 'clamp(2rem, 3.5vw, 2.75rem)' }}
          >
            Política de Privacidade e LGPD
          </h1>
          <p className="text-base text-slate-600 leading-relaxed">
            Como a Coopersilício coleta, protege e trata os dados enviados nos formulários deste
            portal.
          </p>
        </div>
      </section>

      <section className="py-14 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 text-sm sm:text-base text-slate-700 leading-relaxed">
          <div className="space-y-2">
            <h2 className="text-lg font-semibold text-slate-900">1. Finalidade da Coleta</h2>
            <p>
              Os dados informados nos formulários (nome, e-mail, WhatsApp, organização e área de
              interesse) são utilizados exclusivamente para responder às solicitações comerciais,
              disponibilizar materiais educativos solicitados e enviar novidades autorizadas.
            </p>
          </div>
          <div className="space-y-2">
            <h2 className="text-lg font-semibold text-slate-900">
              2. Consentimento Registrado e Segurança
            </h2>
            <p>
              Cada envio exige aceite explícito do titular e registra a versão da política e a data
              do servidor. Os registros ficam protegidos por regras de acesso restritas à equipe
              administrativa autorizada da Coopersilício.
            </p>
          </div>
          <div className="space-y-2">
            <h2 className="text-lg font-semibold text-slate-900">
              3. Direitos do Titular e Descadastramento
            </h2>
            <p>
              Você pode solicitar confirmação, correção ou exclusão dos seus contatos a qualquer
              momento através da página de descadastramento ou pelo e-mail{' '}
              <a
                href={`mailto:${INSTITUTIONAL_INFO.email}`}
                className="text-sky-800 underline"
              >
                {INSTITUTIONAL_INFO.email}
              </a>
              .
            </p>
          </div>

          <div className="pt-2">
            <button
              type="button"
              onClick={() => onNavigate('/descadastro')}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-slate-900 rounded-lg hover:bg-slate-800 transition-colors"
            >
              <ShieldCheck className="w-4 h-4" aria-hidden="true" />
              Ir para Descadastramento de Comunicações
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}

export function DescadastroPage({ onNavigate }: { onNavigate: (path: RoutePath) => void }) {
  const [email, setEmail] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [reason, setReason] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [protocolId, setProtocolId] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setSubmitting(true);
    try {
      const id = await submitOptOut({ email, whatsapp, reason });
      setProtocolId(id);
    } catch (err) {
      setErrorMsg(
        err instanceof Error ? err.message : 'Não foi possível registrar o descadastramento.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main>
      <section className="bg-slate-50 border-b border-slate-200 py-14 lg:py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-medium text-sky-800 mb-3">Gestão de Consentimento · LGPD</p>
          <h1
            className="font-bold text-slate-900 tracking-tight leading-[1.12] mb-4"
            style={{ fontSize: 'clamp(2rem, 3.5vw, 2.75rem)' }}
          >
            Descadastramento de Comunicações
          </h1>
          <p className="text-base text-slate-600 leading-relaxed">
            Se não deseja mais receber novidades, materiais ou contatos da Coopersilício, registre
            abaixo sua solicitação de revogação de consentimento.
          </p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          {protocolId ? (
            <div className="p-8 rounded-xl border border-emerald-200 bg-emerald-50 space-y-4">
              <div className="flex items-start gap-3">
                <CheckCircle2
                  className="w-6 h-6 text-emerald-700 shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div className="space-y-1.5">
                  <h2 className="text-lg font-semibold text-slate-900">
                    Solicitação de descadastramento registrada
                  </h2>
                  <p className="text-sm text-slate-700 leading-relaxed">
                    Seu pedido foi gravado com segurança em nossa fila de atendimento LGPD e será
                    processado pela equipe responsável para cessar comunicações futuras.
                  </p>
                  <p className="text-xs font-mono text-slate-600 tabular-nums">
                    Protocolo LGPD: {protocolId}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('/')}
                className="px-4 py-2 text-sm font-medium text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-50"
              >
                Voltar à página inicial
              </button>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="p-6 sm:p-10 rounded-xl border border-slate-200 bg-slate-50 space-y-5"
              noValidate
            >
              {errorMsg && (
                <div
                  role="alert"
                  className="flex items-start gap-2.5 p-3.5 rounded-lg bg-red-50 border border-red-200 text-sm text-red-800"
                >
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{errorMsg}</span>
                </div>
              )}

              <div>
                <label htmlFor="optout-email" className="block text-sm font-medium text-slate-700 mb-1.5">
                  E-mail cadastrado *
                </label>
                <input
                  id="optout-email"
                  type="email"
                  required
                  maxLength={160}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="seu@email.com"
                  className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-700"
                />
              </div>

              <div>
                <label htmlFor="optout-wa" className="block text-sm font-medium text-slate-700 mb-1.5">
                  WhatsApp (opcional, caso deseje remover também deste canal)
                </label>
                <input
                  id="optout-wa"
                  type="tel"
                  maxLength={32}
                  value={whatsapp}
                  onChange={(e) => setWhatsapp(e.target.value)}
                  placeholder="(19) 99999-9999"
                  className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-700"
                />
              </div>

              <div>
                <label htmlFor="optout-reason" className="block text-sm font-medium text-slate-700 mb-1.5">
                  Motivo (opcional)
                </label>
                <textarea
                  id="optout-reason"
                  rows={3}
                  maxLength={500}
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                  placeholder="Opcional: nos ajude a melhorar nossas comunicações."
                  className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-700"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="px-6 py-3 text-sm font-medium text-white bg-slate-900 rounded-lg hover:bg-slate-800 disabled:opacity-60 transition-colors"
              >
                {submitting ? 'Registrando solicitação...' : 'Confirmar descadastramento'}
              </button>
            </form>
          )}
        </div>
      </section>
    </main>
  );
}
