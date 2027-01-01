import { motion } from 'framer-motion';
import { ArrowUpRight, Check } from 'lucide-react';
import { buildWhatsAppUrl, Language, SITE_COPY } from '../data/translations';
import { trackEvent } from '../lib/analytics';

interface ServicesProps {
  language: Language;
}

export function Services({ language }: ServicesProps) {
  const copy = SITE_COPY[language].services;

  return (
    <section
      id="servicos"
      className="border-t border-[#E6E2EE] bg-[#F7F5FA] py-12 sm:py-14 lg:py-16"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#7026C9]">{copy.eyebrow}</p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-[-0.025em] text-[#171725] sm:text-4xl [text-wrap:balance]">
              {copy.title}
            </h2>
          </div>
          <p className="max-w-md text-base leading-relaxed text-[#666477]">
            {copy.subtitle}
          </p>
        </div>

        {/* 8 structured service cards with description, benefits, and quote CTA */}
        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:mt-10">
          {copy.items.map((service, index) => {
            const isFeatured = 'featured' in service && Boolean(service.featured);
            const whatsappText =
              language === 'pt'
                ? `Olá, UB Designer! Tenho interesse em "${service.title}" e gostaria de solicitar um orçamento.`
                : language === 'es'
                  ? `¡Hola, UB Designer! Me interesa "${service.title}" y me gustaría solicitar un presupuesto.`
                  : `Hello UB Designer! I am interested in "${service.title}" and would like to request a quote.`;

            return (
              <motion.article
                key={service.number}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{
                  duration: 0.45,
                  delay: Math.min(index * 0.04, 0.2),
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={`flex flex-col justify-between rounded-2xl border p-7 transition-all duration-200 sm:p-8 ${
                  isFeatured
                    ? 'border-[#A77AE8]/30 bg-[#17182B] text-white shadow-[0_12px_32px_rgba(23,24,43,0.14)]'
                    : 'border-[#E6E2EE] bg-white text-[#171725] shadow-[0_2px_10px_rgba(23,24,43,0.03)] hover:border-[#A77AE8]/60 hover:shadow-[0_10px_28px_rgba(23,24,43,0.06)]'
                }`}
              >
                <div>
                  <span
                    className={`font-display text-sm font-semibold tabular-nums ${
                      isFeatured ? 'text-[#A77AE8]' : 'text-[#7026C9]'
                    }`}
                  >
                    {service.number}.
                  </span>

                  <h3
                    className={`mt-3 font-display text-xl font-bold tracking-tight sm:text-2xl ${
                      isFeatured ? 'text-white' : 'text-[#171725]'
                    }`}
                  >
                    {service.title}
                  </h3>

                  <p
                    className={`mt-3 text-base leading-relaxed ${
                      isFeatured ? 'text-white/80' : 'text-[#666477]'
                    }`}
                  >
                    {service.description}
                  </p>

                  <div className="mt-6">
                    <p
                      className={`text-xs font-semibold ${
                        isFeatured ? 'text-[#D2D2DF]' : 'text-[#50169B]'
                      }`}
                    >
                      {copy.benefitsLabel}
                    </p>
                    <ul className="mt-3 space-y-2">
                      {service.benefits.map((benefit) => (
                        <li
                          key={benefit}
                          className={`flex items-start gap-2.5 text-sm leading-snug ${
                            isFeatured ? 'text-white/85' : 'text-[#666477]'
                          }`}
                        >
                          <Check
                            className={`mt-0.5 h-4 w-4 shrink-0 ${
                              isFeatured ? 'text-[#A77AE8]' : 'text-[#7026C9]'
                            }`}
                            aria-hidden="true"
                          />
                          <span>{benefit}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div
                  className={`mt-8 border-t pt-5 ${
                    isFeatured ? 'border-white/12' : 'border-[#F1EEF7]'
                  }`}
                >
                  <a
                    href={buildWhatsAppUrl(whatsappText)}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() =>
                      trackEvent('whatsapp_click', {
                        location: 'service_card',
                        service: service.title,
                      })
                    }
                    className={`inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-lg px-4 py-2.5 text-sm font-semibold transition-all duration-200 whitespace-nowrap ${
                      isFeatured
                        ? 'bg-gradient-to-r from-[#7026C9] to-[#50169B] text-white shadow-[0_3px_12px_rgba(80,22,155,0.3)] hover:from-[#7E34D6] hover:to-[#5C1BA8] hover:shadow-[0_5px_16px_rgba(80,22,155,0.4)]'
                        : 'bg-[#17182B] text-white shadow-[0_2px_8px_rgba(23,24,43,0.12)] hover:bg-[#7026C9] hover:shadow-[0_4px_14px_rgba(80,22,155,0.24)]'
                    }`}
                  >
                    <span>{copy.quoteAction}</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </motion.article>
            );
          })}
        </div>

        <div className="mt-9 flex flex-col items-start justify-between gap-5 border-t border-[#E6E2EE] pt-7 sm:flex-row sm:items-center">
          <p className="text-base font-medium text-[#171725]">{copy.bottomPrompt}</p>
          <a
            href={buildWhatsAppUrl(SITE_COPY[language].whatsappDefaultMsg)}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent('whatsapp_click', { location: 'services_bottom' })}
            className="inline-flex min-h-[46px] items-center gap-2 rounded-lg bg-gradient-to-r from-[#7026C9] to-[#50169B] px-6 py-3 text-sm font-semibold text-white shadow-[0_4px_14px_rgba(80,22,155,0.22)] transition-all duration-200 hover:from-[#7E34D6] hover:to-[#5C1BA8] hover:shadow-[0_6px_18px_rgba(80,22,155,0.3)] whitespace-nowrap shrink-0"
          >
            <span>{copy.bottomCta}</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
