import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import { Language, SITE_COPY } from '../data/translations';

export type LegalDocType = 'privacy' | 'terms' | null;

interface LegalModalProps {
  doc: LegalDocType;
  language: Language;
  onClose: () => void;
}

export function LegalModal({ doc, language, onClose }: LegalModalProps) {
  useEffect(() => {
    if (!doc) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [doc, onClose]);

  const legalCopy = SITE_COPY[language].legal;
  const content = doc ? legalCopy[doc] : null;

  return (
    <AnimatePresence>
      {doc && content && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="legal-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#17182B]/75 p-4 backdrop-blur-sm sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            onClick={(event) => event.stopPropagation()}
            className="relative max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#E6E2EE] bg-white p-6 text-[#171725] shadow-[0_24px_60px_rgba(23,24,43,0.28)] sm:p-8"
          >
            <button
              type="button"
              aria-label={legalCopy.close}
              onClick={onClose}
              className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#E6E2EE] bg-white text-[#171725] transition-colors hover:border-[#7026C9] hover:bg-[#7026C9] hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>

            <h2
              id="legal-modal-title"
              className="pr-10 font-display text-2xl font-bold tracking-tight text-[#171725]"
            >
              {content.title}
            </h2>
            <p className="mt-1 text-xs font-medium text-[#666477]">{content.updated}</p>

            <div className="mt-6 divide-y divide-[#F1EEF7] border-t border-[#F1EEF7]">
              {content.sections.map((section) => (
                <div key={section.heading} className="py-5">
                  <h3 className="font-display text-sm font-semibold text-[#50169B]">
                    {section.heading}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#666477]">
                    {section.body}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-4 flex justify-end border-t border-[#F1EEF7] pt-5">
              <button
                type="button"
                onClick={onClose}
                className="inline-flex min-h-[40px] items-center justify-center rounded-lg bg-gradient-to-r from-[#7026C9] to-[#50169B] px-5 py-2 text-sm font-semibold text-white shadow-[0_3px_10px_rgba(80,22,155,0.22)] transition-all hover:from-[#7E34D6] hover:to-[#5C1BA8]"
              >
                {legalCopy.close}
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
