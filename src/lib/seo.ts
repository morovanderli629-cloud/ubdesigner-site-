import { CONTACT, Language, SITE_COPY } from '../data/translations';

export type SeoRouteId =
  | 'home'
  | 'about'
  | 'services'
  | 'portfolio'
  | 'process'
  | 'faq'
  | 'contact';

export interface RouteSeoConfig {
  id: SeoRouteId;
  sectionId: string;
  path: Record<Language, string>;
  title: Record<Language, string>;
  description: Record<Language, string>;
  breadcrumbLabel: Record<Language, string>;
}

export const DEFAULT_PUBLIC_ORIGIN =
  'https://ais-pre-xhv7lqkbsalhvr5wcfxtmu-206338097149.us-west2.run.app';

export function getCanonicalOrigin(): string {
  const configured = import.meta.env.VITE_SITE_URL?.trim();
  if (configured) {
    return configured.replace(/\/+$/, '');
  }
  if (typeof window !== 'undefined' && window.location.origin) {
    return window.location.origin.replace(/\/+$/, '');
  }
  return DEFAULT_PUBLIC_ORIGIN;
}

export const SEO_ROUTES: Record<SeoRouteId, RouteSeoConfig> = {
  home: {
    id: 'home',
    sectionId: 'inicio',
    path: { pt: '/', en: '/en' },
    title: {
      pt: 'UB Designer — Criação de Sites Profissionais e Web Design',
      en: 'UB Designer — Professional Website Design & Development',
    },
    description: {
      pt: 'Criação de sites profissionais, desenvolvimento de sites para empresas, web design e SEO em Curitiba para clientes no Brasil e na Europa. Peça seu orçamento.',
      en: 'Professional website design and website development from Curitiba for businesses in Brazil and Europe. Custom sites, e-commerce, and SEO. Request a quote.',
    },
    breadcrumbLabel: { pt: 'Início', en: 'Home' },
  },
  about: {
    id: 'about',
    sectionId: 'sobre',
    path: { pt: '/sobre', en: '/en/about' },
    title: {
      pt: 'Sobre a UB Designer — Agência Web em Curitiba',
      en: 'About UB Designer — Web Design Agency in Curitiba',
    },
    description: {
      pt: 'Conheça a UB Designer, estúdio de web design profissional em Curitiba focado em criação de sites para empresas no Brasil e na Europa. Fale conosco.',
      en: 'Meet UB Designer, a web design agency based in Curitiba creating custom websites and digital experiences for businesses across Brazil and Europe.',
    },
    breadcrumbLabel: { pt: 'Sobre', en: 'About' },
  },
  services: {
    id: 'services',
    sectionId: 'servicos',
    path: { pt: '/servicos', en: '/en/services' },
    title: {
      pt: 'Serviços de Desenvolvimento de Sites e SEO | UB Designer',
      en: 'Website Development, Design & SEO Services | UB Designer',
    },
    description: {
      pt: 'Desenvolvimento de sites, landing pages, lojas virtuais, identidade visual e SEO técnico para empresas. Solicite uma proposta personalizada hoje.',
      en: 'Website development, landing pages, online stores, visual identity, and technical SEO tailored for growing companies. Request a clear quote today.',
    },
    breadcrumbLabel: { pt: 'Serviços', en: 'Services' },
  },
  portfolio: {
    id: 'portfolio',
    sectionId: 'projetos',
    path: { pt: '/projetos', en: '/en/portfolio' },
    title: {
      pt: 'Portfólio de Web Design Profissional | UB Designer',
      en: 'Website Design & Digital Portfolio | UB Designer',
    },
    description: {
      pt: 'Explore conceitos visuais de criação de sites profissionais, lojas virtuais, landing pages e identidade visual feitos para celular e computador.',
      en: 'Browse visual concepts for corporate websites, e-commerce stores, landing pages, and brand identity crafted for desktop, tablet, and mobile screens.',
    },
    breadcrumbLabel: { pt: 'Portfólio', en: 'Portfolio' },
  },
  process: {
    id: 'process',
    sectionId: 'processo',
    path: { pt: '/processo', en: '/en/process' },
    title: {
      pt: 'Processo de Criação de Sites para Empresas | UB Designer',
      en: 'Our Website Development Process | UB Designer',
    },
    description: {
      pt: 'Veja como funciona nosso processo de criação de sites para empresas, do briefing e layout até a entrega com suporte transparente e prazos claros.',
      en: 'Learn how our website development workflow moves from discovery and strategy to responsive launch with transparent pricing and agreed timelines.',
    },
    breadcrumbLabel: { pt: 'Processo', en: 'Process' },
  },
  faq: {
    id: 'faq',
    sectionId: 'faq',
    path: { pt: '/faq', en: '/en/faq' },
    title: {
      pt: 'Dúvidas sobre Criação de Sites e Orçamento | UB Designer',
      en: 'Website Design & Development FAQ | UB Designer',
    },
    description: {
      pt: 'Respostas diretas sobre orçamento, prazos, domínio, hospedagem, revisões e desenvolvimento de sites para clientes em Curitiba, Brasil e Europa.',
      en: 'Clear answers about quotes, timelines, domains, hosting, revisions, and website design services for clients in Brazil, Curitiba, and Europe.',
    },
    breadcrumbLabel: { pt: 'Perguntas Frequentes', en: 'FAQ' },
  },
  contact: {
    id: 'contact',
    sectionId: 'contato',
    path: { pt: '/contato', en: '/en/contact' },
    title: {
      pt: 'Orçamento de Site Profissional em Curitiba | UB Designer',
      en: 'Request a Website Design Quote | UB Designer',
    },
    description: {
      pt: 'Solicite um orçamento para criação de sites profissionais ou web design em Curitiba, Brasil e Europa. Atendimento direto por WhatsApp ou e-mail.',
      en: 'Request a quote for website design or website development for your business in Brazil or Europe. Direct consultation via WhatsApp or email.',
    },
    breadcrumbLabel: { pt: 'Contato', en: 'Contact' },
  },
};

