import { motion } from 'framer-motion';
import { ArrowUpRight, Check, Mail, MessageCircle } from 'lucide-react';
import {
  buildMailtoUrl,
  buildWhatsAppUrl,
  CONTACT,
  Language,
  SITE_COPY,
} from '../data/translations';

interface TestimonialsProps {
  language: Language;
}

export function Testimonials({ language }: TestimonialsProps) {
  const international = SITE_COPY[language].international;
  const reviews = SITE_COPY[language].reviews;
  const whatsappDefault = SITE_COPY[language].whatsappDefaultMsg;

  return (
    <section id="avaliacoes" className="bg-[#17182B] py-12 text-white sm:py-14 lg:py-16">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        {/* International service highlight */}
        <div className="grid grid-cols-1 gap-8 border-b border-white/12 pb-12 lg:grid-cols-12 lg:items-center lg:gap-12">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <p className="text-sm font-medium text-[#A77AE8]">
              {international.eyebrow}
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-[-0.025em] text-white sm:text-4xl [text-wrap:balance]">
              {international.title}
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/80">
              {international.description}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col gap-4 lg:col-span-5"
          >
            <ul className="space-y-3">
              {international.points.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-3 text-sm leading-relaxed text-white/90"
                >
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#A77AE8]"
                    aria-hidden="true"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <a
              href={buildWhatsAppUrl(whatsappDefault)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex min-h-[44px] items-center justify-center gap-2 self-start rounded-lg bg-gradient-to-r from-[#7026C9] to-[#50169B] px-6 py-3 text-sm font-semibold text-white shadow-[0_4px_14px_rgba(80,22,155,0.3)] transition-all duration-200 hover:from-[#7E34D6] hover:to-[#5C1BA8] hover:shadow-[0_6px_18px_rgba(80,22,155,0.4)] whitespace-nowrap"
            >
              <span>{international.cta}</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </motion.div>
        </div>

        {/* Transparent dedicated space for genuine client reviews (no fictional testimonials) */}
        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center lg:gap-12">
          <div className="lg:col-span-6">
            <p className="text-sm font-medium text-[#A77AE8]">{reviews.eyebrow}</p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-[-0.025em] text-white [text-wrap:balance]">
              {reviews.title}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-white/80">
              {reviews.description}
            </p>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="rounded-2xl border border-white/12 bg-[#1E2038] p-7 shadow-[0_10px_28px_rgba(10,11,22,0.28)] sm:p-8 lg:col-span-6"
          >
            <h3 className="font-display text-xl font-bold tracking-tight text-white">
              {reviews.cardTitle}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-white/80">
              {reviews.cardBody}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={buildWhatsAppUrl(reviews.whatsappMsg)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-[#25D366] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1DA851] whitespace-nowrap"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>{reviews.whatsappCta}</span>
              </a>

              <a
                href={buildMailtoUrl(
                  language === 'pt'
                    ? 'Avaliação de cliente — UB Design'
                    : 'Client review — UB Design',
                  reviews.whatsappMsg
                )}
                className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-white/25 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/10 whitespace-nowrap"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>{reviews.emailCta}</span>
              </a>
            </div>
            <p className="mt-4 text-xs text-white/60">{CONTACT.email}</p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
