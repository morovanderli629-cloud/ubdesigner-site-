export type Language = 'pt' | 'en' | 'es';
export type Currency = 'BRL' | 'EUR';

export const CONTACT = {
  brand: 'UB Designer',
  whatsappNumber: '5541996234270',
  whatsappDisplay: '+55 (41) 99623-4270',
  email: 'UBdesigner0@gmail.com',
  location: {
    pt: 'Curitiba – Paraná – Brasil',
    en: 'Curitiba – Paraná – Brazil',
    es: 'Curitiba – Paraná – Brasil',
  },
};

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${CONTACT.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function buildMailtoUrl(subject: string, body: string): string {
  return `mailto:${CONTACT.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export const HERO_MEDIA = {
  desktop: {
    src: '/src/assets/images/hero_ub_studio_1798774783717.jpg',
    webp: '/src/assets/images/hero_ub_studio_1798774783717.webp',
    width: 1280,
    height: 714,
    alt: {
      pt: 'Estúdio de web design profissional UB Designer em Curitiba exibindo criação de site em azul-marinho e branco',
      en: 'UB Designer studio monitor displaying a custom professional website design in navy and white',
      es: 'Monitor del estudio UB Designer mostrando un diseño de sitio web profesional en azul marino y blanco',
    },
  },
  tabletMobile: {
    src: '/src/assets/images/project_ecommerce_store_1798774783769.jpg',
    webp: '/src/assets/images/project_ecommerce_store_1798774783769.webp',
    width: 1200,
    height: 896,
    alt: {
      pt: 'Desenvolvimento de loja virtual responsiva em tablet e smartphone para empresas',
      en: 'Responsive e-commerce website development showcased on tablet and smartphone',
      es: 'Desarrollo de tienda online adaptable en tablet y smartphone para empresas',
    },
  },
  mobileGrid: {
    src: '/src/assets/images/project_social_media_1798774784827.jpg',
    webp: '/src/assets/images/project_social_media_1798774784827.webp',
    width: 1200,
    height: 896,
    alt: {
      pt: 'Dois smartphones exibindo interfaces de web design profissional criadas pela UB Designer',
      en: 'Two smartphones displaying minimalist editorial layouts created by UB Designer',
      es: 'Dos smartphones mostrando interfaces de diseño web profesional creadas por UB Designer',
    },
  },
};

export type ConceptCategoryKey =
  | 'all'
  | 'websites'
  | 'ecommerce'
  | 'branding'
  | 'social';

export interface ConceptProject {
  id: string;
  categoryKey: Exclude<ConceptCategoryKey, 'all'>;
  projectType: 'concept' | 'real';
  liveUrl?: string;
  image: string;
  webp: string;
  width: number;
  height: number;
  title: Record<Language, string>;
  categoryLabel: Record<Language, string>;
  deviceLabel: Record<Language, string>;
  summary: Record<Language, string>;
  objective: Record<Language, string>;
  solution: Record<Language, string>;
  services: Record<Language, string[]>;
  imageAlt: Record<Language, string>;
}

export const CONCEPT_PROJECTS: ConceptProject[] = [
  {
    id: 'concept-corporate-portal',
    categoryKey: 'websites',
    projectType: 'concept',
    image: '/src/assets/images/project_corporate_site_1798774783501.jpg',
    webp: '/src/assets/images/project_corporate_site_1798774783501.webp',
    width: 1280,
    height: 714,
    title: {
      pt: 'Portal institucional para empresa de serviços B2B',
      en: 'Corporate portal for a B2B services company',
      es: 'Portal institucional para empresa de servicios B2B',
    },
    categoryLabel: {
      pt: 'Sites Profissionais',
      en: 'Professional Websites',
      es: 'Sitios Profesionales',
    },
    deviceLabel: {
      pt: 'Computador e celular',
      en: 'Desktop & mobile',
      es: 'Ordenador y móvil',
    },
    summary: {
      pt: 'Demonstração conceitual de criação de sites para empresas que precisam comunicar serviços complexos com clareza, sobriedade e navegação objetiva.',
      en: 'Concept demonstration of corporate website design built for businesses that need to communicate complex services with clarity, poise, and focused navigation.',
      es: 'Demostración conceptual de creación de sitios web para empresas que necesitan comunicar servicios complejos con claridad, sobriedad y navegación directa.',
    },
    objective: {
      pt: 'Demonstrar como uma arquitetura de conteúdo bem organizada e uma paleta em azul-marinho, branco e prata fortalecem a credibilidade institucional e simplificam pedidos de orçamento.',
      en: 'Demonstrate how organized content architecture and a navy, white, and silver palette reinforce corporate credibility and streamline quote requests.',
      es: 'Demostrar cómo una arquitectura de contenido bien organizada y una paleta sobria fortalecen la credibilidad institucional y facilitan las solicitudes de presupuesto.',
    },
    solution: {
      pt: 'Grid editorial equilibrado, hierarquia tipográfica de alto contraste, menu limpo em uma única linha e chamadas estratégicas para WhatsApp e e-mail.',
      en: 'Balanced editorial grid, high-contrast typographic hierarchy, clean single-row menu, and strategic calls to action via WhatsApp and email.',
      es: 'Cuadrícula editorial equilibrada, jerarquía tipográfica de alto contraste, menú limpio en una sola línea y llamadas estratégicas a WhatsApp y correo.',
    },
    services: {
      pt: ['Arquitetura UX/UI', 'Design responsivo', 'Desenvolvimento de sites', 'Estrutura de SEO'],
      en: ['UX/UI architecture', 'Responsive design', 'Website development', 'SEO structure'],
      es: ['Arquitectura UX/UI', 'Diseño adaptable', 'Desarrollo web', 'Estructura SEO'],
    },
    imageAlt: {
      pt: 'Mockup conceitual de criação de site profissional para empresa B2B em notebook azul-marinho e branco',
      en: 'Concept laptop mockup showing corporate website development in navy and white',
      es: 'Mockup conceptual de diseño de sitio web corporativo para empresa B2B en portátil',
    },
  },
  {
    id: 'concept-ecommerce',
    categoryKey: 'ecommerce',
    projectType: 'concept',
    image: '/src/assets/images/project_ecommerce_store_1798774783769.jpg',
    webp: '/src/assets/images/project_ecommerce_store_1798774783769.webp',
    width: 1200,
    height: 896,
    title: {
      pt: 'Loja virtual minimalista para marca de produtos',
      en: 'Minimalist online store for a product brand',
      es: 'Tienda online minimalista para marca de productos',
    },
    categoryLabel: {
      pt: 'Lojas Virtuais',
      en: 'E-commerce',
      es: 'Tiendas Online',
    },
    deviceLabel: {
      pt: 'Tablet e celular',
      en: 'Tablet & mobile',
      es: 'Tablet y móvil',
    },
    summary: {
      pt: 'Estudo visual de e-commerce planejado primeiro para dispositivos móveis, com vitrine limpa, leitura clara de preços e experiência de compra fluida.',
      en: 'Mobile-first e-commerce website design study featuring a clean storefront, crisp pricing hierarchy, and a smooth buying journey.',
      es: 'Estudio visual de comercio electrónico diseñado primero para móviles, con escaparate limpio, precios claros y una experiencia de compra fluida.',
    },
    objective: {
      pt: 'Ilustrar como fotografia organizada, bom espaçamento e botões de ação objetivos tornam a navegação mais confortável em telas menores.',
      en: 'Illustrate how organized photography, balanced spacing, and clear action buttons make browsing comfortable on smaller screens.',
      es: 'Mostrar cómo la fotografía organizada, el buen espaciado y los botones claros facilitan la navegación en pantallas pequeñas.',
    },
    solution: {
      pt: 'Layout adaptativo para tablet e smartphone, catálogo categorizado, contraste acessível e acesso direto aos detalhes do produto e ao carrinho.',
      en: 'Adaptive layout for tablet and smartphone, structured catalog, accessible contrast, and direct access to product details and cart.',
      es: 'Diseño adaptable para tablet y móvil, catálogo organizado por categorías, contraste accesible y acceso directo al producto y carrito.',
    },
    services: {
      pt: ['Design de e-commerce', 'Experiência mobile-first', 'Interface de catálogo'],
      en: ['E-commerce design', 'Mobile-first UX', 'Catalog interface'],
      es: ['Diseño de e-commerce', 'Experiencia mobile-first', 'Interfaz de catálogo'],
    },
    imageAlt: {
      pt: 'Mockup conceitual de desenvolvimento de loja virtual responsiva em tablet e smartphone',
      en: 'Concept tablet and smartphone mockup showing responsive e-commerce website design',
      es: 'Mockup conceptual de tienda online adaptable en tablet y smartphone',
    },
  },
  {
    id: 'concept-landing-page',
    categoryKey: 'websites',
    projectType: 'concept',
    image: '/src/assets/images/project_landing_page_1798774785382.jpg',
    webp: '/src/assets/images/project_landing_page_1798774785382.webp',
    width: 1200,
    height: 896,
    title: {
      pt: 'Landing page estratégica para campanhas e lançamentos',
      en: 'Strategic landing page for campaigns and launches',
      es: 'Landing page estratégica para campañas y lanzamientos',
    },
    categoryLabel: {
      pt: 'Landing Pages',
      en: 'Landing Pages',
      es: 'Landing Pages',
    },
    deviceLabel: {
      pt: 'Computador e celular',
      en: 'Desktop & mobile',
      es: 'Ordenador y móvil',
    },
    summary: {
      pt: 'Conceito visual de página única dedicada à apresentação objetiva de uma oferta, com leitura rápida de benefícios e chamada principal evidente.',
      en: 'Single-page visual concept dedicated to presenting an offer clearly, with scannable benefits and an unmistakable primary call to action.',
      es: 'Concepto visual de página única enfocado en presentar una oferta con claridad, lectura rápida de beneficios y llamada a la acción destacada.',
    },
    objective: {
      pt: 'Exemplificar uma estrutura pensada para visitantes vindos de anúncios ou indicações, eliminando distrações e facilitando a solicitação de contato.',
      en: 'Exemplify a layout built for campaign and referral visitors, removing distractions and streamlining contact inquiries.',
      es: 'Ejemplificar una estructura pensada para visitas de anuncios o recomendaciones, eliminando distracciones y facilitando el contacto.',
    },
    solution: {
      pt: 'Blocos modulares de alto contraste em azul-marinho e branco, leitura confortável e pontos de conversão bem distribuídos ao longo da página.',
      en: 'High-contrast modular blocks in navy and white, comfortable reading flow, and balanced conversion points across the page.',
      es: 'Bloques modulares de alto contraste, lectura cómoda y puntos de conversión equilibrados a lo largo de la página.',
    },
    services: {
      pt: ['Web design profissional', 'Organização de conteúdo', 'Otimização de velocidade'],
      en: ['Landing page design', 'Content structure', 'Speed optimization'],
      es: ['Diseño de landing page', 'Estructura de contenido', 'Optimización de velocidad'],
    },
    imageAlt: {
      pt: 'Mockup conceitual em monitor exibindo landing page de web design profissional em azul-marinho',
      en: 'Concept monitor displaying a high-contrast navy landing page website design',
      es: 'Mockup conceptual en monitor mostrando una landing page profesional',
    },
  },
  {
    id: 'concept-brand-identity',
    categoryKey: 'branding',
    projectType: 'concept',
    image: '/src/assets/images/project_brand_identity_1798774783747.jpg',
    webp: '/src/assets/images/project_brand_identity_1798774783747.webp',
    width: 1200,
    height: 896,
    title: {
      pt: 'Sistema de identidade visual e papelaria executiva',
      en: 'Visual identity system and executive stationery',
      es: 'Sistema de identidad visual y papelería ejecutiva',
    },
    categoryLabel: {
      pt: 'Identidade Visual',
      en: 'Visual Identity',
      es: 'Identidad Visual',
    },
    deviceLabel: {
      pt: 'Aplicações físicas e digitais',
      en: 'Print & digital applications',
      es: 'Aplicaciones impresas y digitales',
    },
    summary: {
      pt: 'Estudo visual explorando monograma geométrico, contraste entre azul-marinho, branco e preto e unidade estética em materiais institucionais.',
      en: 'Visual study exploring a geometric monogram, contrast across navy, white, and black, and cohesive aesthetics across institutional materials.',
      es: 'Estudio visual que explora un monograma geométrico, contraste sobrio y unidad estética en materiales institucionales.',
    },
    objective: {
      pt: 'Apresentar o padrão de acabamento e coerência visual aplicado na construção de marcas que buscam seriedade e reconhecimento.',
      en: 'Present the finishing standards and visual coherence applied when crafting brands built for credibility and recognition.',
      es: 'Presentar el nivel de acabado y coherencia visual aplicado en marcas que buscan seriedad y reconocimiento.',
    },
    solution: {
      pt: 'Definição de proporções do símbolo, tipografia contemporânea, aplicações em cartões, envelopes e embalagens e guia básico de uso.',
      en: 'Defined mark proportions, contemporary typography, applications on cards, envelopes, and packaging, plus a core usage guide.',
      es: 'Proporciones definidas del símbolo, tipografía contemporánea, aplicaciones en tarjetas, sobres y empaques, junto con guía de uso.',
    },
    services: {
      pt: ['Identidade visual', 'Monograma e logotipo', 'Papelaria e diretrizes'],
      en: ['Visual identity', 'Monogram & logo', 'Stationery & guidelines'],
      es: ['Identidad visual', 'Monograma y logotipo', 'Papelería y directrices'],
    },
    imageAlt: {
      pt: 'Mockup conceitual de identidade visual e papelaria executiva em azul-marinho, branco e preto fosco',
      en: 'Concept brand identity stationery flat-lay in navy, white, and matte black',
      es: 'Mockup conceptual de identidad visual y papelería ejecutiva',
    },
  },
  {
    id: 'concept-social-media',
    categoryKey: 'social',
    projectType: 'concept',
    image: '/src/assets/images/project_social_media_1798774784827.jpg',
    webp: '/src/assets/images/project_social_media_1798774784827.webp',
    width: 1200,
    height: 896,
    title: {
      pt: 'Direção criativa e grade editorial para redes sociais',
      en: 'Creative direction and editorial grid for social media',
      es: 'Dirección creativa y cuadrícula editorial para redes sociales',
    },
    categoryLabel: {
      pt: 'Redes Sociais',
      en: 'Social Media',
      es: 'Redes Sociales',
    },
    deviceLabel: {
      pt: 'Smartphones',
      en: 'Smartphones',
      es: 'Smartphones',
    },
    summary: {
      pt: 'Proposta conceitual de identidade aplicada ao feed, unindo tipografia limpa, fotografia coerente e ritmo visual equilibrado.',
      en: 'Concept identity proposal applied to social feeds, combining clean typography, cohesive photography, and balanced visual rhythm.',
      es: 'Propuesta conceptual de identidad aplicada al feed, combinando tipografía limpia, fotografía coherente y ritmo visual equilibrado.',
    },
    objective: {
      pt: 'Demonstrar como o planejamento visual evita publicações improvisadas e reforça a imagem profissional da empresa desde a primeira visita.',
      en: 'Demonstrate how planned visual systems prevent inconsistent posting and strengthen brand perception from the first visit.',
      es: 'Demostrar cómo la planificación visual evita publicaciones improvisadas y refuerza la imagen profesional desde la primera visita.',
    },
    solution: {
      pt: 'Grade modular em azul-marinho, branco e preto, templates reutilizáveis e consistência estética entre conteúdos informativos e comerciais.',
      en: 'Modular grid in navy, white, and black, reusable templates, and visual consistency across informative and commercial posts.',
      es: 'Cuadrícula modular, plantillas reutilizables y consistencia estética entre contenidos informativos y comerciales.',
    },
    services: {
      pt: ['Artes para redes sociais', 'Direção criativa', 'Planejamento visual'],
      en: ['Social media graphics', 'Creative direction', 'Visual planning'],
      es: ['Diseños para redes sociales', 'Dirección creativa', 'Planificación visual'],
    },
    imageAlt: {
      pt: 'Mockup conceitual de dois smartphones exibindo direção criativa em azul-marinho e preto para marcas',
      en: 'Concept mockup of two smartphones showing editorial navy and black social media grids',
      es: 'Mockup conceptual de dos smartphones mostrando dirección creativa para marcas',
    },
  },
];

export const SITE_COPY = {
  pt: {
    metaTitle: 'UB Designer — Criação de Sites Profissionais e Web Design',
    metaDescription:
      'Criação de sites profissionais, desenvolvimento de sites para empresas, web design e SEO em Curitiba para clientes no Brasil e na Europa. Peça seu orçamento.',
    skipToContent: 'Ir para o conteúdo principal',
    brandHomeAria: 'UB Designer — Início',
    nav: {
      about: 'Sobre',
      services: 'Serviços',
      portfolio: 'Portfólio',
      process: 'Processo',
      faq: 'FAQ',
      contact: 'Contato',
      cta: 'Solicitar orçamento',
      ariaMain: 'Navegação principal',
      ariaMobile: 'Menu móvel',
      ariaOpenMenu: 'Abrir menu',
      ariaCloseMenu: 'Fechar menu',
      languageLabel: 'Idioma',
    },
    whatsappDefaultMsg:
      'Olá, UB Designer! Gostaria de solicitar um orçamento para fortalecer a presença digital da minha empresa.',
    hero: {
      regionLine: 'Curitiba – Brasil · Atendimento online no Brasil e na Europa',
      selectLangAria: 'Selecionar idioma',
      headline: 'Sua marca merece uma presença digital extraordinária.',
      subheadline:
        'Especialistas em criação de sites profissionais, desenvolvimento de lojas virtuais e soluções digitais para empresas no Brasil e na Europa.',
      primaryCta: 'Solicitar orçamento',
      secondaryCta: 'Conhecer nossos projetos',
      showcaseCaptionDesktop: 'Criação de sites profissionais para desktop',
      showcaseCaptionTablet: 'Lojas virtuais em tablets e celulares',
      showcaseCaptionMobile: 'Web design profissional em smartphones',
      showcaseFallbackDesktop: 'Sites profissionais',
      showcaseFallbackTablet: 'Lojas virtuais',
      showcaseFallbackMobile: 'Experiência mobile',
      marquee: [
        'Criação de sites profissionais',
        'Desenvolvimento de sites',
        'Criação de sites para empresas',
        'Web design profissional',
        'Landing Pages',
        'Lojas virtuais',
        'Identidade visual',
        'SEO e otimização',
      ],
    },
    about: {
      eyebrow: 'Sobre a UB Designer',
      title: 'Soluções digitais estratégicas construídas com seriedade e atenção aos detalhes.',
      p1: 'A UB Designer é uma agência de web design profissional sediada em Curitiba – Paraná, especializada em criação de sites profissionais, desenvolvimento de sites para empresas e experiências online estratégicas que transmitem credibilidade e atraem novos clientes.',
      p2: 'Unimos criatividade, tecnologia e estratégia para atender empresas de Curitiba e região metropolitana, além de clientes em todo o Brasil e na Europa. Nosso compromisso é transformar cada ideia em uma solução digital única, rápida e visualmente marcante.',
      audienceTitle: 'Para quem trabalhamos',
      audienceBody:
        'Pequenas, médias e grandes empresas, empreendedores, profissionais autônomos, lojas, prestadores de serviços e marcas que desejam fortalecer sua presença digital no Brasil e na Europa.',
      cta: 'Solicitar orçamento',
      highlightsTitle: 'Nosso compromisso em cada entrega',
      highlights: [
        {
          number: '01',
          title: 'Soluções digitais personalizadas',
          description:
            'Cada projeto é estruturado do zero de acordo com a identidade, os objetivos e o público do seu negócio.',
        },
        {
          number: '02',
          title: 'Atenção aos detalhes',
          description:
            'Cuidado com alinhamento, tipografia, contraste acessível e leitura confortável em todas as resoluções.',
        },
        {
          number: '03',
          title: 'Planejamento estratégico',
          description:
            'Definimos arquitetura de conteúdo, etapas e prioridades antes do início da criação visual e técnica.',
        },
        {
          number: '04',
          title: 'Design profissional',
          description:
            'Estética moderna, limpa e atemporal voltada a transmitir solidez e valorizar a percepção da sua marca.',
        },
        {
          number: '05',
          title: 'Compromisso com cada projeto',
          description:
            'Acompanhamento dedicado do primeiro alinhamento até a entrega final e orientações de uso.',
        },
        {
          number: '06',
          title: 'Atendimento no Brasil e na Europa',
          description:
            'Atuação online e acompanhamento remoto em português, inglês e espanhol, respeitando diferentes fusos horários.',
        },
      ],
    },
    services: {
      eyebrow: 'Serviços',
      title: 'Frentes integradas para posicionar e fortalecer sua marca.',
      subtitle:
        'Conheça nossas soluções em design e desenvolvimento. Cada projeto recebe uma proposta clara e adequada à realidade do seu negócio.',
      benefitsLabel: 'Benefícios principais',
      quoteAction: 'Solicitar orçamento',
      bottomPrompt: 'Precisa combinar mais de um serviço ou solicitar um escopo personalizado?',
      bottomCta: 'Falar com um especialista',
      items: [
        {
          number: '01',
          title: 'Criação de sites profissionais',
          description:
            'Desenvolvimento de sites sob medida para empresas com layout exclusivo, responsivo e estruturado para transmitir autoridade e gerar contatos.',
          benefits: [
            'Visual exclusivo alinhado à sua marca',
            'Navegação fluida em computadores e celulares',
            'Estrutura preparada para indexação no Google',
          ],
          featured: true,
        },
        {
          number: '02',
          title: 'Landing pages de alta conversão',
          description:
            'Páginas estratégicas focadas em apresentar sua oferta, serviço ou campanha com clareza visual e chamadas objetivas para orçamento e WhatsApp.',
          benefits: [
            'Hierarquia objetiva voltada à ação do visitante',
            'Carregamento leve e leitura escaneável',
            'Integração direta com WhatsApp e formulário',
          ],
          featured: true,
        },
        {
          number: '03',
          title: 'Desenvolvimento de lojas virtuais',
          description:
            'E-commerces organizados, responsivos e intuitivos para valorizar seus produtos e tornar a jornada de compra simples no Brasil e na Europa.',
          benefits: [
            'Vitrine limpa com foco na experiência mobile',
            'Organização clara de categorias e produtos',
            'Ambiente visual que reforça confiança na compra',
          ],
        },
        {
          number: '04',
          title: 'Design e identidade digital',
          description:
            'Criação de logotipo, paleta cromática, tipografia e diretrizes visuais para unificar a presença da sua marca no ambiente digital e impresso.',
          benefits: [
            'Diferenciação visual em materiais digitais e impressos',
            'Consistência entre site, redes e apresentações',
            'Arquivos organizados e guia de aplicação',
          ],
        },
        {
          number: '05',
          title: 'Artes para redes sociais',
          description:
            'Peças profissionais para feed, stories e campanhas, criadas com coerência estética e foco na comunicação da sua empresa.',
          benefits: [
            'Padrão visual profissional em cada publicação',
            'Templates pensados para clareza e leitura no celular',
            'Mais consistência na percepção da sua marca',
          ],
        },
        {
          number: '06',
          title: 'Gestão de redes sociais',
          description:
            'Planejamento editorial, organização de calendário e consistência na comunicação para manter sua marca presente com propósito.',
          benefits: [
            'Calendário estruturado de publicações',
            'Alinhamento entre conteúdo visual e posicionamento',
            'Acompanhamento regular conforme o plano contratado',
          ],
        },
        {
          number: '07',
          title: 'Otimização e modernização de sites',
          description:
            'Redesign visual, atualizações técnicas, ajustes de desempenho e manutenção preventiva para manter seu site moderno, rápido e seguro.',
          benefits: [
            'Melhoria de usabilidade, velocidade e leitura mobile',
            'Correções e atualizações técnicas com agilidade',
            'Suporte conforme o escopo ou plano contratado',
          ],
        },
        {
          number: '08',
          title: 'Soluções digitais e SEO para empresas',
          description:
            'Estrutura semântica, SEO técnico internacional (PT/EN/ES) e soluções digitais integradas para fortalecer a visibilidade orgânica da sua empresa.',
          benefits: [
            'Títulos, metadados e hierarquia H1/H2/H3 organizados',
            'SEO multilíngue com hreflang e carregamento rápido',
            'Boas práticas técnicas alinhadas ao Google',
          ],
        },
      ],
    },
    portfolio: {
      eyebrow: 'Portfólio',
      title: 'Apresentação visual em computadores, tablets e celulares.',
      subtitle:
        'Para manter total transparência, identificamos claramente o que é demonstração conceitual. Os estudos abaixo ilustram nosso padrão de design, arquitetura e execução — sem representar clientes reais.',
      typeLabels: {
        concept: 'Conceito visual',
        real: 'Projeto real',
      },
      categories: {
        all: 'Todos',
        websites: 'Sites & Landing Pages',
        ecommerce: 'Lojas Virtuais',
        branding: 'Identidade Visual',
        social: 'Redes Sociais',
      } as Record<ConceptCategoryKey, string>,
      viewDetails: 'Ver detalhes',
      liveButton: 'Visualizar projeto',
      filterAria: 'Filtrar projetos por categoria',
      bannerTitle: 'Gostou do padrão visual? Podemos criar um projeto exclusivo para sua marca.',
      bannerBody:
        'Atendimento próximo pelo WhatsApp com proposta transparente de escopo, prazos e investimento em reais (R$) ou euros (€).',
      modal: {
        objectiveTitle: 'Objetivo do projeto',
        solutionTitle: 'Solução desenvolvida',
        servicesTitle: 'Serviços contemplados',
        cta: 'Solicitar orçamento semelhante',
        closeAria: 'Fechar detalhes do projeto',
      },
    },
    process: {
      eyebrow: 'Processo de trabalho',
      title: 'Etapas claras do primeiro contato à entrega.',
      subtitle:
        'Conduzimos cada projeto de forma organizada e transparente para que você saiba exatamente o que acontece em cada fase.',
      steps: [
        {
          number: '01',
          title: 'Primeiro contato',
          description: 'Conversamos pelo WhatsApp, e-mail ou formulário para conhecer sua empresa e sua demanda inicial.',
        },
        {
          number: '02',
          title: 'Entendimento das necessidades',
          description: 'Levantamos objetivos, público-alvo, referências visuais e funcionalidades essenciais do projeto.',
        },
        {
          number: '03',
          title: 'Planejamento e orçamento',
          description: 'Apresentamos proposta formal detalhando escopo, prazo, valor, condições de pagamento e revisões.',
        },
        {
          number: '04',
          title: 'Design e desenvolvimento',
          description: 'Criamos a interface visual e construímos a solução responsiva para celulares, tablets e computadores.',
        },
        {
          number: '05',
          title: 'Apresentação e revisões',
          description: 'Compartilhamos a prévia para avaliação e aplicamos os ajustes combinados dentro do escopo aprovado.',
        },
        {
          number: '06',
          title: 'Aprovação e entrega',
          description: 'Após validação final, realizamos a publicação ou o envio completo dos arquivos prontos para uso.',
        },
        {
          number: '07',
          title: 'Suporte conforme contratado',
          description: 'Oferecemos acompanhamento pós-entrega e manutenção de acordo com o serviço ou plano escolhido.',
        },
      ],
      whyTitle: 'Por que escolher a UB Designer?',
      whySubtitle:
        'Cada decisão de design e tecnologia é orientada à clareza, à confiabilidade e ao bom funcionamento do seu site ou identidade.',
      whyItems: [
        {
          title: 'Atendimento personalizado',
          description: 'Contato direto para compreender a realidade da sua empresa e responder suas dúvidas com proximidade.',
        },
        {
          title: 'Soluções desenvolvidas para cada negócio',
          description: 'Escopo e layout pensados sob medida para os objetivos e o público da sua marca.',
        },
        {
          title: 'Design moderno e estratégico',
          description: 'Composição equilibrada, tipografia precisa e hierarquia voltada à credibilidade e à ação.',
        },
        {
          title: 'Experiência otimizada em dispositivos móveis',
          description: 'Projetos testados e ajustados para leitura e navegação confortáveis em celulares e tablets.',
        },
        {
          title: 'Comunicação transparente',
          description: 'Clareza sobre escopo, domínio, hospedagem, revisões, pagamento e prazos, sem promessas irreais.',
        },
        {
          title: 'Compromisso com prazos acordados',
          description: 'Cronograma planejado em conjunto e acompanhamento constante de cada etapa.',
        },
        {
          title: 'Suporte após a entrega, conforme contratado',
          description: 'Segurança de contar com apoio técnico ou planos de manutenção após o lançamento.',
        },
      ],
    },
    international: {
      eyebrow: 'Atendimento internacional',
      title: 'Atendimento online para clientes no Brasil e na Europa.',
      description:
        'Conduzimos reuniões, aprovações e entregas remotamente em português, inglês e espanhol. Assim, empresas brasileiras e europeias contam com a mesma organização, proximidade e padrão visual.',
      points: [
        'Comunicação completa em português, inglês e espanhol',
        'Orçamentos transparentes em reais (R$) e euros (€)',
        'Acompanhamento remoto estruturado entre Brasil e Europa',
      ],
      cta: 'Converse com a UB Designer',
    },
    reviews: {
      eyebrow: 'Transparência em avaliações',
      title: 'Espaço reservado exclusivamente para depoimentos reais.',
      description:
        'A UB Designer não utiliza avaliações fictícias, notas inventadas ou promessas não confirmadas. Este espaço é dedicado aos relatos verdadeiros de clientes atendidos por nós.',
      cardTitle: 'Já contratou a UB Designer?',
      cardBody:
        'Sua avaliação verdadeira ajuda outras empresas a conhecerem nosso processo. Envie seu relato pelo WhatsApp ou e-mail.',
      whatsappCta: 'Enviar avaliação pelo WhatsApp',
      emailCta: 'Enviar por e-mail',
      emailSubject: 'Avaliação de cliente — UB Designer',
      whatsappMsg:
        'Olá, UB Designer! Gostaria de compartilhar minha avaliação real sobre o projeto desenvolvido.',
    },
    faq: {
      eyebrow: 'Perguntas frequentes',
      title: 'Respostas diretas sobre orçamento, prazos, domínio e suporte.',
      subtitle:
        'Tudo o que você precisa saber antes de solicitar uma proposta com a UB Designer.',
      contactLink: 'Ir para o formulário de orçamento',
      items: [
        {
          q: 'Como funciona o orçamento?',
          a: 'Você informa seu objetivo pelo formulário, WhatsApp ou e-mail. Analisamos as necessidades do projeto e enviamos uma proposta formal detalhando escopo, entregas, prazo e investimento.',
        },
        {
          q: 'Como funciona o pagamento?',
          a: 'As formas de pagamento e a divisão por etapas são alinhadas de maneira transparente na proposta comercial antes do início dos trabalhos, sem custos ocultos.',
        },
        {
          q: 'Quais são os prazos de desenvolvimento?',
          a: 'O prazo varia conforme o tipo e a complexidade do projeto. Uma landing page costuma ser entregue mais rapidamente do que um site institucional completo ou loja virtual. O cronograma é sempre acordado na proposta.',
        },
        {
          q: 'Domínio e hospedagem estão incluídos?',
          a: 'Por padrão, domínio e hospedagem são contratados separadamente em nome do cliente, assegurando total propriedade e autonomia. Orientamos a escolha e apoiamos a configuração conforme combinado na proposta.',
        },
        {
          q: 'Como funciona a manutenção após a entrega?',
          a: 'Após a entrega, oferecemos suporte conforme o serviço contratado. Caso deseje atualizações recorrentes, melhorias ou acompanhamento técnico contínuo, você pode optar por um plano de manutenção.',
        },
        {
          q: 'Posso solicitar revisões e alterações?',
          a: 'Sim. As etapas de revisão fazem parte do nosso processo para ajustes alinhados ao escopo aprovado. Alterações adicionais fora do escopo inicial são combinadas e orçadas com total transparência.',
        },
        {
          q: 'Os projetos funcionam bem em celulares e tablets?',
          a: 'Sim. Todos os sites, landing pages e lojas virtuais são planejados de forma responsiva para oferecer leitura e navegação confortáveis em celulares, tablets e computadores.',
        },
        {
          q: 'A UB Designer atende clientes na Europa?',
          a: 'Sim. Atendemos empresas no Brasil e na Europa de forma totalmente online, com comunicação em português, inglês e espanhol e propostas em reais (R$) ou euros (€).',
        },
      ],
    },
    contact: {
      eyebrow: 'Contato e orçamento',
      title: 'Conte sobre o seu projeto e solicite um orçamento.',
      subtitle:
        'Preencha os dados abaixo ou fale diretamente pelo WhatsApp ou e-mail. Retornamos com clareza sobre os próximos passos, prazo estimado e proposta.',
      whatsappLabel: 'WhatsApp',
      emailLabel: 'E-mail profissional',
      instagramLabel: 'Instagram',
      instagramStatus: 'Em atualização',
      locationLabel: 'Base',
      internationalNote: 'Atendimento online em R$ e € para Brasil e Europa',
      directWhatsAppCta: 'Prefere agilidade? Chame no WhatsApp',
      form: {
        nameLabel: 'Nome',
        namePlaceholder: 'Seu nome completo',
        nameError: 'Informe seu nome completo.',
        companyLabel: 'Empresa',
        companyPlaceholder: 'Nome da empresa ou marca',
        contactLabel: 'WhatsApp ou e-mail',
        contactPlaceholder: 'Ex.: +55 41 99999-9999 ou voce@empresa.com',
        contactError: 'Informe um e-mail válido ou telefone/WhatsApp.',
        countryLabel: 'País',
        countryOptions: [
          'Brasil',
          'Portugal',
          'Espanha',
          'Reino Unido',
          'Alemanha',
          'França',
          'Itália',
          'Outro país',
        ],
        serviceLabel: 'Serviço desejado',
        currencyLabel: 'Moeda da proposta',
        currencyAria: 'Selecionar moeda do orçamento',
        budgetLabel: 'Orçamento estimado',
        budgetOptionsByCurrency: {
          BRL: [
            'A definir na proposta',
            'Até R$ 2.500',
            'R$ 2.500 a R$ 5.000',
            'R$ 5.000 a R$ 10.000',
            'Acima de R$ 10.000',
          ],
          EUR: [
            'A definir na proposta',
            'Até € 450',
            '€ 450 a € 900',
            '€ 900 a € 1.800',
            'Acima de € 1.800',
          ],
        },
        messageLabel: 'Descrição do projeto',
        messagePlaceholder:
          'Descreva seu objetivo, principais necessidades e prazo desejado.',
        messageError: 'Descreva brevemente o projeto (mínimo de 10 caracteres).',
        submit: 'Solicitar orçamento',
        successTitle: 'Solicitação pronta para envio',
        successBody:
          'Obrigado, {name}. Organizamos todas as informações do seu pedido. Escolha abaixo como prefere enviar para a UB Designer.',
        sendWhatsApp: 'Enviar pelo WhatsApp',
        sendEmail: 'Enviar por e-mail',
        reset: 'Preencher novo orçamento',
        summaryLabels: {
          greeting: 'Olá, UB Designer! Meu nome é {name}.',
          company: 'Empresa',
          country: 'País',
          contact: 'Contato',
          service: 'Serviço desejado',
          currency: 'Moeda',
          budget: 'Orçamento estimado',
          message: 'Descrição do projeto',
          subject: 'Orçamento',
        },
      },
    },
    footer: {
      description:
        'Agência de Design Digital, Desenvolvimento de Sites e Soluções Criativas para empresas no Brasil e na Europa.',
      navTitle: 'Navegação',
      servicesTitle: 'Serviços',
      contactTitle: 'Contatos',
      socialTitle: 'Redes sociais & Idioma',
      instagramText: 'Instagram · Em atualização',
      privacy: 'Política de Privacidade',
      terms: 'Termos de Uso',
      rights: 'Todos os direitos reservados.',
      region: 'Curitiba – Paraná – Brasil',
    },
    floatingWhatsAppAria: 'Converse com a UB Designer no WhatsApp',
    floatingWhatsAppLabel: 'WhatsApp',
    legal: {
      privacy: {
        title: 'Política de Privacidade',
        updated: 'Última atualização: 2027',
        sections: [
          {
            heading: '1. Coleta de informações',
            body: 'Este site institucional não armazena seus dados pessoais em banco de dados próprio. Os dados preenchidos no formulário de orçamento servem apenas para preparar a mensagem enviada voluntariamente por você via WhatsApp ou e-mail (UBdesigner0@gmail.com).',
          },
          {
            heading: '2. Uso das informações',
            body: 'As informações compartilhadas no atendimento são utilizadas exclusivamente para responder solicitações, elaborar propostas e conduzir serviços contratados com a UB Designer.',
          },
          {
            heading: '3. Preferência de idioma e análise opcional',
            body: 'O navegador pode salvar localmente sua preferência de idioma (português, inglês ou espanhol). Caso ferramentas de análise como Google Analytics sejam ativadas no domínio final, apenas dados agregados e anonimizados de navegação serão considerados, respeitando preferências de privacidade do navegador.',
          },
          {
            heading: '4. Contato',
            body: 'Para esclarecimentos sobre privacidade ou dados enviados em atendimentos, entre em contato pelo e-mail UBdesigner0@gmail.com ou WhatsApp +55 (41) 99623-4270.',
          },
        ],
      },
      terms: {
        title: 'Termos de Uso',
        updated: 'Última atualização: 2027',
        sections: [
          {
            heading: '1. Finalidade',
            body: 'Este site apresenta informações institucionais, serviços, processo de trabalho e demonstrações conceituais da UB Designer para facilitar o contato e pedidos de orçamento.',
          },
          {
            heading: '2. Projetos reais e conceitos',
            body: 'Demonstrações visuais e conceitos exibidos no portfólio são claramente identificados como tal, sem representar clientes reais ou garantias de resultado comercial.',
          },
          {
            heading: '3. Propostas comerciais',
            body: 'Escopo, prazos, pagamentos, revisões, domínio, hospedagem e suporte são definidos na proposta formal aprovada entre as partes.',
          },
          {
            heading: '4. Propriedade intelectual',
            body: 'A marca UB Designer, textos, monograma e layouts originais pertencem à UB Designer e não devem ser reproduzidos sem autorização prévia.',
          },
        ],
      },
      close: 'Fechar',
    },
  },
  en: {
    metaTitle: 'UB Designer — Professional Website Design & Development',
    metaDescription:
      'Professional website design and website development from Curitiba for businesses in Brazil and Europe. Custom sites, e-commerce, and SEO. Request a quote.',
    skipToContent: 'Skip to main content',
    brandHomeAria: 'UB Designer — Home',
    nav: {
      about: 'About',
      services: 'Services',
      portfolio: 'Portfolio',
      process: 'Process',
      faq: 'FAQ',
      contact: 'Contact',
      cta: 'Request a quote',
      ariaMain: 'Primary navigation',
      ariaMobile: 'Mobile menu',
      ariaOpenMenu: 'Open menu',
      ariaCloseMenu: 'Close menu',
      languageLabel: 'Language',
    },
    whatsappDefaultMsg:
      'Hello UB Designer! I would like to request a quote to strengthen my company’s digital presence.',
    hero: {
      regionLine: 'Curitiba – Brazil · Online service for Brazil & Europe',
      selectLangAria: 'Select language',
      headline: 'Your brand deserves an extraordinary digital presence.',
      subheadline:
        'We specialize in professional website design, e-commerce development, and digital solutions for companies across Brazil and Europe.',
      primaryCta: 'Request a quote',
      secondaryCta: 'Explore our projects',
      showcaseCaptionDesktop: 'Website development on desktop',
      showcaseCaptionTablet: 'Online stores on tablets & mobile',
      showcaseCaptionMobile: 'Website design on smartphones',
      showcaseFallbackDesktop: 'Professional websites',
      showcaseFallbackTablet: 'Online stores',
      showcaseFallbackMobile: 'Mobile experience',
      marquee: [
        'Website design',
        'Website development',
        'Professional websites',
        'Landing Pages',
        'Online stores',
        'Visual identity',
        'Website maintenance',
        'SEO & optimization',
      ],
    },
    about: {
      eyebrow: 'About UB Designer',
      title: 'Strategic digital solutions built with care and attention to detail.',
      p1: 'UB Designer is a digital design agency based in Curitiba, Brazil, specializing in professional website design and website development. We build custom solutions for businesses, entrepreneurs, and brands seeking stronger credibility and sustainable online visibility.',
      p2: 'We combine creativity, technology, and strategy to support companies in Curitiba as well as remote clients across Brazil and Europe. Our commitment is to transform every idea into a unique, fast, and visually distinctive website.',
      audienceTitle: 'Who we work with',
      audienceBody:
        'Small, medium, and large businesses, entrepreneurs, independent professionals, retailers, service providers, and brands seeking a stronger digital presence in Brazil and Europe.',
      cta: 'Request a quote',
      highlightsTitle: 'Our commitment on every project',
      highlights: [
        {
          number: '01',
          title: 'Custom digital solutions',
          description:
            'Every project is structured from scratch around your brand identity, goals, and target audience.',
        },
        {
          number: '02',
          title: 'Attention to detail',
          description:
            'Careful alignment, typography, accessible contrast, and comfortable reading across every screen size.',
        },
        {
          number: '03',
          title: 'Strategic planning',
          description:
            'Content architecture, milestones, and priorities are aligned before visual creation and development begin.',
        },
        {
          number: '04',
          title: 'Professional design',
          description:
            'Modern, clean, and timeless aesthetics built to project reliability and elevate how your brand is perceived.',
        },
        {
          number: '05',
          title: 'Commitment to each project',
          description:
            'Dedicated guidance from initial discovery through final delivery and practical usage orientation.',
        },
        {
          number: '06',
          title: 'Serving Brazil & Europe',
          description:
            'Online service and remote follow-up in Portuguese, English, and Spanish, accommodating international time zones.',
        },
      ],
    },
    services: {
      eyebrow: 'Services',
      title: 'Integrated capabilities to position and strengthen your brand.',
      subtitle:
        'Explore our design and development services. Every project receives a clear proposal shaped around your business reality.',
      benefitsLabel: 'Key benefits',
      quoteAction: 'Request a quote',
      bottomPrompt: 'Need to combine multiple services or request a custom scope?',
      bottomCta: 'Speak with a specialist',
      items: [
        {
          number: '01',
          title: 'Professional website creation',
          description:
            'Custom website design and development structured to present your company with authority, load fast, and encourage qualified inquiries.',
          benefits: [
            'Custom visual direction aligned with your brand',
            'Smooth navigation across desktop and mobile',
            'Clean structure ready for search indexing',
          ],
          featured: true,
        },
        {
          number: '02',
          title: 'High-conversion landing pages',
          description:
            'Focused pages crafted to present your offer, service, or campaign with visual clarity and direct calls to action via form and WhatsApp.',
          benefits: [
            'Objective hierarchy guiding visitor action',
            'Lightweight loading and scannable reading',
            'Direct integration with WhatsApp and quote forms',
          ],
          featured: true,
        },
        {
          number: '03',
          title: 'E-commerce development',
          description:
            'Organized, responsive, and intuitive online stores designed to showcase products and simplify shopping for Brazil and Europe.',
          benefits: [
            'Clean storefront focused on mobile usability',
            'Clear product and category organization',
            'Visual environment that supports buyer confidence',
          ],
        },
        {
          number: '04',
          title: 'Digital design & brand identity',
          description:
            'Logo, color palette, typography, and brand guidelines to unify how your company appears across web, social, and print.',
          benefits: [
            'Distinctive look across digital and print assets',
            'Consistency across website, social, and decks',
            'Organized files and clear usage guidelines',
          ],
        },
        {
          number: '05',
          title: 'Social media graphics',
          description:
            'Professional assets for feeds, stories, and campaigns, designed with aesthetic coherence and clear messaging.',
          benefits: [
            'Polished visual standard on every post',
            'Templates built for mobile legibility',
            'Stronger consistency in brand perception',
          ],
        },
        {
          number: '06',
          title: 'Social media management',
          description:
            'Editorial planning, calendar organization, and consistent messaging to keep your brand present with purpose.',
          benefits: [
            'Structured publishing calendar',
            'Alignment between visuals and brand positioning',
            'Regular follow-up based on the selected plan',
          ],
        },
        {
          number: '07',
          title: 'Website optimization & modernization',
          description:
            'Visual redesign, technical updates, speed tuning, and preventive care to keep your existing website modern, fast, and reliable.',
          benefits: [
            'Stronger usability, speed, and mobile legibility',
            'Timely content updates and technical fixes',
            'Support aligned with your contracted scope or plan',
          ],
        },
        {
          number: '08',
          title: 'Digital solutions & SEO for business',
          description:
            'Semantic structure, international technical SEO (PT/EN/ES), and integrated digital foundations to grow organic search visibility.',
          benefits: [
            'Structured titles, metadata, and H1/H2/H3 hierarchy',
            'Multilingual hreflang setup and faster page loads',
            'Technical foundations aligned with Google',
          ],
        },
      ],
    },
    portfolio: {
      eyebrow: 'Portfolio',
      title: 'Visual showcase across desktop, tablet, and mobile.',
      subtitle:
        'For full transparency, concept demonstrations are clearly labeled. The studies below illustrate our design, architecture, and craft standards—they do not represent real client commissions.',
      typeLabels: {
        concept: 'Visual concept',
        real: 'Real project',
      },
      categories: {
        all: 'All',
        websites: 'Websites & Landing Pages',
        ecommerce: 'Online Stores',
        branding: 'Visual Identity',
        social: 'Social Media',
      } as Record<ConceptCategoryKey, string>,
      viewDetails: 'View details',
      liveButton: 'View live project',
      filterAria: 'Filter projects by category',
      bannerTitle: 'Like this visual standard? We can craft a custom project for your brand.',
      bannerBody:
        'Direct WhatsApp consultation with a transparent proposal on scope, timelines, and investment in Euros (€) or Brazilian Reais (R$).',
      modal: {
        objectiveTitle: 'Project objective',
        solutionTitle: 'Solution developed',
        servicesTitle: 'Services covered',
        cta: 'Request a similar quote',
        closeAria: 'Close project details',
      },
    },
    process: {
      eyebrow: 'Workflow',
      title: 'Clear stages from first contact to delivery.',
      subtitle:
        'Every project follows an organized, transparent path so you always know what happens next.',
      steps: [
        {
          number: '01',
          title: 'First contact',
          description: 'We connect via WhatsApp, email, or the quote form to learn about your company and initial goals.',
        },
        {
          number: '02',
          title: 'Understanding needs',
          description: 'We map objectives, target audience, visual references, and essential features for your project.',
        },
        {
          number: '03',
          title: 'Planning & quote',
          description: 'We send a formal proposal detailing scope, timeline, investment, payment terms, and revisions.',
        },
        {
          number: '04',
          title: 'Design & development',
          description: 'We create the visual interface and build a responsive solution for phones, tablets, and desktops.',
        },
        {
          number: '05',
          title: 'Presentation & revisions',
          description: 'We share the preview for review and apply agreed adjustments within the approved scope.',
        },
        {
          number: '06',
          title: 'Approval & delivery',
          description: 'Upon final approval, we launch the site or deliver complete, organized files ready for use.',
        },
        {
          number: '07',
          title: 'Support as contracted',
          description: 'Post-delivery guidance and maintenance provided according to the contracted service or plan.',
        },
      ],
      whyTitle: 'Why choose UB Designer?',
      whySubtitle:
        'Every design and engineering decision prioritizes clarity, reliability, and smooth performance across devices.',
      whyItems: [
        {
          title: 'Personalized service',
          description: 'Direct communication to understand your business reality and answer questions attentively.',
        },
        {
          title: 'Solutions built for each business',
          description: 'Scope and layout tailored specifically around your brand goals and audience.',
        },
        {
          title: 'Modern, strategic design',
          description: 'Balanced composition, refined typography, and hierarchy focused on credibility and action.',
        },
        {
          title: 'Mobile-optimized experience',
          description: 'Projects reviewed and refined for comfortable reading and browsing on phones and tablets.',
        },
        {
          title: 'Transparent communication',
          description: 'Clarity on scope, domain, hosting, revisions, payment, and timelines—no unrealistic promises.',
        },
        {
          title: 'Commitment to agreed timelines',
          description: 'Schedules planned together with steady progress updates across every stage.',
        },
        {
          title: 'Post-delivery support as contracted',
          description: 'Peace of mind with technical support or optional maintenance plans after launch.',
        },
      ],
    },
    international: {
      eyebrow: 'International service',
      title: 'Online collaboration for clients in Brazil and Europe.',
      description:
        'Meetings, reviews, and deliveries are conducted remotely in Portuguese, English, and Spanish—giving Brazilian and European companies the same organization, closeness, and visual standard.',
      points: [
        'Full communication in Portuguese, English, and Spanish',
        'Transparent proposals in Euros (€) and Brazilian Reais (R$)',
        'Structured remote tracking across Brazil and Europe',
      ],
      cta: 'Chat with UB Designer',
    },
    reviews: {
      eyebrow: 'Review transparency',
      title: 'Reserved exclusively for genuine client feedback.',
      description:
        'UB Designer does not use fictional reviews, invented ratings, or unverified claims. This space is dedicated strictly to real feedback from clients we have worked with.',
      cardTitle: 'Worked with UB Designer?',
      cardBody:
        'Your genuine review helps other businesses understand how we work. Share your feedback via WhatsApp or email.',
      whatsappCta: 'Send review via WhatsApp',
      emailCta: 'Send via email',
      emailSubject: 'Client review — UB Designer',
      whatsappMsg:
        'Hello UB Designer! I would like to share a genuine review about the project we worked on.',
    },
    faq: {
      eyebrow: 'Frequently asked questions',
      title: 'Direct answers on quotes, timelines, domain, and support.',
      subtitle:
        'Everything you need to know before requesting a proposal from UB Designer.',
      contactLink: 'Go to quote request form',
      items: [
        {
          q: 'How does the quote process work?',
          a: 'Share your goals via the form, WhatsApp, or email. We evaluate project requirements and send a formal proposal outlining scope, deliverables, timeline, and investment.',
        },
        {
          q: 'How does payment work?',
          a: 'Payment methods and milestone schedules are clearly documented in the formal proposal before work begins, with no hidden fees.',
        },
        {
          q: 'What are the development timelines?',
          a: 'Timelines depend on project type and complexity. A landing page typically takes less time than a full corporate website or online store. Exact schedules are always agreed in the proposal.',
        },
        {
          q: 'Are domain and hosting included?',
          a: 'By default, domain and hosting are separate services registered in the client’s name for full ownership and control. We guide selection and assist with setup as stated in the proposal.',
        },
        {
          q: 'How does maintenance work after delivery?',
          a: 'Post-delivery support is provided according to the contracted service. For recurring updates, refinements, or ongoing care, optional maintenance plans are available.',
        },
        {
          q: 'Can I request revisions and changes?',
          a: 'Yes. Review rounds are built into our workflow for adjustments aligned with the approved scope. Extra changes outside the initial scope are quoted transparently.',
        },
        {
          q: 'Do projects work well on phones and tablets?',
          a: 'Yes. Every website, landing page, and online store is crafted responsively for comfortable reading and navigation on phones, tablets, and desktops.',
        },
        {
          q: 'Does UB Designer serve clients in Europe?',
          a: 'Yes. We serve businesses in Brazil and Europe completely online, with communication in Portuguese, English, and Spanish and proposals in Euros (€) or Brazilian Reais (R$).',
        },
      ],
    },
    contact: {
      eyebrow: 'Contact & quote',
      title: 'Tell us about your project and request a quote.',
      subtitle:
        'Fill out the details below or contact us directly via WhatsApp or email. We reply clearly with next steps, estimated timelines, and proposal options.',
      whatsappLabel: 'WhatsApp',
      emailLabel: 'Professional email',
      instagramLabel: 'Instagram',
      instagramStatus: 'Coming soon',
      locationLabel: 'Location',
      internationalNote: 'Online service in EUR (€) and BRL (R$) for Brazil & Europe',
      directWhatsAppCta: 'Prefer a quick chat? Message us on WhatsApp',
      form: {
        nameLabel: 'Name',
        namePlaceholder: 'Your full name',
        nameError: 'Please enter your full name.',
        companyLabel: 'Company',
        companyPlaceholder: 'Company or brand name',
        contactLabel: 'WhatsApp or email',
        contactPlaceholder: 'e.g. +351 912 345 678 or you@company.com',
        contactError: 'Please enter a valid email address or phone/WhatsApp number.',
        countryLabel: 'Country',
        countryOptions: [
          'Brazil',
          'Portugal',
          'Spain',
          'United Kingdom',
          'Germany',
          'France',
          'Italy',
          'Other country',
        ],
        serviceLabel: 'Service needed',
        currencyLabel: 'Proposal currency',
        currencyAria: 'Select quote currency',
        budgetLabel: 'Estimated budget',
        budgetOptionsByCurrency: {
          BRL: [
            'To be defined in proposal',
            'Up to R$ 2,500',
            'R$ 2,500 – R$ 5,000',
            'R$ 5,000 – R$ 10,000',
            'Above R$ 10,000',
          ],
          EUR: [
            'To be defined in proposal',
            'Up to € 450',
            '€ 450 – € 900',
            '€ 900 – € 1,800',
            'Above € 1,800',
          ],
        },
        messageLabel: 'Project description',
        messagePlaceholder:
          'Describe your goals, key needs, and desired timeline.',
        messageError: 'Please provide a brief project description (at least 10 characters).',
        submit: 'Request a quote',
        successTitle: 'Quote request ready to send',
        successBody:
          'Thank you, {name}. All your request details are organized. Choose below how you prefer to send them to UB Designer.',
        sendWhatsApp: 'Send via WhatsApp',
        sendEmail: 'Send via email',
        reset: 'Start another quote request',
        summaryLabels: {
          greeting: 'Hello UB Designer! My name is {name}.',
          company: 'Company',
          country: 'Country',
          contact: 'Contact',
          service: 'Service needed',
          currency: 'Currency',
          budget: 'Estimated budget',
          message: 'Project description',
          subject: 'Quote request',
        },
      },
    },
    footer: {
      description:
        'Digital Design Agency, Web Development, and Creative Solutions for businesses in Brazil and Europe.',
      navTitle: 'Navigation',
      servicesTitle: 'Services',
      contactTitle: 'Contact',
      socialTitle: 'Social & Language',
      instagramText: 'Instagram · Coming soon',
      privacy: 'Privacy Policy',
      terms: 'Terms of Use',
      rights: 'All rights reserved.',
      region: 'Curitiba – Paraná – Brazil',
    },
    floatingWhatsAppAria: 'Chat with UB Designer on WhatsApp',
    floatingWhatsAppLabel: 'WhatsApp',
    legal: {
      privacy: {
        title: 'Privacy Policy',
        updated: 'Last updated: 2027',
        sections: [
          {
            heading: '1. Information collection',
            body: 'This website does not store personal data in its own database. Details entered in the quote form are used solely to prepare the message you choose to send via WhatsApp or email (UBdesigner0@gmail.com).',
          },
          {
            heading: '2. Use of information',
            body: 'Information voluntarily shared during correspondence is used exclusively to respond to inquiries, prepare proposals, and deliver contracted services.',
          },
          {
            heading: '3. Language preference & optional analytics',
            body: 'Your browser may store your chosen language preference (Portuguese, English, or Spanish) locally. If analytics tools such as Google Analytics are enabled on the final domain, only aggregated, anonymized usage metrics are recorded while respecting browser privacy settings.',
          },
          {
            heading: '4. Contact',
            body: 'For privacy questions regarding correspondence, reach us at UBdesigner0@gmail.com or WhatsApp +55 (41) 99623-4270.',
          },
        ],
      },
      terms: {
        title: 'Terms of Use',
        updated: 'Last updated: 2027',
        sections: [
          {
            heading: '1. Purpose',
            body: 'This website presents UB Designer’s institutional overview, services, workflow, and concept demonstrations to facilitate inquiries and quote requests.',
          },
          {
            heading: '2. Real projects & concepts',
            body: 'Visual demonstrations and concepts shown in the portfolio are clearly labeled as such and do not represent real client commissions or guaranteed commercial results.',
          },
          {
            heading: '3. Proposals',
            body: 'Scope, timelines, payments, revisions, domain, hosting, and support are governed by the formal proposal approved by both parties.',
          },
          {
            heading: '4. Intellectual property',
            body: 'The UB Designer brand, copy, monogram, and original layouts belong to UB Designer and may not be reproduced without prior permission.',
          },
        ],
      },
      close: 'Close',
    },
  },
  es: {
    metaTitle: 'UB Designer — Diseño Web Profesional y Desarrollo de Sitios',
    metaDescription:
      'Diseño web profesional, creación de sitios web para empresas, tiendas online y SEO desde Curitiba para clientes en Brasil y Europa. Solicita presupuesto.',
    skipToContent: 'Ir al contenido principal',
    brandHomeAria: 'UB Designer — Inicio',
    nav: {
      about: 'Nosotros',
      services: 'Servicios',
      portfolio: 'Portafolio',
      process: 'Proceso',
      faq: 'FAQ',
      contact: 'Contacto',
      cta: 'Solicitar presupuesto',
      ariaMain: 'Navegación principal',
      ariaMobile: 'Menú móvil',
      ariaOpenMenu: 'Abrir menú',
      ariaCloseMenu: 'Cerrar menú',
      languageLabel: 'Idioma',
    },
    whatsappDefaultMsg:
      '¡Hola, UB Designer! Me gustaría solicitar un presupuesto para fortalecer la presencia digital de mi empresa.',
    hero: {
      regionLine: 'Curitiba – Brasil · Atención online para Brasil y Europa',
      selectLangAria: 'Seleccionar idioma',
      headline: 'Tu marca merece una presencia digital extraordinaria.',
      subheadline:
        'Especialistas en diseño web profesional, desarrollo de tiendas online y soluciones digitales para empresas en Brasil y Europa.',
      primaryCta: 'Solicitar presupuesto',
      secondaryCta: 'Ver nuestros proyectos',
      showcaseCaptionDesktop: 'Desarrollo de sitios web en ordenador',
      showcaseCaptionTablet: 'Tiendas online en tablet y móvil',
      showcaseCaptionMobile: 'Diseño web profesional en smartphones',
      showcaseFallbackDesktop: 'Sitios profesionales',
      showcaseFallbackTablet: 'Tiendas online',
      showcaseFallbackMobile: 'Experiencia móvil',
      marquee: [
        'Diseño web profesional',
        'Desarrollo de sitios web',
        'Webs para empresas',
        'Landing Pages',
        'Tiendas online',
        'Identidad visual',
        'Mantenimiento web',
        'SEO y optimización',
      ],
    },
    about: {
      eyebrow: 'Sobre UB Designer',
      title: 'Soluciones digitales estratégicas construidas con rigor y atención al detalle.',
      p1: 'UB Designer es una agencia de diseño digital con sede en Curitiba, Brasil, especializada en diseño web profesional y desarrollo de sitios web. Creamos soluciones a medida para empresas, emprendedores y marcas que buscan mayor credibilidad y visibilidad online sostenible.',
      p2: 'Combinamos creatividad, tecnología y estrategia para atender empresas en Curitiba así como clientes remotos en todo Brasil y Europa. Nuestro compromiso es transformar cada idea en un sitio web único, rápido y visualmente distintivo.',
      audienceTitle: 'Con quién trabajamos',
      audienceBody:
        'Pequeñas, medianas y grandes empresas, emprendedores, profesionales independientes, comercios, proveedores de servicios y marcas que desean fortalecer su presencia digital en Brasil y Europa.',
      cta: 'Solicitar presupuesto',
      highlightsTitle: 'Nuestro compromiso en cada entrega',
      highlights: [
        {
          number: '01',
          title: 'Soluciones digitales a medida',
          description:
            'Cada proyecto se estructura desde cero según la identidad, los objetivos y el público de tu negocio.',
        },
        {
          number: '02',
          title: 'Atención al detalle',
          description:
            'Cuidado con la alineación, tipografía, contraste accesible y lectura cómoda en todas las pantallas.',
        },
        {
          number: '03',
          title: 'Planificación estratégica',
          description:
            'Definimos arquitectura de contenido, etapas y prioridades antes de iniciar la creación visual y técnica.',
        },
        {
          number: '04',
          title: 'Diseño profesional',
          description:
            'Estética moderna, limpia y atemporal pensada para proyectar solidez y elevar el valor de tu marca.',
        },
        {
          number: '05',
          title: 'Compromiso con cada proyecto',
          description:
            'Acompañamiento dedicado desde la primera conversación hasta la entrega final y orientación de uso.',
        },
        {
          number: '06',
          title: 'Atención en Brasil y Europa',
          description:
            'Servicio online y seguimiento remoto en portugués, inglés y español, respetando diferentes husos horarios.',
        },
      ],
    },
    services: {
      eyebrow: 'Servicios',
      title: 'Áreas integradas para posicionar y fortalecer tu marca.',
      subtitle:
        'Conoce nuestras soluciones en diseño y desarrollo. Cada proyecto recibe una propuesta clara y adaptada a la realidad de tu negocio.',
      benefitsLabel: 'Beneficios principales',
      quoteAction: 'Solicitar presupuesto',
      bottomPrompt: '¿Necesitas combinar varios servicios o solicitar un alcance personalizado?',
      bottomCta: 'Hablar con un especialista',
      items: [
        {
          number: '01',
          title: 'Creación de sitios web profesionales',
          description:
            'Desarrollo de sitios web para empresas con diseño exclusivo, adaptable y estructurado para transmitir autoridad y generar contactos.',
          benefits: [
            'Diseño exclusivo alineado con tu marca',
            'Navegación fluida en ordenador y móvil',
            'Estructura preparada para indexación en Google',
          ],
          featured: true,
        },
        {
          number: '02',
          title: 'Landing pages de alta conversión',
          description:
            'Páginas estratégicas enfocadas en presentar tu oferta, servicio o campaña con claridad visual y llamadas directas a presupuesto y WhatsApp.',
          benefits: [
            'Jerarquía objetiva orientada a la acción del visitante',
            'Carga ligera y lectura ágil',
            'Integración directa con WhatsApp y formulario',
          ],
          featured: true,
        },
        {
          number: '03',
          title: 'Desarrollo de tiendas online',
          description:
            'E-commerces organizados, adaptables e intuitivos para destacar tus productos y simplificar el proceso de compra en Brasil y Europa.',
          benefits: [
            'Escaparate limpio enfocado en la experiencia móvil',
            'Organización clara de categorías y productos',
            'Entorno visual que refuerza la confianza al comprar',
          ],
        },
        {
          number: '04',
          title: 'Diseño e identidad digital',
          description:
            'Desarrollo de logotipo, paleta cromática, tipografía y directrices visuales para unificar la presentación de tu marca en web y medios digitales.',
          benefits: [
            'Diferenciación visual en materiales digitales e impresos',
            'Consistencia entre web, redes y presentaciones',
            'Archivos organizados y guía de aplicación',
          ],
        },
        {
          number: '05',
          title: 'Diseños para redes sociales',
          description:
            'Piezas profesionales para feed, historias y campañas, creadas con coherencia estética y comunicación clara.',
          benefits: [
            'Estándar visual profesional en cada publicación',
            'Plantillas pensadas para lectura en móvil',
            'Mayor coherencia en la percepción de tu marca',
          ],
        },
        {
          number: '06',
          title: 'Gestión de redes sociales',
          description:
            'Planificación editorial, organización de calendario y consistencia en el mensaje para mantener tu marca presente con propósito.',
          benefits: [
            'Calendario estructurado de publicaciones',
            'Alineación entre contenido visual y posicionamiento',
            'Seguimiento regular según el plan contratado',
          ],
        },
        {
          number: '07',
          title: 'Optimización y modernización web',
          description:
            'Rediseño visual, actualizaciones técnicas, ajustes de velocidad y cuidado preventivo para mantener tu sitio moderno, rápido y confiable.',
          benefits: [
            'Mejora de usabilidad, velocidad y lectura móvil',
            'Correcciones y actualizaciones técnicas con agilidad',
            'Soporte según el alcance o plan contratado',
          ],
        },
        {
          number: '08',
          title: 'Soluciones digitales y SEO para empresas',
          description:
            'Estructura semántica, SEO técnico internacional (PT/EN/ES) y soluciones digitales integradas para fortalecer tu visibilidad orgánica en buscadores.',
          benefits: [
            'Títulos, metadatos y jerarquía H1/H2/H3 organizados',
            'SEO multilingüe con hreflang y carga rápida',
            'Bases técnicas alineadas con Google',
          ],
        },
      ],
    },
    portfolio: {
      eyebrow: 'Portafolio',
      title: 'Presentación visual en ordenadores, tablets y móviles.',
      subtitle:
        'Para mantener total transparencia, identificamos claramente qué es una demostración conceptual. Los estudios siguientes ilustran nuestro estándar de diseño, arquitectura y ejecución, sin representar clientes reales.',
      typeLabels: {
        concept: 'Concepto visual',
        real: 'Proyecto real',
      },
      categories: {
        all: 'Todos',
        websites: 'Webs y Landing Pages',
        ecommerce: 'Tiendas Online',
        branding: 'Identidad Visual',
        social: 'Redes Sociales',
      } as Record<ConceptCategoryKey, string>,
      viewDetails: 'Ver detalles',
      liveButton: 'Ver proyecto en vivo',
      filterAria: 'Filtrar proyectos por categoría',
      bannerTitle: '¿Te gustó este estándar visual? Podemos crear un proyecto exclusivo para tu marca.',
      bannerBody:
        'Atención cercana por WhatsApp con propuesta transparente de alcance, plazos e inversión en euros (€) o reales (R$).',
      modal: {
        objectiveTitle: 'Objetivo del proyecto',
        solutionTitle: 'Solución desarrollada',
        servicesTitle: 'Servicios incluidos',
        cta: 'Solicitar un presupuesto similar',
        closeAria: 'Cerrar detalles del proyecto',
      },
    },
    process: {
      eyebrow: 'Proceso de trabajo',
      title: 'Etapas claras desde el primer contacto hasta la entrega.',
      subtitle:
        'Conducimos cada proyecto de forma organizada y transparente para que sepas exactamente qué ocurre en cada fase.',
      steps: [
        {
          number: '01',
          title: 'Primer contacto',
          description: 'Conversamos por WhatsApp, correo o formulario para conocer tu empresa y tu necesidad inicial.',
        },
        {
          number: '02',
          title: 'Comprensión de necesidades',
          description: 'Definimos objetivos, público objetivo, referencias visuales y funcionalidades esenciales.',
        },
        {
          number: '03',
          title: 'Planificación y presupuesto',
          description: 'Enviamos propuesta formal detallando alcance, plazo, inversión, pagos y revisiones.',
        },
        {
          number: '04',
          title: 'Diseño y desarrollo',
          description: 'Creamos la interfaz visual y construimos la solución adaptable para móviles, tablets y ordenadores.',
        },
        {
          number: '05',
          title: 'Presentación y revisiones',
          description: 'Compartimos la vista previa para evaluación y aplicamos los ajustes acordados en el alcance aprobado.',
        },
        {
          number: '06',
          title: 'Aprobación y entrega',
          description: 'Tras la validación final, publicamos el sitio o entregamos todos los archivos organizados y listos para usar.',
        },
        {
          number: '07',
          title: 'Soporte según lo contratado',
          description: 'Ofrecemos acompañamiento post-entrega y mantenimiento de acuerdo con el servicio o plan elegido.',
        },
      ],
      whyTitle: '¿Por qué elegir UB Designer?',
      whySubtitle:
        'Cada decisión de diseño y tecnología prioriza la claridad, la confiabilidad y el buen rendimiento en todos los dispositivos.',
      whyItems: [
        {
          title: 'Atención personalizada',
          description: 'Contacto directo para comprender la realidad de tu empresa y resolver dudas con cercanía.',
        },
        {
          title: 'Soluciones creadas para cada negocio',
          description: 'Alcance y diseño pensados a medida para los objetivos y el público de tu marca.',
        },
        {
          title: 'Diseño moderno y estratégico',
          description: 'Composición equilibrada, tipografía precisa y jerarquía orientada a la credibilidad y la acción.',
        },
        {
          title: 'Experiencia optimizada para móviles',
          description: 'Proyectos probados y ajustados para una lectura y navegación cómodas en teléfonos y tablets.',
        },
        {
          title: 'Comunicación transparente',
          description: 'Claridad sobre alcance, dominio, hosting, revisiones, pagos y plazos, sin promesas irreales.',
        },
        {
          title: 'Compromiso con los plazos acordados',
          description: 'Cronograma planificado en conjunto y seguimiento constante en cada etapa.',
        },
        {
          title: 'Soporte post-entrega según contrato',
          description: 'Tranquilidad de contar con apoyo técnico o planes de mantenimiento tras el lanzamiento.',
        },
      ],
    },
    international: {
      eyebrow: 'Atención internacional',
      title: 'Atención online para clientes en Brasil y Europa.',
      description:
        'Realizamos reuniones, revisiones y entregas de forma remota en portugués, inglés y español. Así, empresas brasileñas y europeas cuentan con la misma organización, cercanía y estándar visual.',
      points: [
        'Comunicación completa en portugués, inglés y español',
        'Propuestas transparentes en euros (€) y reales (R$)',
        'Seguimiento remoto estructurado entre Brasil y Europa',
      ],
      cta: 'Hablar con UB Designer',
    },
    reviews: {
      eyebrow: 'Transparencia en reseñas',
      title: 'Espacio reservado exclusivamente para testimonios reales.',
      description:
        'UB Designer no utiliza reseñas ficticias, calificaciones inventadas ni promesas sin confirmar. Este espacio está dedicado estrictamente a opiniones verdaderas de clientes atendidos por nosotros.',
      cardTitle: '¿Ya trabajaste con UB Designer?',
      cardBody:
        'Tu opinión real ayuda a otras empresas a conocer nuestro proceso. Envía tu testimonio por WhatsApp o correo.',
      whatsappCta: 'Enviar reseña por WhatsApp',
      emailCta: 'Enviar por correo',
      emailSubject: 'Reseña de cliente — UB Designer',
      whatsappMsg:
        '¡Hola, UB Designer! Me gustaría compartir mi opinión real sobre el proyecto desarrollado.',
    },
    faq: {
      eyebrow: 'Preguntas frecuentes',
      title: 'Respuestas claras sobre presupuestos, plazos, dominio y soporte.',
      subtitle:
        'Todo lo que necesitas saber antes de solicitar una propuesta con UB Designer.',
      contactLink: 'Ir al formulario de presupuesto',
      items: [
        {
          q: '¿Cómo funciona el presupuesto?',
          a: 'Nos cuentas tu objetivo mediante el formulario, WhatsApp o correo. Analizamos las necesidades del proyecto y enviamos una propuesta formal detallando alcance, entregables, plazo e inversión.',
        },
        {
          q: '¿Cómo funciona el pago?',
          a: 'Las formas de pago y los hitos se acuerdan de forma transparente en la propuesta comercial antes de iniciar el trabajo, sin costes ocultos.',
        },
        {
          q: '¿Cuáles son los plazos de desarrollo?',
          a: 'El plazo depende del tipo y la complejidad del proyecto. Una landing page suele entregarse más rápido que un sitio corporativo completo o una tienda online. El calendario se acuerda siempre en la propuesta.',
        },
        {
          q: '¿Están incluidos el dominio y el hosting?',
          a: 'Por defecto, el dominio y el hosting se contratan por separado a nombre del cliente, garantizando propiedad y control total. Te orientamos en la elección y apoyamos la configuración según la propuesta.',
        },
        {
          q: '¿Cómo funciona el mantenimiento tras la entrega?',
          a: 'Ofrecemos soporte según el servicio contratado. Si necesitas actualizaciones recurrentes, mejoras o seguimiento técnico continuo, puedes optar por un plan de mantenimiento.',
        },
        {
          q: '¿Puedo solicitar revisiones y cambios?',
          a: 'Sí. Las rondas de revisión forman parte de nuestro proceso para ajustes alineados con el alcance aprobado. Los cambios adicionales fuera del alcance inicial se presupuestan con total transparencia.',
        },
        {
          q: '¿Los proyectos funcionan bien en móviles y tablets?',
          a: 'Sí. Todos los sitios web, landing pages y tiendas online están diseñados de forma adaptable para ofrecer una lectura y navegación cómodas en móviles, tablets y ordenadores.',
        },
        {
          q: '¿UB Designer atiende clientes en Europa?',
          a: 'Sí. Atendemos empresas en Brasil y Europa de forma totalmente online, con comunicación en portugués, inglés y español y presupuestos en euros (€) o reales (R$).',
        },
      ],
    },
    contact: {
      eyebrow: 'Contacto y presupuesto',
      title: 'Cuéntanos sobre tu proyecto y solicita un presupuesto.',
      subtitle:
        'Completa los datos a continuación o contáctanos directamente por WhatsApp o correo. Respondemos con claridad sobre los próximos pasos, plazo estimado y propuesta.',
      whatsappLabel: 'WhatsApp',
      emailLabel: 'Correo profesional',
      instagramLabel: 'Instagram',
      instagramStatus: 'Próximamente',
      locationLabel: 'Base',
      internationalNote: 'Atención online en € y R$ para Brasil y Europa',
      directWhatsAppCta: '¿Prefieres rapidez? Escríbenos por WhatsApp',
      form: {
        nameLabel: 'Nombre',
        namePlaceholder: 'Tu nombre completo',
        nameError: 'Por favor, indica tu nombre completo.',
        companyLabel: 'Empresa',
        companyPlaceholder: 'Nombre de la empresa o marca',
        contactLabel: 'WhatsApp o correo electrónico',
        contactPlaceholder: 'Ej.: +34 612 345 678 o tu@empresa.com',
        contactError: 'Por favor, indica un correo válido o número de teléfono/WhatsApp.',
        countryLabel: 'País',
        countryOptions: [
          'España',
          'Portugal',
          'Brasil',
          'Reino Unido',
          'Alemania',
          'Francia',
          'Italia',
          'Otro país',
        ],
        serviceLabel: 'Servicio deseado',
        currencyLabel: 'Moneda de la propuesta',
        currencyAria: 'Seleccionar moneda del presupuesto',
        budgetLabel: 'Presupuesto estimado',
        budgetOptionsByCurrency: {
          BRL: [
            'Por definir en la propuesta',
            'Hasta R$ 2.500',
            'R$ 2.500 – R$ 5.000',
            'R$ 5.000 – R$ 10.000',
            'Más de R$ 10.000',
          ],
          EUR: [
            'Por definir en la propuesta',
            'Hasta € 450',
            '€ 450 – € 900',
            '€ 900 – € 1.800',
            'Más de € 1.800',
          ],
        },
        messageLabel: 'Descripción del proyecto',
        messagePlaceholder:
          'Describe tu objetivo, necesidades principales y plazo deseado.',
        messageError: 'Describe brevemente el proyecto (mínimo 10 caracteres).',
        submit: 'Solicitar presupuesto',
        successTitle: 'Solicitud lista para enviar',
        successBody:
          'Gracias, {name}. Hemos organizado toda la información de tu solicitud. Elige abajo cómo prefieres enviarla a UB Designer.',
        sendWhatsApp: 'Enviar por WhatsApp',
        sendEmail: 'Enviar por correo',
        reset: 'Completar nuevo presupuesto',
        summaryLabels: {
          greeting: '¡Hola, UB Designer! Mi nombre es {name}.',
          company: 'Empresa',
          country: 'País',
          contact: 'Contacto',
          service: 'Servicio deseado',
          currency: 'Moneda',
          budget: 'Presupuesto estimado',
          message: 'Descripción del proyecto',
          subject: 'Presupuesto',
        },
      },
    },
    footer: {
      description:
        'Agencia de Diseño Digital, Desarrollo Web y Soluciones Creativas para empresas en Brasil y Europa.',
      navTitle: 'Navegación',
      servicesTitle: 'Servicios',
      contactTitle: 'Contacto',
      socialTitle: 'Redes e Idioma',
      instagramText: 'Instagram · Próximamente',
      privacy: 'Política de Privacidad',
      terms: 'Términos de Uso',
      rights: 'Todos los derechos reservados.',
      region: 'Curitiba – Paraná – Brasil',
    },
    floatingWhatsAppAria: 'Habla con UB Designer por WhatsApp',
    floatingWhatsAppLabel: 'WhatsApp',
    legal: {
      privacy: {
        title: 'Política de Privacidad',
        updated: 'Última actualización: 2027',
        sections: [
          {
            heading: '1. Recopilación de información',
            body: 'Este sitio web no almacena datos personales en una base de datos propia. Los datos del formulario se utilizan únicamente para preparar el mensaje que decides enviar voluntariamente por WhatsApp o correo (UBdesigner0@gmail.com).',
          },
          {
            heading: '2. Uso de la información',
            body: 'La información compartida en la atención se emplea exclusivamente para responder consultas, elaborar propuestas y ejecutar los servicios contratados con UB Designer.',
          },
          {
            heading: '3. Preferencia de idioma y analítica opcional',
            body: 'El navegador puede guardar localmente tu preferencia de idioma (portugués, inglés o español). Si se activan herramientas como Google Analytics en el dominio final, solo se registrarán métricas agregadas y anonimizadas respetando la privacidad del navegador.',
          },
          {
            heading: '4. Contacto',
            body: 'Para consultas sobre privacidad o datos enviados, contáctanos en UBdesigner0@gmail.com o WhatsApp +55 (41) 99623-4270.',
          },
        ],
      },
      terms: {
        title: 'Términos de Uso',
        updated: 'Última actualización: 2027',
        sections: [
          {
            heading: '1. Finalidad',
            body: 'Este sitio presenta información institucional, servicios, proceso de trabajo y demostraciones conceptuales de UB Designer para facilitar el contacto y la solicitud de presupuestos.',
          },
          {
            heading: '2. Proyectos reales y conceptos',
            body: 'Las demostraciones visuales y conceptos mostrados en el portafolio están claramente identificados como tales y no representan clientes reales ni garantías de resultados comerciales.',
          },
          {
            heading: '3. Propuestas comerciales',
            body: 'Alcance, plazos, pagos, revisiones, dominio, hosting y soporte se definen en la propuesta formal aprobada por ambas partes.',
          },
          {
            heading: '4. Propiedad intelectual',
            body: 'La marca UB Designer, los textos, el monograma y los diseños originales pertenecen a UB Designer y no pueden reproducirse sin autorización previa.',
          },
        ],
      },
      close: 'Cerrar',
    },
  },
} as const;
