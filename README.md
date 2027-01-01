# UB Designer — Site Institucional e Portfólio

Projeto completo em **React + TypeScript + Vite + Tailwind CSS**, bilíngue (**PT/EN**), responsivo e otimizado para SEO.

## Estrutura de pastas

```text
ub-designer-site/
├── index.html                  # Entrada HTML, meta tags SEO, hreflang, Schema.org e favicons
├── package.json                # Dependências e scripts (dev, build, preview, lint)
├── tsconfig.json               # Configuração do TypeScript
├── vite.config.ts              # Configuração do Vite (inclui cópia automática de src/assets no build)
├── vercel.json                 # Redirecionamento SPA para rotas amigáveis PT/EN na Vercel
├── .env.example                # Variáveis opcionais (domínio próprio, Search Console e GA4)
├── .gitignore                  # Arquivos ignorados no Git/GitHub
├── public/
│   ├── _redirects              # Redirecionamento SPA para Netlify / Cloudflare Pages
│   ├── robots.txt              # Instruções para mecanismos de busca
│   ├── sitemap.xml             # Mapa do site bilíngue
│   └── assets/
│       ├── ub-designer-purple-transparent.png  # Logotipo oficial UB Designer (PNG transparente)
│       ├── ub-purple-symbol.png                # Símbolo UB em alta resolução
│       ├── ub-favicon.png                      # Favicon 64×64
│       ├── ub-favicon-32.png                   # Favicon 32×32
│       ├── ub-apple-touch-icon.png             # Ícone Apple Touch 180×180
│       └── og-ub-designer.jpg                  # Imagem de compartilhamento (OpenGraph 1200×630)
└── src/
    ├── App.tsx                 # Orquestração principal e rotas amigáveis PT/EN
    ├── main.tsx                # Bootstrap do React
    ├── index.css               # Tailwind CSS e tokens da paleta de cores
    ├── assets/images/          # Imagens do hero e portfólio (WebP + JPG fallback)
    ├── components/             # Seções e componentes (Header, Hero, About, Services, Portfolio, ProcessSection, Testimonials, FaqSection, Contact, Footer, UbLogo, MediaFrame, LegalModal, WhatsAppFloat)
    ├── data/translations.ts    # Textos, projetos, serviços e traduções PT/EN
    └── lib/
        ├── seo.ts              # SEO dinâmico, canonical, hreflang e dados estruturados
        └── analytics.ts        # Integração opcional com Google Analytics 4
```

## Como rodar localmente

1. Extraia a pasta ZIP em seu computador.
2. Abra o terminal dentro da pasta `ub-designer-site/`.
3. Instale as dependências:
   ```bash
   npm install
   ```
4. Inicie o servidor de desenvolvimento:
   ```bash
   npm run dev
   ```
5. Acesse `http://localhost:3000` no navegador.

## Publicação no GitHub

```bash
git init
git add .
git commit -m "Versão inicial UB Designer"
git branch -M main
git remote add origin https://github.com/SEU_USUARIO/SEU_REPOSITORIO.git
git push -u origin main
```

Depois, você pode importar o repositório diretamente na **Vercel**, **Netlify** ou **Cloudflare Pages**:
- **Build command:** `npm run build`
- **Output directory:** `dist`
- As rotas amigáveis PT/EN já estão configuradas (`vercel.json` e `public/_redirects`).

## Como gerar a versão final para publicação (build)

```bash
npm run build
```

Os arquivos prontos para hospedagem serão gerados na pasta `dist/`. O plugin configurado em `vite.config.ts` copia automaticamente `src/assets/` para `dist/src/assets/`, garantindo que todas as imagens carreguem corretamente em produção.

## Variáveis opcionais de SEO (`.env`)

Renomeie `.env.example` para `.env` se desejar configurar seu domínio próprio:

- `VITE_SITE_URL` — Ex.: `https://seudominio.com.br`
- `VITE_GSC_VERIFICATION` — Código de verificação do Google Search Console
- `VITE_GA_MEASUREMENT_ID` — ID do Google Analytics 4 (ex.: `G-XXXXXXXXXX`)