export const SEO_ROUTE_LIST: RouteSeoConfig[] = Object.values(SEO_ROUTES);

export function normalizePathname(pathname: string): string {
  const cleaned = pathname.trim().replace(/\/+$/, '');
  return cleaned === '' ? '/' : cleaned.toLowerCase();
}

export function resolveRouteFromLocation(
  pathname: string,
  hash = ''
): { route: SeoRouteId; language?: Language } {
  const normalized = normalizePathname(pathname);

  for (const entry of SEO_ROUTE_LIST) {
    if (normalizePathname(entry.path.en) === normalized) {
      return { route: entry.id, language: 'en' };
    }
    if (normalizePathname(entry.path.pt) === normalized) {
      if (entry.id === 'home' && hash) {
        const cleanHash = hash.replace(/^#/, '').toLowerCase();
        const byHash = SEO_ROUTE_LIST.find((r) => r.sectionId === cleanHash);
        if (byHash) {
          return { route: byHash.id };
        }
      }
      return { route: entry.id, language: 'pt' };
    }
  }

  if (normalized === '/en-us' || normalized === '/en/') {
    return { route: 'home', language: 'en' };
  }
  if (normalized === '/portfolio') {
    return { route: 'portfolio', language: 'pt' };
  }
  if (normalized === '/about') {
    return { route: 'about', language: 'en' };
  }
  if (normalized === '/services') {
    return { route: 'services', language: 'en' };
  }
  if (normalized === '/process') {
    return { route: 'process', language: 'en' };
  }
  if (normalized === '/contact') {
    return { route: 'contact', language: 'en' };
  }

  if (hash) {
    const cleanHash = hash.replace(/^#/, '').toLowerCase();
    const byHash = SEO_ROUTE_LIST.find((r) => r.sectionId === cleanHash);
    if (byHash) {
      return { route: byHash.id };
    }
  }

  return { route: 'home' };
}

function upsertMeta(attrName: 'name' | 'property', key: string, content: string): void {
  let el = document.head.querySelector(`meta[${attrName}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertLink(
  rel: string,
  href: string,
  extraAttrs: Record<string, string> = {}
): void {
  const selectorParts = [`link[rel="${rel}"]`];
  if (extraAttrs.hreflang) {
    selectorParts.push(`[hreflang="${extraAttrs.hreflang}"]`);
  }
  let el = document.head.querySelector(selectorParts.join(''));
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    for (const [k, v] of Object.entries(extraAttrs)) {
      el.setAttribute(k, v);
    }
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

export function buildStructuredData(route: SeoRouteId, language: Language) {
  const origin = getCanonicalOrigin();
  const routeConfig = SEO_ROUTES[route];
  const copy = SITE_COPY[language];
  const canonicalUrl = `${origin}${routeConfig.path[language]}`;
  const isPt = language === 'pt';

  const breadcrumbItems =
    route === 'home'
      ? [
          {
            '@type': 'ListItem',
            position: 1,
            name: routeConfig.breadcrumbLabel[language],
            item: canonicalUrl,
          },
        ]
      : [
          {
            '@type': 'ListItem',
            position: 1,
            name: SEO_ROUTES.home.breadcrumbLabel[language],
            item: `${origin}${SEO_ROUTES.home.path[language]}`,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: routeConfig.breadcrumbLabel[language],
            item: canonicalUrl,
          },
        ];

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ProfessionalService',
        '@id': `${origin}/#organization`,
        name: 'UB Designer',
        alternateName: 'UB Design',
        url: origin,
        logo: {
          '@type': 'ImageObject',
          url: `${origin}/assets/ub-designer-purple-transparent.png`,
          width: 2149,
          height: 589,
        },
        image: `${origin}/assets/og-ub-designer.jpg`,
        description: isPt
          ? 'Agência de web design profissional, criação de sites profissionais, desenvolvimento de sites para empresas, lojas virtuais e SEO em Curitiba, com atendimento online no Brasil e na Europa.'
          : 'Professional website design and website development agency based in Curitiba, delivering custom corporate websites, landing pages, online stores, visual identity, and technical SEO across Brazil and Europe.',
        email: CONTACT.email,
        telephone: `+${CONTACT.whatsappNumber}`,
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Curitiba',
          addressRegion: 'PR',
          addressCountry: 'BR',
        },
        geo: {
          '@type': 'GeoCoordinates',
          latitude: -25.4284,
          longitude: -49.2733,
        },
        areaServed: [
          { '@type': 'City', name: 'Curitiba' },
          { '@type': 'AdministrativeArea', name: 'Paraná' },
          { '@type': 'Country', name: 'Brazil' },
          { '@type': 'Country', name: 'Portugal' },
          { '@type': 'Country', name: 'Spain' },
          { '@type': 'Country', name: 'United Kingdom' },
          { '@type': 'Country', name: 'Germany' },
          { '@type': 'Country', name: 'France' },
          { '@type': 'Country', name: 'Italy' },
          { '@type': 'Place', name: 'Europe' },
        ],
        knowsLanguage: ['pt-BR', 'en'],
        knowsAbout: [
          'Criação de sites profissionais',
          'Desenvolvimento de sites',
          'Criação de sites para empresas',
          'Web design profissional',
          'Website design',
          'Website development',
          'Landing Pages',
          'E-commerce',
          'Identidade visual',
          'SEO técnico',
        ],
        contactPoint: [
          {
            '@type': 'ContactPoint',
            contactType: 'customer service',
            telephone: `+${CONTACT.whatsappNumber}`,
            email: CONTACT.email,
            availableLanguage: ['Portuguese', 'English'],
            areaServed: ['BR', 'PT', 'ES', 'GB', 'DE', 'FR', 'IT'],
          },
        ],
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: isPt
            ? 'Serviços de Web Design e Desenvolvimento'
            : 'Website Design & Development Services',
          itemListElement: copy.services.items.map((service) => ({
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: service.title,
              description: service.description,
              provider: { '@id': `${origin}/#organization` },
              areaServed: ['BR', 'Europe'],
            },
          })),
        },
      },
      {
        '@type': 'WebSite',
        '@id': `${origin}/#website`,
        url: origin,
        name: 'UB Designer',
        alternateName: 'UB Design',
        inLanguage: ['pt-BR', 'en'],
        publisher: { '@id': `${origin}/#organization` },
      },
      {
        '@type': 'WebPage',
        '@id': `${canonicalUrl}#webpage`,
        url: canonicalUrl,
        name: routeConfig.title[language],
        description: routeConfig.description[language],
        inLanguage: isPt ? 'pt-BR' : 'en',
        isPartOf: { '@id': `${origin}/#website` },
        about: { '@id': `${origin}/#organization` },
        primaryImageOfPage: {
          '@type': 'ImageObject',
          url: `${origin}/assets/og-ub-designer.jpg`,
          width: 1200,
          height: 630,
        },
        breadcrumb: { '@id': `${canonicalUrl}#breadcrumb` },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${canonicalUrl}#breadcrumb`,
        itemListElement: breadcrumbItems,
      },
      {
        '@type': 'FAQPage',
        '@id': `${origin}${SEO_ROUTES.faq.path[language]}#faq`,
        inLanguage: isPt ? 'pt-BR' : 'en',
        mainEntity: copy.faq.items.map((item) => ({
          '@type': 'Question',
          name: item.q,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.a,
          },
        })),
      },
    ],
  };
}

