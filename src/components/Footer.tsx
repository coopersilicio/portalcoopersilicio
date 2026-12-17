import { ALL_PORTAL_PAGES, INSTITUTIONAL_INFO } from '../data/portalContent';
import { buildWhatsAppUrl, trackConversionEvent } from '../services/leadService';
import { RoutePath } from '../types';

interface FooterProps {
  onNavigate: (path: RoutePath) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const whatsappHref = buildWhatsAppUrl(
    'Olá, equipe Coopersilício! Gostaria de mais informações sobre atendimento e coleta.'
  );

  return (
    <footer className="bg-slate-900 text-slate-300 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-slate-800">
          <div className="space-y-4">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/');
              }}
              className="text-xl font-bold text-white tracking-tight inline-block"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {INSTITUTIONAL_INFO.name}
            </a>
            <p className="text-sm text-slate-400 leading-relaxed">
              {INSTITUTIONAL_INFO.fullName}.
            </p>
            <div className="text-sm text-slate-400 space-y-1.5 pt-1">
              <p>{INSTITUTIONAL_INFO.address}</p>
              <p>
                E-mail:{' '}
                <a
                  href={`mailto:${INSTITUTIONAL_INFO.email}`}
                  className="text-slate-200 hover:text-emerald-400 transition-colors"
                >
                  {INSTITUTIONAL_INFO.email}
                </a>
              </p>
              <p>
                WhatsApp:{' '}
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    void trackConversionEvent('whatsapp_click', 'footer', 'whatsapp-footer')
                  }
                  className="text-slate-200 hover:text-emerald-400 transition-colors"
                >
                  {INSTITUTIONAL_INFO.whatsappDisplay}
                </a>
              </p>
            </div>
          </div>

          {ALL_PORTAL_PAGES.map((group) => (
            <div key={group.group}>
              <h3 className="text-sm font-semibold text-white mb-4">{group.group}</h3>
              <ul className="space-y-2.5 text-sm">
                {group.items.map((item) => (
                  <li key={item.path}>
                    <a
                      href={item.path}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(item.path);
                      }}
                      className="text-slate-400 hover:text-white transition-colors"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-400">
          <p>
            © {new Date().getFullYear()} Coopersilício · Campinas, SP · Economia Circular e
            Inclusão Produtiva.
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <a
              href="/lgpd"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/lgpd');
              }}
              className="hover:text-white transition-colors"
            >
              Política LGPD
            </a>
            <a
              href="/descadastro"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/descadastro');
              }}
              className="hover:text-white transition-colors"
            >
              Descadastrar e-mail/WhatsApp
            </a>
            <a
              href="/painel"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/painel');
              }}
              className="hover:text-emerald-400 transition-colors"
            >
              Painel Administrativo
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
