import { useEffect, useState, type MouseEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { Language, SITE_COPY } from '../data/translations';
import { trackEvent } from '../lib/analytics';
import { SEO_ROUTES, SeoRouteId } from '../lib/seo';
import { UbLogo } from './UbLogo';

interface HeaderProps {
  language: Language;
  onLanguageChange: (lang: Language) => void;
  onNavigate: (route: SeoRouteId) => void;
}

const LANGUAGE_NAMES: Record<Language, string> = {
  pt: 'Português',
  en: 'English',
  es: 'Español',
};

export function Header({ language, onLanguageChange, onNavigate }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const copy = SITE_COPY[language];

  const navLinks: Array<{ route: SeoRouteId; label: string; href: string }> = [
    { route: 'about', label: copy.nav.about, href: SEO_ROUTES.about.path[language] },
    { route: 'services', label: copy.nav.services, href: SEO_ROUTES.services.path[language] },
    { route: 'portfolio', label: copy.nav.portfolio, href: SEO_ROUTES.portfolio.path[language] },
    { route: 'process', label: copy.nav.process, href: SEO_ROUTES.process.path[language] },
    { route: 'faq', label: copy.nav.faq, href: SEO_ROUTES.faq.path[language] },
  ];

  const handleLinkClick = (event: MouseEvent<HTMLAnchorElement>, route: SeoRouteId) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) {
      return;
    }
    event.preventDefault();
    setMobileOpen(false);
    onNavigate(route);
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [mobileOpen]);

  return (
    <header
      className={`sticky top-0 z-40 w-full bg-[#17182B] text-white transition-all duration-200 ${
        scrolled
          ? 'border-b border-[#A77AE8]/25 shadow-[0_8px_24px_rgba(23,24,43,0.18)]'
          : 'border-b border-white/10'
      }`}
    >
      <div className="mx-auto flex h-[64px] max-w-6xl items-center justify-between gap-6 px-5 sm:h-[74px] sm:px-6 lg:gap-8 lg:px-8">
        {/* Zone 1: Original UB Designer logo */}
        <a
          href={SEO_ROUTES.home.path[language]}
          onClick={(e) => handleLinkClick(e, 'home')}
          aria-label={copy.brandHomeAria}
          className="inline-flex shrink-0 items-center py-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A77AE8]"
        >
          <UbLogo size="md" />
        </a>

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          aria-label={copy.nav.ariaMain}
          className="hidden items-center gap-7 text-sm font-medium text-[#D2D2DF] md:flex"
        >
          {navLinks.map((link) => (
            <a
              key={link.route}
              href={link.href}
              onClick={(e) => handleLinkClick(e, link.route)}
              className="relative shrink-0 whitespace-nowrap py-1 text-[#D2D2DF] transition-colors duration-150 after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:w-0 after:bg-[#A77AE8] after:transition-all after:duration-200 hover:text-white hover:after:w-full"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary CTA scrolling to quote form */}
        <div className="flex shrink-0 items-center gap-3">
          <a
            href={SEO_ROUTES.contact.path[language]}
            onClick={(e) => {
              trackEvent('quote_cta_click', { location: 'header' });
              handleLinkClick(e, 'contact');
            }}
            className="hidden min-h-[40px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg bg-gradient-to-r from-[#7026C9] to-[#50169B] px-4 py-2 text-xs font-semibold text-white shadow-[0_2px_12px_rgba(80,22,155,0.28)] transition-all duration-200 hover:from-[#7E34D6] hover:to-[#5C1BA8] hover:shadow-[0_4px_16px_rgba(80,22,155,0.38)] sm:inline-flex"
          >
            <span>{copy.nav.cta}</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>

          <button
            type="button"
            aria-label={mobileOpen ? copy.nav.ariaCloseMenu : copy.nav.ariaOpenMenu}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-white/20 text-white transition-colors hover:border-[#A77AE8] hover:bg-white/10 md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            id="mobile-navigation-drawer"
            aria-label={copy.nav.ariaMobile}
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="border-b border-[#A77AE8]/25 bg-[#17182B] px-5 pb-6 pt-2 shadow-[0_18px_40px_rgba(12,13,26,0.38)] sm:px-6 md:hidden"
          >
            <div className="flex flex-col divide-y divide-white/10">
              {navLinks.map((link) => (
                <a
                  key={link.route}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.route)}
                  className="flex min-h-[48px] items-center text-base font-medium text-white/90 transition-colors hover:text-[#A77AE8]"
                >
                  {link.label}
                </a>
              ))}
              <a
                href={SEO_ROUTES.contact.path[language]}
                onClick={(e) => handleLinkClick(e, 'contact')}
                className="flex min-h-[48px] items-center text-base font-medium text-white/90 transition-colors hover:text-[#A77AE8]"
              >
                {copy.nav.contact}
              </a>
            </div>

            <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-4">
              <span className="text-xs font-medium text-[#D2D2DF]">
                {copy.nav.languageLabel}
              </span>
              <div
                role="group"
                aria-label={copy.hero.selectLangAria}
                className="inline-flex rounded-lg bg-white/10 p-0.5"
              >
                {(['pt', 'en', 'es'] as const).map((lang) => {
                  const active = language === lang;
                  return (
                    <button
                      key={lang}
                      type="button"
                      aria-pressed={active}
                      aria-label={LANGUAGE_NAMES[lang]}
                      onClick={() => onLanguageChange(lang)}
                      className={`min-h-[40px] min-w-[46px] rounded-md px-3 text-xs font-semibold uppercase transition-colors ${
                        active
                          ? 'bg-[#7026C9] text-white'
                          : 'text-white/75 hover:text-white'
                      }`}
                    >
                      {lang}
                    </button>
                  );
                })}
              </div>
            </div>

            <a
              href={SEO_ROUTES.contact.path[language]}
              onClick={(e) => {
                trackEvent('quote_cta_click', { location: 'header_mobile' });
                handleLinkClick(e, 'contact');
              }}
              className="mt-4 inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#7026C9] to-[#50169B] px-5 py-3 text-sm font-semibold text-white shadow-[0_3px_12px_rgba(80,22,155,0.26)] transition-all hover:from-[#7E34D6] hover:to-[#5C1BA8]"
            >
              <span>{copy.nav.cta}</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