export function applySeoMetadata(route: SeoRouteId, language: Language): void {
  if (typeof document === 'undefined') return;

  const origin = getCanonicalOrigin();
  const routeConfig = SEO_ROUTES[route];
  const title = routeConfig.title[language];
  const description = routeConfig.description[language];
  const canonicalUrl = `${origin}${routeConfig.path[language]}`;
  const ptUrl = `${origin}${routeConfig.path.pt}`;
  const enUrl = `${origin}${routeConfig.path.en}`;
  const ogImageUrl = `${origin}/assets/og-ub-designer.jpg`;

  document.documentElement.lang = language === 'pt' ? 'pt-BR' : 'en';
  document.title = title;

  upsertMeta('name', 'description', description);
  upsertMeta(
    'name',
    'keywords',
    language === 'pt'
      ? 'criação de sites profissionais, desenvolvimento de sites, criação de sites para empresas, web design profissional, website design, website development, UB Designer, Curitiba, Paraná, Brasil, Europa, SEO, lojas virtuais, landing pages'
      : 'website design, website development, professional website creation, web design agency, corporate websites, UB Designer, Curitiba, Brazil, Europe, SEO, e-commerce, landing pages'
  );
  upsertMeta('name', 'robots', 'index, follow, max-image-preview:large, max-snippet:-1');
  upsertMeta('name', 'author', 'UB Designer');

  upsertMeta('property', 'og:type', 'website');
  upsertMeta('property', 'og:site_name', 'UB Designer');
  upsertMeta('property', 'og:title', title);
  upsertMeta('property', 'og:description', description);
  upsertMeta('property', 'og:url', canonicalUrl);
  upsertMeta('property', 'og:locale', language === 'pt' ? 'pt_BR' : 'en_US');
  upsertMeta('property', 'og:locale:alternate', language === 'pt' ? 'en_US' : 'pt_BR');
  upsertMeta('property', 'og:image', ogImageUrl);
  upsertMeta('property', 'og:image:width', '1200');
  upsertMeta('property', 'og:image:height', '630');
  upsertMeta(
    'property',
    'og:image:alt',
    language === 'pt'
      ? 'UB Designer — Criação de sites profissionais e web design em Curitiba para Brasil e Europa'
      : 'UB Designer — Professional website design and development from Curitiba for Brazil and Europe'
  );

  upsertMeta('name', 'twitter:card', 'summary_large_image');
  upsertMeta('name', 'twitter:title', title);
  upsertMeta('name', 'twitter:description', description);
  upsertMeta('name', 'twitter:image', ogImageUrl);

  const gscVerification = import.meta.env.VITE_GSC_VERIFICATION?.trim();
  if (gscVerification) {
    upsertMeta('name', 'google-site-verification', gscVerification);
  }

  upsertLink('canonical', canonicalUrl);
  upsertLink('alternate', ptUrl, { hreflang: 'pt-BR' });
  upsertLink('alternate', enUrl, { hreflang: 'en' });
  upsertLink('alternate', ptUrl, { hreflang: 'x-default' });

  const jsonLdScript = document.getElementById('ub-structured-data');
  const serialized = JSON.stringify(buildStructuredData(route, language));
  if (jsonLdScript) {
    jsonLdScript.textContent = serialized;
  } else {
    const script = document.createElement('script');
    script.id = 'ub-structured-data';
    script.type = 'application/ld+json';
    script.textContent = serialized;
    document.head.appendChild(script);
  }
}
