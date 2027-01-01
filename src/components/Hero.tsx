import type { MouseEvent } from 'react';
import { motion } from 'framer-motion';
import { ArrowDownRight, ArrowUpRight, Globe } from 'lucide-react';
import {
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

const LANGUAGE_NAMES: Record<Language, string> = {
  pt: 'Português',
  en: 'English',
  es: 'Español',
};

export function Hero({ language, onLanguageChange, onNavigate }: HeroProps) {
  const copy = SITE_COPY[language];

  const handleRouteClick = (event: MouseEvent<HTMLAnchorElement>, route: SeoRouteId) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) {
      return;
    }
    event.preventDefault();
    onNavigate(route);
  };

  return (
    <section id="inicio" className="bg-white">
      <div className="mx-auto max-w-6xl px-5 pb-10 pt-5 sm:px-6 sm:pt-6 lg:px-8 lg:pb-12 lg:pt-8">
        {/* Regional positioning line + discreet PT / EN / ES switcher */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E6E2EE] pb-3.5"
        >
          <p className="text-xs font-medium text-[#666477] sm:text-sm">
            {copy.hero.regionLine}
          </p>

          <div
            role="group"
            aria-label={copy.hero.selectLangAria}
            className="inline-flex shrink-0 items-center gap-2"
          >
            <Globe className="h-4 w-4 text-[#A77AE8]" aria-hidden="true" />
            <div className="inline-flex rounded-lg border border-[#E6E2EE] bg-[#F7F5FA] p-0.5">
              {(['pt', 'en', 'es'] as const).map((lang) => {
                const active = language === lang;
                return (
                  <button
                    key={lang}
                    type="button"
                    aria-pressed={active}
                    aria-label={LANGUAGE_NAMES[lang]}
                    onClick={() => onLanguageChange(lang)}
                    className={`min-h-[34px] min-w-[38px] shrink-0 whitespace-nowrap rounded-md px-2.5 text-xs font-semibold uppercase transition-all duration-150 sm:min-h-[32px] sm:px-3 ${
                      active
                        ? 'bg-[#7026C9] text-white shadow-[0_1px_4px_rgba(80,22,155,0.22)]'
                        : 'text-[#666477] hover:text-[#7026C9]'
                    }`}
                  >
                    {lang.toUpperCase()}
                  </button>
                );
              })}
            </div>
          </div>
        </motion.div>

        {/* Hero headline + value proposition & clean CTA pair */}
        <div className="mt-7 grid grid-cols-1 items-end gap-7 lg:mt-8 lg:grid-cols-12 lg:gap-12">
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
            className="font-display font-bold tracking-[-0.03em] text-[#171725] lg:col-span-7 [text-wrap:balance]"
            style={{ fontSize: 'clamp(2.1rem, 4.3vw, 3.7rem)', lineHeight: 1.06 }}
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

            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3.5">
              <a
                href={SEO_ROUTES.contact.path[language]}
                onClick={(e) => {
                  trackEvent('quote_cta_click', { location: 'hero' });
                  handleRouteClick(e, 'contact');
                }}
                className="inline-flex min-h-[48px] shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-gradient-to-r from-[#7026C9] to-[#50169B] px-6 py-3 text-sm font-semibold text-white shadow-[0_4px_14px_rgba(80,22,155,0.22)] transition-all duration-200 hover:from-[#7E34D6] hover:to-[#5C1BA8] hover:shadow-[0_6px_18px_rgba(80,22,155,0.3)]"
              >
                <span>{copy.hero.primaryCta}</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={SEO_ROUTES.portfolio.path[language]}
                onClick={(e) => handleRouteClick(e, 'portfolio')}
                className="inline-flex min-h-[48px] shrink-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-lg border border-[#D4CFE0] bg-white px-5 py-3 text-sm font-semibold text-[#171725] transition-all duration-200 hover:border-[#7026C9] hover:bg-[#F7F5FA] hover:text-[#7026C9]"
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
          className="mt-8 grid grid-cols-1 items-stretch gap-4 lg:mt-10 lg:grid-cols-12 lg:gap-5"
        >
          {/* Main desktop display */}
          <figure className="overflow-hidden rounded-2xl border border-[#E6E2EE] bg-[#F7F5FA] shadow-[0_6px_24px_rgba(23,24,43,0.05)] lg:col-span-8">
            <MediaFrame
              src={HERO_MEDIA.desktop.src}
              webpSrc={HERO_MEDIA.desktop.webp}
              width={HERO_MEDIA.desktop.width}
              height={HERO_MEDIA.desktop.height}
              alt={HERO_MEDIA.desktop.alt[language]}
              title={copy.hero.showcaseFallbackDesktop}
              priority
              className="aspect-[16/10] w-full lg:h-full lg:min-h-[420px]"
            />
          </figure>

          {/* Secondary tablet + smartphone stack aligned to main height */}
          <div className="grid grid-cols-2 gap-4 lg:col-span-4 lg:flex lg:flex-col lg:gap-5">
            <figure className="overflow-hidden rounded-2xl border border-[#E6E2EE] bg-[#17182B] shadow-[0_6px_24px_rgba(23,24,43,0.05)] lg:flex-1">
              <MediaFrame
                src={HERO_MEDIA.tabletMobile.src}
                webpSrc={HERO_MEDIA.tabletMobile.webp}
                width={HERO_MEDIA.tabletMobile.width}
                height={HERO_MEDIA.tabletMobile.height}
                alt={HERO_MEDIA.tabletMobile.alt[language]}
                title={copy.hero.showcaseFallbackTablet}
                className="aspect-[4/3] w-full sm:aspect-[16/10] lg:h-full lg:aspect-auto"
              />
            </figure>

            <figure className="overflow-hidden rounded-2xl border border-[#E6E2EE] bg-[#F7F5FA] shadow-[0_6px_24px_rgba(23,24,43,0.05)] lg:flex-1">
              <MediaFrame
                src={HERO_MEDIA.mobileGrid.src}
                webpSrc={HERO_MEDIA.mobileGrid.webp}
                width={HERO_MEDIA.mobileGrid.width}
                height={HERO_MEDIA.mobileGrid.height}
                alt={HERO_MEDIA.mobileGrid.alt[language]}
                title={copy.hero.showcaseFallbackMobile}
                className="aspect-[4/3] w-full sm:aspect-[16/10] lg:h-full lg:aspect-auto"
              />
            </figure>
          </div>
        </motion.div>

        {/* Quiet device captions */}
        <div className="mt-4 grid grid-cols-1 gap-1.5 text-xs font-medium text-[#666477] sm:grid-cols-3 sm:gap-2">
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
