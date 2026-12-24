import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { PAGE_SEO, seoForPath } from './src/config/pageSeo';
import { SITE_CONFIG } from './src/config/siteFlags';

const escapeHtml = (text: string) =>
  text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function withSeo(html: string, pathname: string) {
  const seo = seoForPath(pathname);
  const url = SITE_CONFIG.siteUrl + seo.path;
  const rest = seo.path.slice(3);
  const title = escapeHtml(seo.title);
  const description = escapeHtml(seo.description);
  const tags = [
    `<title>${title}</title>`,
    `<meta name="description" content="${description}" />`,
    `<meta name="robots" content="${seo.noindex ? 'noindex, follow' : 'index, follow'}" />`,
    `<link rel="canonical" href="${url}" />`,
    `<link rel="alternate" hreflang="en" href="${SITE_CONFIG.siteUrl}/en${rest}" />`,
    `<link rel="alternate" hreflang="te" href="${SITE_CONFIG.siteUrl}/te${rest}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:title" content="${title}" />`,
    `<meta property="og:description" content="${description}" />`,
    `<meta name="twitter:title" content="${title}" />`,
    `<meta name="twitter:description" content="${description}" />`,
  ].join('\n    ');
  return html.replace(/<!-- page-seo:.*?-->/, () => tags).replace('<html lang="en">', `<html lang="${seo.lang}">`);
}

/** Gives every page its own HTML file, so Google and WhatsApp see the right title without running the site. */
function pageSeoFiles(): Plugin {
  let outDir = 'dist';
  return {
    name: 'page-seo-files',
    configResolved(config) {
      outDir = resolve(config.root, config.build.outDir);
    },
    transformIndexHtml: {
      order: 'post',
      handler: (html, ctx) => (ctx.server ? withSeo(html, ctx.originalUrl ?? '/en') : html),
    },
    closeBundle() {
      const template = readFileSync(resolve(outDir, 'index.html'), 'utf8');
      for (const lang of ['en', 'te']) {
        for (const slug of Object.keys(PAGE_SEO)) {
          const dir = resolve(outDir, lang, slug);
          mkdirSync(dir, { recursive: true });
          writeFileSync(resolve(dir, 'index.html'), withSeo(template, `/${lang}/${slug}`));
        }
      }
      writeFileSync(resolve(outDir, 'index.html'), withSeo(template, '/en'));
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), pageSeoFiles()],
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          'vendor-react': ['react', 'react-dom', 'react-router-dom'],
          'vendor-motion': ['framer-motion', 'lenis'],
          'vendor-icons': ['lucide-react'],
        },
      },
    },
  },
});
