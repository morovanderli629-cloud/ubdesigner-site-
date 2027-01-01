import type { MouseEvent } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { buildWhatsAppUrl, Language, SITE_COPY } from '../data/translations';
import { trackEvent } from '../lib/analytics';
import { SEO_ROUTES, SeoRouteId } from '../lib/seo';

interface AboutProps {
  language: Language;
  onNavigate: (route: SeoRouteId) => void;
}

export function About({ language, onNavigate }: AboutProps) {
  const copy = SITE_COPY[language].about;
  const whatsappMsg = SITE_COPY[language].whatsappDefaultMsg;

  const handleLinkClick = (event: MouseEvent<HTMLAnchorElement>, route: SeoRouteId) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) {
      return;
    }
    event.preventDefault();
    onNavigate(route);
  };

  return (
    <section id="sobre" className="bg-white py-12 sm:py-14 lg:py-16">
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left institutional narrative */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <p className="text-sm font-medium text-[#7026C9]">{copy.eyebrow}</p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-[-0.025em] text-[#171725] sm:text-4xl [text-wrap:balance]">
              {copy.title}
            </h2>

            <p className="mt-6 text-base leading-relaxed text-[#666477]">{copy.p1}</p>
            <p className="mt-4 text-base leading-relaxed text-[#666477]">{copy.p2}</p>

            <div className="mt-8 border-t border-[#E6E2EE] pt-6">
              <h3 className="font-display text-base font-semibold text-[#171725]">
                {copy.audienceTitle}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#666477]">
                {copy.audienceBody}
              </p>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-4">
              <a
                href={buildWhatsAppUrl(whatsappMsg)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('whatsapp_click', { location: 'about' })}
                className="inline-flex min-h-[46px] items-center gap-2 rounded-lg bg-gradient-to-r from-[#7026C9] to-[#50169B] px-6 py-3 text-sm font-semibold text-white shadow-[0_4px_14px_rgba(80,22,155,0.22)] transition-all duration-200 hover:from-[#7E34D6] hover:to-[#5C1BA8] hover:shadow-[0_6px_18px_rgba(80,22,155,0.3)] whitespace-nowrap"
              >
                <span>{copy.cta}</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <div className="flex items-center gap-4 text-sm font-semibold text-[#7026C9]">
                <a
                  href={SEO_ROUTES.services.path[language]}
                  onClick={(e) => handleLinkClick(e, 'services')}
                  className="underline decoration-[#A77AE8]/60 underline-offset-4 transition-colors hover:text-[#50169B] hover:decoration-[#50169B]"
                >
                  {SITE_COPY[language].nav.services}
                </a>
                <a
                  href={SEO_ROUTES.portfolio.path[language]}
                  onClick={(e) => handleLinkClick(e, 'portfolio')}
                  className="underline decoration-[#A77AE8]/60 underline-offset-4 transition-colors hover:text-[#50169B] hover:decoration-[#50169B]"
                >
                  {SITE_COPY[language].nav.portfolio}
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right 6 core highlights */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <p className="mb-4 text-sm font-medium text-[#666477]">
              {copy.highlightsTitle}
            </p>
            <div className="grid grid-cols-1 gap-x-8 gap-y-0 divide-y divide-[#E6E2EE] border-y border-[#E6E2EE] sm:grid-cols-2 sm:divide-y-0">
              {copy.highlights.map((item) => (
                <div
                  key={item.number}
                  className="flex flex-col gap-2 py-6 sm:border-b sm:border-[#E6E2EE] sm:[&:nth-last-child(-n+2)]:border-b-0"
                >
                  <span className="font-display text-xs font-semibold text-[#A77AE8] tabular-nums">
                    {item.number}.
                  </span>
                  <h3 className="font-display text-lg font-semibold tracking-tight text-[#171725]">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#666477]">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
