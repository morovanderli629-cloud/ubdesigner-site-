/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { About } from './components/About';
import { Contact } from './components/Contact';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { LegalDocType, LegalModal } from './components/LegalModal';
import { Portfolio } from './components/Portfolio';
import { ProcessSection } from './components/ProcessSection';
import { Services } from './components/Services';
import { Testimonials } from './components/Testimonials';
import { WhatsAppFloat } from './components/WhatsAppFloat';
import { Language, SITE_COPY } from './data/translations';
import { initAnalytics, trackEvent, trackPageView } from './lib/analytics';
import {
  applySeoMetadata,
  resolveRouteFromLocation,
  SEO_ROUTES,
  SeoRouteId,
} from './lib/seo';

const STORAGE_KEY = 'ub_design_lang';

function readInitialState(): { language: Language; route: SeoRouteId } {
  if (typeof window === 'undefined') {
    return { language: 'pt', route: 'home' };
  }
  const resolved = resolveRouteFromLocation(
    window.location.pathname,
    window.location.hash
  );
  if (resolved.language) {
    return { language: resolved.language, route: resolved.route };
  }
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    return {
      language: saved === 'en' ? 'en' : saved === 'es' ? 'es' : 'pt',
      route: resolved.route,
    };
  } catch {
    return { language: 'pt', route: resolved.route };
  }
}

export default function App() {
  const [initial] = useState(readInitialState);
  const [language, setLanguage] = useState<Language>(initial.language);
  const [activeRoute, setActiveRoute] = useState<SeoRouteId>(initial.route);
  const [legalDoc, setLegalDoc] = useState<LegalDocType>(null);

  useEffect(() => {
    initAnalytics();
  }, []);

  useEffect(() => {
    const routeConfig = SEO_ROUTES[activeRoute];
    applySeoMetadata(activeRoute, language);
    trackPageView(routeConfig.path[language], routeConfig.title[language]);

    try {
      window.localStorage.setItem(STORAGE_KEY, language);
    } catch {
      // Ignore storage errors in restricted contexts
    }
  }, [activeRoute, language]);

  // Scroll smoothly when user opens a deep friendly URL directly (e.g. /servicos, /en/contact)
  useEffect(() => {
    if (initial.route === 'home') return;
    const sectionId = SEO_ROUTES[initial.route].sectionId;
    const timer = window.setTimeout(() => {
      const target = document.getElementById(sectionId);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 120);
    return () => window.clearTimeout(timer);
  }, [initial.route]);

  const scrollToRoute = useCallback((route: SeoRouteId) => {
    const sectionId = SEO_ROUTES[route].sectionId;
    if (route === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleNavigate = useCallback(
    (route: SeoRouteId) => {
      setActiveRoute(route);
      const nextPath = SEO_ROUTES[route].path[language];
      if (window.location.pathname !== nextPath) {
        window.history.pushState({ route, language }, '', nextPath);
      }
      scrollToRoute(route);
    },
    [language, scrollToRoute]
  );

  const handleLanguageChange = useCallback(
    (nextLang: Language) => {
      if (nextLang === language) return;
      setLanguage(nextLang);
      const nextPath = SEO_ROUTES[activeRoute].path[nextLang];
      if (window.location.pathname !== nextPath) {
        window.history.pushState({ route: activeRoute, language: nextLang }, '', nextPath);
      }
      trackEvent('language_change', { language: nextLang, route: activeRoute });
    },
    [activeRoute, language]
  );

  useEffect(() => {
    const onPopState = () => {
      const resolved = resolveRouteFromLocation(
        window.location.pathname,
        window.location.hash
      );
      if (resolved.language) {
        setLanguage(resolved.language);
      }
      setActiveRoute(resolved.route);
      scrollToRoute(resolved.route);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, [scrollToRoute]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen overflow-x-clip bg-white text-[#171725]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-[#17182B] focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-white focus:shadow-lg"
        >
          {SITE_COPY[language].skipToContent}
        </a>
        <Header
          language={language}
          onLanguageChange={handleLanguageChange}
          onNavigate={handleNavigate}
        />
        <main id="main-content">
          <Hero
            language={language}
            onLanguageChange={handleLanguageChange}
            onNavigate={handleNavigate}
          />
          <About language={language} onNavigate={handleNavigate} />
          <Services language={language} />
          <Portfolio language={language} />
          <ProcessSection language={language} />
          <Testimonials language={language} />
          <FaqSection language={language} onNavigate={handleNavigate} />
          <Contact language={language} />
        </main>
        <Footer
          language={language}
          onLanguageChange={handleLanguageChange}
          onNavigate={handleNavigate}
          onOpenLegal={setLegalDoc}
        />
        <WhatsAppFloat language={language} />
        <LegalModal
          doc={legalDoc}
          language={language}
          onClose={() => setLegalDoc(null)}
        />
      </div>
    </MotionConfig>
  );
}
