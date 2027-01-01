import type { MouseEvent } from 'react';
import { motion } from 'framer-motion';
import { ArrowDownRight, ArrowUpRight, Globe } from 'lucide-react';
import {
  buildWhatsAppUrl,
  HERO_MEDIA,
  Language,
  SITE_COPY,
} from '../data/translations';
import { trackEvent } from '../lib/analytics';
import { SEO_ROUTES, SeoRouteId } from '../lib/seo';
import { MediaFrame } from './MediaFrame';

interface HeroProps {
  language: Language;
  onLanguageChange: (lang: Language) => void;
  onNavigate: (route: SeoRouteId) => void;
}

export function Hero({ language, onLanguageChange, onNavigate }: HeroProps) {
  const copy = SITE_COPY[language];

  const handlePortfolioClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) {
      return;
    }
    event.preventDefault();
    onNavigate('portfolio');
  };

  return (
    <section id="inicio" className="bg-white">
      <div className="mx-auto max-w-6xl px-6 pb-10 pt-5 sm:pt-6 lg:px-8 lg:pb-12 lg:pt-7">
        {/* Regional line + crisp PT/EN switcher */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E6E2EE] pb-3.5"
        >
          <p className="text-sm font-medium text-[#666477]">{copy.hero.regionLine}</p>

          <div
            role="group"
            aria-label={language === 'pt' ? 'Selecionar idioma' : 'Select language'}
            className="inline-flex items-center gap-2"
          >
            <Globe className="h-4 w-4 text-[#A77AE8]" aria-hidden="true" />
            <div className="inline-flex rounded-lg border border-[#E6E2EE] bg-[#F7F5FA] p-0.5">
              {(['pt', 'en'] as const).map((lang) => {
                const active = language === lang;
                return (
                  <button
                    key={lang}
                    type="button"
                    aria-pressed={active}
                    onClick={() => onLanguageChange(lang)}
                    className={`min-h-[32px] rounded-md px-3 text-xs font-semibold transition-all duration-150 whitespace-nowrap shrink-0 ${
                      active
                        ? 'bg-[#7026C9] text-white shadow-[0_1px_4px_rgba(80,22,155,0.22)]'
                        : 'text-[#666477] hover:text-[#7026C9]'
                    }`}
                  >
                    {lang === 'pt' ? 'PT' : 'EN'}
                  </button>
                );
              })}
            </div>
          </div>
        </motion.div>

        {/* Hero headline + strategic description & dual CTA */}
        <div className="mt-6 grid grid-cols-1 items-end gap-8 lg:mt-7 lg:grid-cols-12 lg:gap-12">
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
            className="font-display font-bold tracking-[-0.03em] text-[#171725] lg:col-span-7 [text-wrap:balance]"
            style={{ fontSize: 'clamp(2.25rem, 4.2vw, 3.65rem)', lineHeight: 1.07 }}
          >
            {copy.hero.headline}
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col gap-6 lg:col-span-5"
          >
            <p className="text-base leading-relaxed text-[#666477] sm:text-[17px]">
              {copy.hero.subheadline}
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <a
                href={buildWhatsAppUrl(copy.whatsappDefaultMsg)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('whatsapp_click', { location: 'hero' })}
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#7026C9] to-[#50169B] px-6 py-3 text-sm font-semibold text-white shadow-[0_4px_14px_rgba(80,22,155,0.22)] transition-all duration-200 hover:from-[#7E34D6] hover:to-[#5C1BA8] hover:shadow-[0_6px_18px_rgba(80,22,155,0.3)] whitespace-nowrap shrink-0"
              >
                <span>{copy.hero.primaryCta}</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={SEO_ROUTES.portfolio.path[language]}
                onClick={handlePortfolioClick}
                className="inline-flex min-h-[46px] items-center justify-center gap-1.5 rounded-lg border border-[#D4CFE0] bg-white px-5 py-3 text-sm font-semibold text-[#171725] transition-all duration-200 hover:border-[#7026C9] hover:bg-[#F7F5FA] hover:text-[#7026C9] whitespace-nowrap shrink-0"
              >
                <span>{copy.hero.secondaryCta}</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </motion.div>
        </div>

        {/* Multi-device editorial showcase: Desktop + Tablet + Smartphones */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
          className="mt-8 grid grid-cols-1 gap-4 lg:mt-9 lg:grid-cols-12 lg:gap-5"
        >
          {/* Main desktop display */}
          <figure className="overflow-hidden rounded-2xl border border-[#E6E2EE] bg-[#F7F5FA] shadow-[0_4px_20px_rgba(23,24,43,0.04)] lg:col-span-8">
            <MediaFrame
              src={HERO_MEDIA.desktop.src}
              webpSrc={HERO_MEDIA.desktop.webp}
              width={HERO_MEDIA.desktop.width}
              height={HERO_MEDIA.desktop.height}
              alt={HERO_MEDIA.desktop.alt[language]}
              title="UB Designer"
              priority
              className="aspect-[16/10] w-full lg:h-full"
            />
          </figure>

          {/* Secondary tablet + smartphone stack */}
          <div className="grid grid-cols-2 gap-4 lg:col-span-4 lg:grid-cols-1 lg:gap-5">
            <figure className="overflow-hidden rounded-2xl border border-[#E6E2EE] bg-[#17182B] shadow-[0_4px_20px_rgba(23,24,43,0.04)]">
              <MediaFrame
                src={HERO_MEDIA.tabletMobile.src}
                webpSrc={HERO_MEDIA.tabletMobile.webp}
                width={HERO_MEDIA.tabletMobile.width}
                height={HERO_MEDIA.tabletMobile.height}
                alt={HERO_MEDIA.tabletMobile.alt[language]}
                title="Tablet & Mobile"
                className="aspect-[16/10] w-full"
              />
            </figure>

            <figure className="overflow-hidden rounded-2xl border border-[#E6E2EE] bg-[#F7F5FA] shadow-[0_4px_20px_rgba(23,24,43,0.04)]">
              <MediaFrame
                src={HERO_MEDIA.mobileGrid.src}
                webpSrc={HERO_MEDIA.mobileGrid.webp}
                width={HERO_MEDIA.mobileGrid.width}
                height={HERO_MEDIA.mobileGrid.height}
                alt={HERO_MEDIA.mobileGrid.alt[language]}
                title="Smartphones"
                className="aspect-[16/10] w-full"
              />
            </figure>
          </div>
        </motion.div>

        {/* Quiet device captions */}
        <div className="mt-4 grid grid-cols-1 gap-2 text-xs font-medium text-[#666477] sm:grid-cols-3">
          <p>{copy.hero.showcaseCaptionDesktop}</p>
          <p className="sm:text-center">{copy.hero.showcaseCaptionTablet}</p>
          <p className="sm:text-right">{copy.hero.showcaseCaptionMobile}</p>
        </div>
      </div>

      {/* Subtle architectural marquee divider */}
      <div
        aria-hidden="true"
        className="w-full overflow-hidden border-y border-[#E6E2EE] bg-[#F7F5FA] py-4"
      >
        <div className="marquee-track flex items-center gap-8 text-sm font-medium text-[#666477]">
          {[...copy.hero.marquee, ...copy.hero.marquee].map((item, idx) => (
            <div key={`${item}-${idx}`} className="flex items-center gap-8 whitespace-nowrap">
              <span>{item}</span>
              <span className="text-[#A77AE8]">·</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
