import { FormEvent, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  CheckCircle2,
  Instagram,
  Mail,
  MapPin,
  MessageCircle,
} from 'lucide-react';
import {
  buildMailtoUrl,
  buildWhatsAppUrl,
  CONTACT,
  Currency,
  Language,
  SITE_COPY,
} from '../data/translations';
import { trackEvent } from '../lib/analytics';

interface ContactProps {
  language: Language;
}

interface FormState {
  name: string;
  company: string;
  contact: string;
  country: string;
  service: string;
  budget: string;
  message: string;
}

interface FormErrors {
  name?: string;
  contact?: string;
  message?: string;
}

function defaultCurrencyForLanguage(language: Language): Currency {
  return language === 'pt' ? 'BRL' : 'EUR';
}

export function Contact({ language }: ContactProps) {
  const copy = SITE_COPY[language].contact;
  const serviceOptions: string[] = SITE_COPY[language].services.items.map((s) => s.title);
  const countryOptions: string[] = [...copy.form.countryOptions];

  const [currency, setCurrency] = useState<Currency>(() =>
    defaultCurrencyForLanguage(language)
  );
  const [currencyTouched, setCurrencyTouched] = useState(false);
  const budgetOptions: string[] = [...copy.form.budgetOptionsByCurrency[currency]];

  const [form, setForm] = useState<FormState>({
    name: '',
    company: '',
    contact: '',
    country: countryOptions[0],
    service: serviceOptions[0],
    budget: budgetOptions[0],
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedPayload, setSubmittedPayload] = useState<{
    name: string;
    whatsappUrl: string;
    mailtoUrl: string;
  } | null>(null);

  useEffect(() => {
    const nextCurrency = currencyTouched
      ? currency
      : defaultCurrencyForLanguage(language);
    if (!currencyTouched && nextCurrency !== currency) {
      setCurrency(nextCurrency);
    }
    const nextBudgets: string[] = [
      ...SITE_COPY[language].contact.form.budgetOptionsByCurrency[nextCurrency],
    ];
    const nextCountries: string[] = [...SITE_COPY[language].contact.form.countryOptions];
    const nextServices: string[] = SITE_COPY[language].services.items.map((s) => s.title);

    setForm((prev) => ({
      ...prev,
      country: nextCountries.includes(prev.country) ? prev.country : nextCountries[0],
      service: nextServices.includes(prev.service) ? prev.service : nextServices[0],
      budget: nextBudgets.includes(prev.budget) ? prev.budget : nextBudgets[0],
    }));
  }, [language, currency, currencyTouched]);

  function handleCurrencyChange(next: Currency) {
    setCurrencyTouched(true);
    setCurrency(next);
    const nextBudgets: string[] = [...copy.form.budgetOptionsByCurrency[next]];
    setForm((prev) => ({
      ...prev,
      budget: nextBudgets[0],
    }));
  }

  function validate(values: FormState): FormErrors {
    const next: FormErrors = {};
    if (values.name.trim().length < 2) {
      next.name = copy.form.nameError;
    }
    const cleanContact = values.contact.trim();
    const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanContact);
    const digits = cleanContact.replace(/\D/g, '');
    const isPhone = digits.length >= 9;
    if (!isEmail && !isPhone) {
      next.contact = copy.form.contactError;
    }
    if (values.message.trim().length < 10) {
      next.message = copy.form.messageError;
    }
    return next;
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const validation = validate(form);
    setErrors(validation);
    if (Object.keys(validation).length > 0) return;

    const labels = copy.form.summaryLabels;
    const companyLine = form.company.trim()
      ? `${labels.company}: ${form.company.trim()}`
      : null;

    const summaryText = [
      labels.greeting.replace('{name}', form.name.trim()),
      companyLine,
      `${labels.country}: ${form.country}`,
      `${labels.contact}: ${form.contact.trim()}`,
      `${labels.service}: ${form.service}`,
      `${labels.currency}: ${currency === 'BRL' ? 'BRL (R$)' : 'EUR (€)'}`,
      `${labels.budget}: ${form.budget}`,
      `${labels.message}: ${form.message.trim()}`,
    ]
      .filter(Boolean)
      .join('\n');

    const subject = `${labels.subject} — ${form.service}`;

    setSubmittedPayload({
      name: form.name.trim(),
      whatsappUrl: buildWhatsAppUrl(summaryText),
      mailtoUrl: buildMailtoUrl(subject, summaryText),
    });
    trackEvent('generate_lead', {
      service: form.service,
      country: form.country,
      currency,
      language,
    });
  }

  const inputBase =
    'mt-2 block min-h-[46px] w-full rounded-lg border bg-white px-4 py-3 text-sm text-[#171725] placeholder:text-[#9692A3] transition-colors focus:border-[#7026C9] focus:ring-2 focus:ring-[#7026C9]/15 focus:outline-none';

  return (
    <section
      id="contato"
      className="border-t border-[#E6E2EE] bg-[#F7F5FA] py-12 sm:py-14 lg:py-16"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Direct contact details */}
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
            <p className="mt-5 text-base leading-relaxed text-[#666477]">
              {copy.subtitle}
            </p>

            <div className="mt-10 divide-y divide-[#E6E2EE] border-y border-[#E6E2EE]">
              <div className="flex items-start gap-4 py-5">
                <MessageCircle
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#25D366]"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-xs font-medium text-[#666477]">
                    {copy.whatsappLabel}
                  </p>
                  <a
                    href={buildWhatsAppUrl(SITE_COPY[language].whatsappDefaultMsg)}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackEvent('whatsapp_click', { location: 'contact_info' })}
                    className="mt-1 inline-flex items-center gap-1 font-display text-base font-semibold text-[#171725] transition-colors hover:text-[#1DA851] tabular-nums"
                  >
                    <span>{CONTACT.whatsappDisplay}</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4 py-5">
                <Mail
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#A77AE8]"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-xs font-medium text-[#666477]">{copy.emailLabel}</p>
                  <a
                    href={`mailto:${CONTACT.email}`}
                    onClick={() => trackEvent('email_click', { location: 'contact_info' })}
                    className="mt-1 inline-block break-all font-display text-base font-semibold text-[#171725] transition-colors hover:text-[#7026C9]"
                  >
                    {CONTACT.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4 py-5">
                <Instagram
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#A77AE8]"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-xs font-medium text-[#666477]">
                    {copy.instagramLabel}
                  </p>
                  <p className="mt-1 font-display text-base font-semibold text-[#666477]">
                    {copy.instagramStatus}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 py-5">
                <MapPin
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#A77AE8]"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-xs font-medium text-[#666477]">
                    {copy.locationLabel}
                  </p>
                  <p className="mt-1 font-display text-base font-semibold text-[#171725]">
                    {CONTACT.location[language]}
                  </p>
                  <p className="mt-0.5 text-sm text-[#666477]">
                    {copy.internationalNote}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Complete quote form */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="rounded-2xl border border-[#E6E2EE] bg-white p-6 shadow-[0_8px_28px_rgba(23,24,43,0.04)] sm:p-10 lg:col-span-7"
          >
            {submittedPayload ? (
              <div className="flex flex-col items-start py-4">
                <CheckCircle2 className="h-10 w-10 text-[#7026C9]" aria-hidden="true" />
                <h3 className="mt-5 font-display text-2xl font-bold tracking-tight text-[#171725]">
                  {copy.form.successTitle}
                </h3>
                <p className="mt-3 text-base leading-relaxed text-[#666477]">
                  {copy.form.successBody.replace('{name}', submittedPayload.name)}
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <a
                    href={submittedPayload.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackEvent('whatsapp_click', { location: 'contact_form_sent' })}
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#25D366] px-5 py-3 text-sm font-semibold text-white shadow-[0_3px_12px_rgba(37,211,102,0.28)] transition-all hover:bg-[#1DA851] whitespace-nowrap"
                  >
                    <span>{copy.form.sendWhatsApp}</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>

                  <a
                    href={submittedPayload.mailtoUrl}
                    onClick={() => trackEvent('email_click', { location: 'contact_form_sent' })}
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-[#D4CFE0] px-5 py-3 text-sm font-semibold text-[#171725] transition-colors hover:border-[#7026C9] hover:bg-[#F7F5FA] hover:text-[#7026C9] whitespace-nowrap"
                  >
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    <span>{copy.form.sendEmail}</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => {
                      setSubmittedPayload(null);
                      setForm({
                        name: '',
                        company: '',
                        contact: '',
                        country: countryOptions[0],
                        service: serviceOptions[0],
                        budget: budgetOptions[0],
                        message: '',
                      });
                      setErrors({});
                    }}
                    className="inline-flex min-h-[44px] items-center px-3 py-2 text-sm font-semibold text-[#666477] transition-colors hover:text-[#171725]"
                  >
                    {copy.form.reset}
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-sm font-semibold text-[#171725]"
                    >
                      {copy.form.nameLabel}
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      autoComplete="name"
                      value={form.name}
                      onChange={(e) => {
                        setForm((prev) => ({ ...prev, name: e.target.value }));
                        if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                      }}
                      placeholder={copy.form.namePlaceholder}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'contact-name-error' : undefined}
                      className={`${inputBase} ${
                        errors.name ? 'border-red-700' : 'border-[#E6E2EE]'
                      }`}
                    />
                    {errors.name && (
                      <p
                        id="contact-name-error"
                        role="alert"
                        className="mt-1.5 text-xs font-medium text-red-700"
                      >
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-company"
                      className="block text-sm font-semibold text-[#171725]"
                    >
                      {copy.form.companyLabel}
                    </label>
                    <input
                      id="contact-company"
                      type="text"
                      autoComplete="organization"
                      value={form.company}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, company: e.target.value }))
                      }
                      placeholder={copy.form.companyPlaceholder}
                      className={`${inputBase} border-[#E6E2EE]`}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-info"
                      className="block text-sm font-semibold text-[#171725]"
                    >
                      {copy.form.contactLabel}
                    </label>
                    <input
                      id="contact-info"
                      type="text"
                      value={form.contact}
                      onChange={(e) => {
                        setForm((prev) => ({ ...prev, contact: e.target.value }));
                        if (errors.contact)
                          setErrors((prev) => ({ ...prev, contact: undefined }));
                      }}
                      placeholder={copy.form.contactPlaceholder}
                      aria-invalid={Boolean(errors.contact)}
                      aria-describedby={errors.contact ? 'contact-info-error' : undefined}
                      className={`${inputBase} ${
                        errors.contact ? 'border-red-700' : 'border-[#E6E2EE]'
                      }`}
                    />
                    {errors.contact && (
                      <p
                        id="contact-info-error"
                        role="alert"
                        className="mt-1.5 text-xs font-medium text-red-700"
                      >
                        {errors.contact}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-country"
                      className="block text-sm font-semibold text-[#171725]"
                    >
                      {copy.form.countryLabel}
                    </label>
                    <select
                      id="contact-country"
                      value={form.country}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, country: e.target.value }))
                      }
                      className={`${inputBase} border-[#E6E2EE]`}
                    >
                      {countryOptions.map((country) => (
                        <option key={country} value={country}>
                          {country}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-service"
                      className="block text-sm font-semibold text-[#171725]"
                    >
                      {copy.form.serviceLabel}
                    </label>
                    <select
                      id="contact-service"
                      value={form.service}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, service: e.target.value }))
                      }
                      className={`${inputBase} border-[#E6E2EE]`}
                    >
                      {serviceOptions.map((title) => (
                        <option key={title} value={title}>
                          {title}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <span className="block text-sm font-semibold text-[#171725]">
                      {copy.form.currencyLabel}
                    </span>
                    <div
                      role="group"
                      aria-label={copy.form.currencyAria}
                      className="mt-2 grid min-h-[46px] grid-cols-2 gap-1 rounded-lg border border-[#E6E2EE] bg-[#F7F5FA] p-1"
                    >
                      {(['BRL', 'EUR'] as const).map((code) => {
                        const active = currency === code;
                        return (
                          <button
                            key={code}
                            type="button"
                            aria-pressed={active}
                            onClick={() => handleCurrencyChange(code)}
                            className={`inline-flex min-h-[36px] items-center justify-center rounded-md text-xs font-semibold transition-all duration-150 whitespace-nowrap ${
                              active
                                ? 'bg-[#7026C9] text-white shadow-[0_1px_4px_rgba(80,22,155,0.22)]'
                                : 'text-[#666477] hover:text-[#7026C9]'
                            }`}
                          >
                            {code === 'BRL' ? 'BRL · R$' : 'EUR · €'}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-budget"
                    className="block text-sm font-semibold text-[#171725]"
                  >
                    {copy.form.budgetLabel} ({currency === 'BRL' ? 'R$' : '€'})
                  </label>
                  <select
                    id="contact-budget"
                    value={form.budget}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, budget: e.target.value }))
                    }
                    className={`${inputBase} border-[#E6E2EE] tabular-nums`}
                  >
                    {budgetOptions.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-sm font-semibold text-[#171725]"
                  >
                    {copy.form.messageLabel}
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={form.message}
                    onChange={(e) => {
                      setForm((prev) => ({ ...prev, message: e.target.value }));
                      if (errors.message)
                        setErrors((prev) => ({ ...prev, message: undefined }));
                    }}
                    placeholder={copy.form.messagePlaceholder}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={
                      errors.message ? 'contact-message-error' : undefined
                    }
                    className={`${inputBase} resize-y ${
                      errors.message ? 'border-red-700' : 'border-[#E6E2EE]'
                    }`}
                  />
                  {errors.message && (
                    <p
                      id="contact-message-error"
                      role="alert"
                      className="mt-1.5 text-xs font-medium text-red-700"
                    >
                      {errors.message}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  className="mt-1 inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#7026C9] to-[#50169B] px-6 py-3 text-sm font-semibold text-white shadow-[0_4px_14px_rgba(80,22,155,0.22)] transition-all duration-200 hover:from-[#7E34D6] hover:to-[#5C1BA8] hover:shadow-[0_6px_18px_rgba(80,22,155,0.3)]"
                >
                  <span>{copy.form.submit}</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </button>

                <div className="flex items-center justify-center border-t border-[#F1EEF7] pt-4">
                  <a
                    href={buildWhatsAppUrl(SITE_COPY[language].whatsappDefaultMsg)}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackEvent('whatsapp_click', { location: 'contact_form_footer' })}
                    className="inline-flex min-h-[40px] items-center gap-2 text-sm font-semibold text-[#1DA851] transition-colors hover:text-[#16843E]"
                  >
                    <MessageCircle className="h-4 w-4 shrink-0 text-[#25D366]" aria-hidden="true" />
                    <span>{copy.directWhatsAppCta}</span>
                  </a>
                </div>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
