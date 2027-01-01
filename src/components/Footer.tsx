import type { MouseEvent } from 'react';
import { ArrowUpRight } from 'lucide-react';
import {
  buildWhatsAppUrl,
  CONTACT,
  Language,
  SITE_COPY,
} from '../data/translations';
import { trackEvent } from '../lib/analytics';
import { SEO_ROUTES, SeoRouteId } from '../lib/seo';
import { LegalDocType } from './LegalModal';
import { UbLogo } from './UbLogo';

interface FooterProps {
  language: Language;
  onLanguageChange: (lang: Language) => void;
  onNavigate: (route: SeoRouteId) => void;
  onOpenLegal: (doc: Exclude<LegalDocType, null>) => void;
}

export function Footer({
  language,
  onLanguageChange,
  onNavigate,
  onOpenLegal,
}: FooterProps) {
  const copy = SITE_COPY[language];
  const footer = copy.footer;
  const year = new Date().getFullYear();

  const navLinks: Array<{ route: SeoRouteId; label: string; href: string }> = [
    { route: 'about', label: copy.nav.about, href: SEO_ROUTES.about.path[language] },
    { route: 'services', label: copy.nav.services, href: SEO_ROUTES.services.path[language] },
    { route: 'portfolio', label: copy.nav.portfolio, href: SEO_ROUTES.portfolio.path[language] },
    { route: 'process', label: copy.nav.process, href: SEO_ROUTES.process.path[language] },
    { route: 'faq', label: copy.nav.faq, href: SEO_ROUTES.faq.path[language] },
    { route: 'contact', label: copy.nav.contact, href: SEO_ROUTES.contact.path[language] },
  ];

  const handleLinkClick = (event: MouseEvent<HTMLAnchorElement>, route: SeoRouteId) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) {
      return;
    }
    event.preventDefault();
    onNavigate(route);
  };

  return (
    <footer className="border-t border-[#A77AE8]/25 bg-[#17182B] pb-20 pt-12 text-white sm:pb-14 lg:pb-12">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand column */}
          <div className="lg:col-span-4">
            <a
              href={SEO_ROUTES.home.path[language]}
              onClick={(e) => handleLinkClick(e, 'home')}
              aria-label={copy.brandHomeAria}
              className="inline-flex items-center"
            >
              <UbLogo size="lg" />
            </a>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/75">
              {footer.description}
            </p>
            <p className="mt-4 text-xs text-white/60">{CONTACT.location[language]}</p>
          </div>

          {/* Navigation column */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-sm font-semibold text-white">
              {footer.navTitle}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-white/75">
              {navLinks.map((link) => (
                <li key={link.route}>
                  <a
                    href={link.href}
                    onClick={(e) => handleLinkClick(e, link.route)}
                    className="transition-colors hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* All 8 services column */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-semibold text-white">
              {footer.servicesTitle}
            </h3>
            <ul className="mt-4 space-y-2 text-sm text-white/75">
              {copy.services.items.map((service) => (
                <li key={service.number}>
                  <a
                    href={SEO_ROUTES.services.path[language]}
                    onClick={(e) => handleLinkClick(e, 'services')}
                    className="transition-colors hover:text-white"
                  >
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact, Social & Language column */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-semibold text-white">
              {footer.contactTitle}
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-white/80">
              <li>
                <a
                  href={buildWhatsAppUrl(copy.whatsappDefaultMsg)}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent('whatsapp_click', { location: 'footer' })}
                  className="inline-flex items-center gap-1 transition-colors hover:text-white tabular-nums"
                >
                  <span>{CONTACT.whatsappDisplay}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${CONTACT.email}`}
                  onClick={() => trackEvent('email_click', { location: 'footer' })}
                  className="break-all transition-colors hover:text-white"
                >
                  {CONTACT.email}
                </a>
              </li>
              <li className="text-white/60">{footer.instagramText}</li>
            </ul>

            <h3 className="mt-7 font-display text-sm font-semibold text-white">
              {footer.socialTitle}
            </h3>
            <div
              role="group"
              aria-label={copy.hero.selectLangAria}
              className="mt-3 inline-flex rounded-lg bg-white/10 p-0.5"
            >
              {(['pt', 'en', 'es'] as const).map((lang) => {
                const active = language === lang;
                const fullName =
                  lang === 'pt' ? 'Português' : lang === 'es' ? 'Español' : 'English';
                return (
                  <button
                    key={lang}
                    type="button"
                    aria-pressed={active}
                    aria-label={fullName}
                    onClick={() => onLanguageChange(lang)}
                    className={`min-h-[36px] min-w-[40px] rounded-md px-3 text-xs font-semibold uppercase transition-colors ${
                      active
                        ? 'bg-[#7026C9] text-white shadow-[0_2px_8px_rgba(80,22,155,0.28)]'
                        : 'text-[#D2D2DF] hover:text-white'
                    }`}
                  >
                    {lang}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col justify-between gap-4 border-t border-white/12 pt-6 text-xs text-white/65 sm:flex-row sm:items-center">
          <p>
            © {year} UB Designer. {footer.rights}
          </p>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <button
              type="button"
              onClick={() => onOpenLegal('privacy')}
              className="transition-colors hover:text-white"
            >
              {footer.privacy}
            </button>
            <button
              type="button"
              onClick={() => onOpenLegal('terms')}
              className="transition-colors hover:text-white"
            >
              {footer.terms}
            </button>
            <span className="text-white/50">{footer.region}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
