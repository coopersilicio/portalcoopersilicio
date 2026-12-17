import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl, trackConversionEvent } from '../services/leadService';

interface WhatsAppFloatingButtonProps {
  currentPath: string;
}

export function WhatsAppFloatingButton({ currentPath }: WhatsAppFloatingButtonProps) {
  const href = buildWhatsAppUrl(
    `Olá, Coopersilício! Estou navegando pelo portal (${currentPath}) e gostaria de falar com a equipe.`
  );

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Conversar com a Coopersilício pelo WhatsApp"
      onClick={() =>
        void trackConversionEvent('whatsapp_click', currentPath, 'floating-whatsapp')
      }
      className="fixed bottom-5 right-5 z-30 inline-flex items-center gap-2.5 h-12 px-4 rounded-lg bg-emerald-700 text-white text-sm font-medium shadow-lg hover:bg-emerald-800 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
    >
      <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
      <span className="hidden sm:inline whitespace-nowrap">Falar no WhatsApp</span>
    </a>
  );
}
