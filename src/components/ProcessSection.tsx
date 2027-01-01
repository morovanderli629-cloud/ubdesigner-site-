import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { Language, SITE_COPY } from '../data/translations';

interface ProcessSectionProps {
  language: Language;
}

export function ProcessSection({ language }: ProcessSectionProps) {
  const copy = SITE_COPY[language].process;

  return (
    <section
      id="processo"
      className="border-t border-[#E6E2EE] bg-[#F7F5FA] py-12 sm:py-14 lg:py-16"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        {/* 7-step workflow */}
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

        <ol className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:mt-10 lg:grid-cols-4">
          {copy.steps.map((step, index) => (
            <motion.li
              key={step.number}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.4,
                delay: Math.min(index * 0.04, 0.24),
                ease: [0.16, 1, 0.3, 1],
              }}
              className={`flex flex-col gap-3 rounded-2xl border p-6 transition-all duration-200 ${
                index === copy.steps.length - 1
                  ? 'border-[#A77AE8]/30 bg-[#17182B] text-white shadow-[0_10px_28px_rgba(23,24,43,0.14)] sm:col-span-2 lg:col-span-2'
                  : 'border-[#E6E2EE] bg-white text-[#171725] shadow-[0_2px_8px_rgba(23,24,43,0.02)] hover:border-[#A77AE8]/50'
              }`}
            >
              <span
                className={`font-display text-sm font-semibold tabular-nums ${
                  index === copy.steps.length - 1 ? 'text-[#A77AE8]' : 'text-[#7026C9]'
                }`}
              >
                {step.number}.
              </span>
              <h3
                className={`font-display text-lg font-bold tracking-tight ${
                  index === copy.steps.length - 1 ? 'text-white' : 'text-[#171725]'
                }`}
              >
                {step.title}
              </h3>
              <p
                className={`text-sm leading-relaxed ${
                  index === copy.steps.length - 1 ? 'text-white/80 max-w-lg' : 'text-[#666477]'
                }`}
              >
                {step.description}
              </p>
            </motion.li>
          ))}
        </ol>

        {/* Dedicated "Por que escolher a UB Design?" credibility block */}
        <div
          id="confianca"
          className="mt-12 grid grid-cols-1 gap-8 border-t border-[#E6E2EE] pt-12 lg:grid-cols-12 lg:gap-12"
        >
          <div className="lg:col-span-4">
            <h2 className="font-display text-3xl font-bold tracking-[-0.025em] text-[#171725] [text-wrap:balance]">
              {copy.whyTitle}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#666477]">
              {copy.whySubtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2 lg:col-span-8">
            {copy.whyItems.map((item) => (
              <div key={item.title} className="flex items-start gap-3">
                <Check
                  className="mt-1 h-4 w-4 shrink-0 text-[#A77AE8]"
                  aria-hidden="true"
                />
                <div>
                  <h3 className="font-display text-base font-semibold text-[#171725]">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-[#666477]">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
