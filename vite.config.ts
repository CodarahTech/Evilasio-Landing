import react from '@vitejs/plugin-react';
import { defineConfig, loadEnv } from 'vite';
import { resolveSiteConfig, SITE_DESCRIPTION, SITE_TITLE } from './src/config/site';

function buildSeoHead(siteUrl: string, indexar: boolean): string {
  const ogImage = `${siteUrl}/img/foto-escritorio.webp`;
  const canonicalUrl = `${siteUrl}/`;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'LegalService',
        '@id': `${siteUrl}/#attorney`,
        name: 'Raimundo Evilásio Lima dos Santos',
        description: SITE_DESCRIPTION,
        identifier: 'OAB/AC 7374',
        url: canonicalUrl,
        image: ogImage,
        telephone: '(68) 99958-7701',
        email: 'evilasiosantos.adv@gmail.com',
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Cruzeiro do Sul',
          addressRegion: 'AC',
          addressCountry: 'BR',
        },
        areaServed: 'BR',
        knowsAbout: [
          'Direito de Família e Sucessões',
          'Direito Previdenciário',
          'Direito do Consumidor',
        ],
      },
      {
        '@type': 'WebSite',
        '@id': `${siteUrl}/#website`,
        url: canonicalUrl,
        name: SITE_TITLE,
        inLanguage: 'pt-BR',
        publisher: {
          '@id': `${siteUrl}/#attorney`,
        },
      },
    ],
  };

  const lines = [
    ...(indexar ? [] : ['  <meta name="robots" content="noindex, nofollow">']),
    `  <link rel="canonical" href="${canonicalUrl}">`,
    '  <meta property="og:type" content="website">',
    '  <meta property="og:locale" content="pt_BR">',
    `  <meta property="og:title" content="${SITE_TITLE}">`,
    `  <meta property="og:description" content="${SITE_DESCRIPTION}">`,
    `  <meta property="og:url" content="${canonicalUrl}">`,
    `  <meta property="og:image" content="${ogImage}">`,
    '  <meta name="twitter:card" content="summary_large_image">',
    `  <meta name="twitter:title" content="${SITE_TITLE}">`,
    `  <meta name="twitter:description" content="${SITE_DESCRIPTION}">`,
    `  <meta name="twitter:image" content="${ogImage}">`,
    `  <script type="application/ld+json">${JSON.stringify(jsonLd)}</script>`,
  ];

  return lines.join('\n');
}

export default defineConfig(({ mode }) => {
  const fileEnv = loadEnv(mode, process.cwd(), 'VITE_');
  const { siteUrl, indexar } = resolveSiteConfig({
    VITE_SITE_URL: process.env.VITE_SITE_URL ?? fileEnv.VITE_SITE_URL,
    VITE_INDEXAR: process.env.VITE_INDEXAR ?? fileEnv.VITE_INDEXAR,
  });

  return {
    plugins: [
      react(),
      {
        name: 'evilasio-seo',
        transformIndexHtml(html) {
          return html.replace('  <!--seo-head-->', () => buildSeoHead(siteUrl, indexar));
        },
        generateBundle() {
          if (this.environment?.name === 'ssr') return;
          const robots = indexar
            ? `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`
            : 'User-agent: *\nDisallow: /\n';
          const sitemap = [
            '<?xml version="1.0" encoding="UTF-8"?>',
            '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
            '  <url>',
            `    <loc>${siteUrl}/</loc>`,
            '  </url>',
            '</urlset>',
            '',
          ].join('\n');

          this.emitFile({ type: 'asset', fileName: 'robots.txt', source: robots });
          this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: sitemap });
        },
      },
      {
        name: 'evilasio-dev-render',
        apply: 'serve',
        transformIndexHtml: {
          order: 'post',
          async handler(html, { server }) {
            const { render } = await server.ssrLoadModule('/src/app/entry-server.tsx');
            return html.replace('<!--app-html-->', () => render());
          },
        },
      },
    ],
    build: {
      manifest: true,
    },
  };
});
