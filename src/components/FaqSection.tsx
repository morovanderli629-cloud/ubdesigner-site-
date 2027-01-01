import { useState, type MouseEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Minus, Plus } from 'lucide-react';
import { Language, SITE_COPY } from '../data/translations';
import { SEO_ROUTES, SeoRouteId } from '../lib/seo';

interface FaqSectionProps {
  language: Language;
  onNavigate: (route: SeoRouteId) => void;
}

export function FaqSection({ language, onNavigate }: FaqSectionProps) {
  const copy = SITE_COPY[language].faq;
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const handleLinkClick = (event: MouseEvent<HTMLAnchorElement>, route: SeoRouteId) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) {
      return;
    }
    event.preventDefault();
    onNavigate(route);
  };

  return (
    <section
      id="faq"
      className="border-t border-[#E6E2EE] bg-white py-12 sm:py-14 lg:py-16"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <p className="text-sm font-medium text-[#7026C9]">{copy.eyebrow}</p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-[-0.025em] text-[#171725] sm:text-4xl [text-wrap:balance]">
              {copy.title}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#666477]">
              {copy.subtitle}
            </p>
            <p className="mt-5 text-sm font-medium text-[#666477]">
              <a
                href={SEO_ROUTES.contact.path[language]}
                onClick={(e) => handleLinkClick(e, 'contact')}
                className="font-semibold text-[#7026C9] underline decoration-[#A77AE8]/60 underline-offset-4 transition-colors hover:text-[#50169B] hover:decoration-[#50169B]"
              >
                {language === 'pt'
                  ? 'Ir para o formulário de orçamento'
                  : 'Go to quote request form'}
              </a>
            </p>
          </div>

          <div className="divide-y divide-[#E6E2EE] border-y border-[#E6E2EE] lg:col-span-8">
            {copy.items.map((item, idx) => {
              const isOpen = openIndex === idx;
              const panelId = `faq-panel-${idx}`;
              const triggerId = `faq-trigger-${idx}`;

              return (
                <div key={item.q}>
                  <button
                    id={triggerId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="flex min-h-[60px] w-full items-center justify-between gap-4 py-5 text-left transition-colors hover:text-[#50169B]"
                  >
                    <span className="font-display text-base font-semibold tracking-tight text-[#171725] sm:text-[17px]">
                      <span className="mr-3 text-sm font-semibold text-[#A77AE8] tabular-nums">
                        {String(idx + 1).padStart(2, '0')}.
                      </span>
                      {item.q}
                    </span>
                    <span
                      className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-colors ${
                        isOpen
                          ? 'border-[#7026C9] bg-[#F7F5FA] text-[#7026C9]'
                          : 'border-[#E6E2EE] text-[#7026C9]'
                      }`}
                    >
                      {isOpen ? (
                        <Minus className="h-4 w-4" aria-hidden="true" />
                      ) : (
                        <Plus className="h-4 w-4" aria-hidden="true" />
                      )}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={panelId}
                        role="region"
                        aria-labelledby={triggerId}
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="pb-6 pl-9 pr-4 text-sm leading-relaxed text-[#666477] sm:text-base">
                          {item.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
