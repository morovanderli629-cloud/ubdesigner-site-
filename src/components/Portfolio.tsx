import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, ExternalLink, X } from 'lucide-react';
import {
  buildWhatsAppUrl,
  CONCEPT_PROJECTS,
  ConceptCategoryKey,
  ConceptProject,
  Language,
  SITE_COPY,
} from '../data/translations';
import { trackEvent } from '../lib/analytics';
import { MediaFrame } from './MediaFrame';

interface PortfolioProps {
  language: Language;
}

const CATEGORY_KEYS: ConceptCategoryKey[] = [
  'all',
  'websites',
  'ecommerce',
  'branding',
  'social',
];

export function Portfolio({ language }: PortfolioProps) {
  const [activeCategory, setActiveCategory] = useState<ConceptCategoryKey>('all');
  const [selectedProject, setSelectedProject] = useState<ConceptProject | null>(null);
  const copy = SITE_COPY[language].portfolio;

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'all') return CONCEPT_PROJECTS;
    return CONCEPT_PROJECTS.filter((project) => project.categoryKey === activeCategory);
  }, [activeCategory]);

  useEffect(() => {
    if (!selectedProject) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSelectedProject(null);
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedProject]);

  return (
    <section
      id="projetos"
      className="border-t border-[#E6E2EE] bg-white py-12 sm:py-14 lg:py-16"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#7026C9]">{copy.eyebrow}</p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-[-0.025em] text-[#171725] sm:text-4xl [text-wrap:balance]">
              {copy.title}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#666477]">
              {copy.subtitle}
            </p>
          </div>

          <div
            role="tablist"
            aria-label={
              language === 'pt'
                ? 'Filtrar projetos por categoria'
                : 'Filter projects by category'
            }
            className="flex flex-wrap items-center gap-1 rounded-xl border border-[#E6E2EE] bg-[#F7F5FA] p-1"
          >
            {CATEGORY_KEYS.map((key) => {
              const isActive = key === activeCategory;
              return (
                <button
                  key={key}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(key)}
                  className={`min-h-[38px] rounded-lg px-3.5 py-2 text-xs font-semibold transition-all duration-150 whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'bg-[#7026C9] text-white shadow-[0_2px_8px_rgba(80,22,155,0.22)]'
                      : 'text-[#666477] hover:text-[#7026C9]'
                  }`}
                >
                  {copy.categories[key]}
                </button>
              );
            })}
          </div>
        </div>

        {/* Media-first Bento grid differentiating real projects vs visual concepts */}
        <motion.div
          layout
          className="mt-8 grid grid-cols-1 gap-7 md:grid-cols-2 lg:mt-10 lg:grid-cols-12 lg:gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => {
              const isWide = activeCategory === 'all' && index === 0;
              const spanClass = isWide
                ? 'md:col-span-2 lg:col-span-12'
                : 'md:col-span-1 lg:col-span-6';
              const aspectClass = isWide
                ? 'aspect-[16/10] sm:aspect-[16/9] lg:aspect-[16/7]'
                : 'aspect-[16/10]';
              const typeLabel = copy.typeLabels[project.projectType];

              return (
                <motion.article
                  layout
                  key={project.id}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  className={`group flex flex-col ${spanClass}`}
                >
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="flex h-full flex-col text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7026C9]"
                  >
                    <div className="overflow-hidden rounded-2xl border border-[#E6E2EE] bg-[#F7F5FA] shadow-[0_4px_16px_rgba(23,24,43,0.04)] transition-all duration-300 group-hover:border-[#A77AE8]/60 group-hover:shadow-[0_14px_34px_rgba(23,24,43,0.1)]">
                      <MediaFrame
                        src={project.image}
                        webpSrc={project.webp}
                        width={project.width}
                        height={project.height}
                        alt={project.imageAlt[language]}
                        title={project.title[language]}
                        className={aspectClass}
                        imgClassName="transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                      />
                    </div>

                    <div className="mt-5 flex flex-1 flex-col justify-between">
                      <div>
                        <p className="text-xs font-medium text-[#666477]">
                          <span className="font-semibold text-[#7026C9]">{typeLabel}</span>
                          <span className="mx-2 text-[#C8C6D4]" aria-hidden="true">
                            ·
                          </span>
                          <span>{project.categoryLabel[language]}</span>
                          <span className="mx-2 text-[#C8C6D4]" aria-hidden="true">
                            ·
                          </span>
                          <span>{project.deviceLabel[language]}</span>
                        </p>

                        <h3 className="mt-2 font-display text-xl font-bold tracking-tight text-[#171725] transition-colors group-hover:text-[#50169B] sm:text-2xl">
                          {project.title[language]}
                        </h3>

                        <p className="mt-2 max-w-2xl text-base leading-relaxed text-[#666477]">
                          {project.summary[language]}
                        </p>
                      </div>

                      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#F1EEF7] pt-4">
                        <span className="text-xs font-medium text-[#666477]">
                          {project.services[language].slice(0, 3).join(' · ')}
                        </span>
                        <span className="inline-flex items-center gap-1 text-sm font-semibold text-[#7026C9] transition-transform duration-150 group-hover:translate-x-0.5 whitespace-nowrap shrink-0">
                          {copy.viewDetails}
                          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                        </span>
                      </div>
                    </div>
                  </button>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {/* Conversion & confidence strip at bottom of portfolio */}
        <div className="mt-10 flex flex-col items-start justify-between gap-5 rounded-2xl border border-[#A77AE8]/25 bg-[#17182B] p-6 text-white shadow-[0_12px_32px_rgba(23,24,43,0.14)] sm:flex-row sm:items-center sm:p-8">
          <div className="max-w-xl">
            <h3 className="font-display text-xl font-bold tracking-tight text-white [text-wrap:balance]">
              {language === 'pt'
                ? 'Gostou do padrão visual? Podemos criar um projeto exclusivo para sua marca.'
                : 'Like this visual standard? We can craft a custom project for your brand.'}
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-white/80">
              {language === 'pt'
                ? 'Atendimento próximo pelo WhatsApp com proposta transparente de escopo, prazos e investimento.'
                : 'Direct WhatsApp consultation with a transparent proposal on scope, timelines, and investment.'}
            </p>
          </div>
          <a
            href={buildWhatsAppUrl(SITE_COPY[language].whatsappDefaultMsg)}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent('whatsapp_click', { location: 'portfolio_cta' })}
            className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#7026C9] to-[#50169B] px-6 py-3 text-sm font-semibold text-white shadow-[0_4px_14px_rgba(80,22,155,0.3)] transition-all duration-200 hover:from-[#7E34D6] hover:to-[#5C1BA8] hover:shadow-[0_6px_18px_rgba(80,22,155,0.4)] whitespace-nowrap shrink-0"
          >
            <span>{SITE_COPY[language].nav.cta}</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="portfolio-modal-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#17182B]/75 p-4 backdrop-blur-sm sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              onClick={(event) => event.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-[#E6E2EE] bg-white text-[#171725] shadow-[0_24px_60px_rgba(23,24,43,0.28)]"
            >
              <button
                type="button"
                aria-label={copy.modal.closeAria}
                onClick={() => setSelectedProject(null)}
                className="absolute right-4 top-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#E6E2EE] bg-white/95 text-[#171725] transition-colors hover:border-[#7026C9] hover:bg-[#7026C9] hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>

              <MediaFrame
                src={selectedProject.image}
                webpSrc={selectedProject.webp}
                width={selectedProject.width}
                height={selectedProject.height}
                alt={selectedProject.imageAlt[language]}
                title={selectedProject.title[language]}
                className="aspect-[16/9] w-full"
              />

              <div className="p-6 sm:p-10">
                <p className="text-xs font-medium text-[#666477]">
                  <span className="font-semibold text-[#7026C9]">
                    {copy.typeLabels[selectedProject.projectType]}
                  </span>
                  <span className="mx-2 text-[#C8C6D4]" aria-hidden="true">
                    ·
                  </span>
                  <span>{selectedProject.categoryLabel[language]}</span>
                  <span className="mx-2 text-[#C8C6D4]" aria-hidden="true">
                    ·
                  </span>
                  <span>{selectedProject.deviceLabel[language]}</span>
                </p>

                <h3
                  id="portfolio-modal-title"
                  className="mt-2 font-display text-2xl font-bold tracking-tight text-[#171725] sm:text-3xl"
                >
                  {selectedProject.title[language]}
                </h3>

                <div className="mt-8 grid grid-cols-1 gap-6 border-y border-[#E6E2EE] py-6 sm:grid-cols-2">
                  <div>
                    <h4 className="font-display text-sm font-semibold text-[#50169B]">
                      {copy.modal.objectiveTitle}
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-[#666477]">
                      {selectedProject.objective[language]}
                    </p>
                  </div>
                  <div>
                    <h4 className="font-display text-sm font-semibold text-[#50169B]">
                      {copy.modal.solutionTitle}
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-[#666477]">
                      {selectedProject.solution[language]}
                    </p>
                  </div>
                </div>

                <div className="mt-6 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
                  <div>
                    <h4 className="font-display text-sm font-semibold text-[#171725]">
                      {copy.modal.servicesTitle}
                    </h4>
                    <p className="mt-1.5 text-sm text-[#666477]">
                      {selectedProject.services[language].join(' · ')}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    {selectedProject.liveUrl && (
                      <a
                        href={selectedProject.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-[#D4CFE0] px-5 py-3 text-sm font-semibold text-[#171725] transition-colors hover:border-[#7026C9] hover:bg-[#F7F5FA] hover:text-[#7026C9] whitespace-nowrap shrink-0"
                      >
                        <span>{copy.liveButton}</span>
                        <ExternalLink className="h-4 w-4" aria-hidden="true" />
                      </a>
                    )}

                    <a
                      href={buildWhatsAppUrl(
                        language === 'pt'
                          ? `Olá, UB Designer! Vi o ${copy.typeLabels[selectedProject.projectType].toLowerCase()} "${selectedProject.title.pt}" no portfólio e gostaria de solicitar um orçamento semelhante.`
                          : `Hello UB Designer! I viewed "${selectedProject.title.en}" in your portfolio and would like to request a similar quote.`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#7026C9] to-[#50169B] px-5 py-3 text-sm font-semibold text-white shadow-[0_3px_12px_rgba(80,22,155,0.24)] transition-all duration-200 hover:from-[#7E34D6] hover:to-[#5C1BA8] hover:shadow-[0_5px_16px_rgba(80,22,155,0.32)] whitespace-nowrap shrink-0"
                    >
                      <span>{copy.modal.cta}</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
