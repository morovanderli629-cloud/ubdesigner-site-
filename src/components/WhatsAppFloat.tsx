import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl, Language, SITE_COPY } from '../data/translations';
import { trackEvent } from '../lib/analytics';

interface WhatsAppFloatProps {
  language: Language;
}

export function WhatsAppFloat({ language }: WhatsAppFloatProps) {
  const copy = SITE_COPY[language];

  return (
    <a
      href={buildWhatsAppUrl(copy.whatsappDefaultMsg)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={copy.floatingWhatsAppAria}
      onClick={() => trackEvent('whatsapp_click', { location: 'floating_button' })}
      className="fixed bottom-4 right-4 z-30 inline-flex h-11 w-11 items-center justify-center gap-2 rounded-full bg-[#25D366] text-sm font-semibold text-white shadow-[0_4px_14px_rgba(37,211,102,0.3)] ring-1 ring-white/25 transition-all duration-200 hover:scale-[1.03] hover:bg-[#1DA851] hover:shadow-[0_6px_18px_rgba(37,211,102,0.38)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#25D366] sm:bottom-5 sm:right-5 sm:h-11 sm:w-auto sm:px-4"
    >
      <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
      <span className="hidden whitespace-nowrap sm:inline">
        {copy.floatingWhatsAppLabel}
      </span>
    </a>
  );
}
