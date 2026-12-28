import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { site } from './src/site.config.ts';

const routes = {
  general: [
    ['/', 'index'],
    ['/menu', 'menu'],
    ['/order', 'order'],
    ['/about', 'about'],
    ['/journal', 'journal/index'],
    ['/journal/[slug]', 'journal/[slug]'],
    ['/visit', 'visit'],
  ],
  dispensary: [
    ['/', 'index'],
    ['/shop', 'shop'],
    ['/deals', 'deals'],
    ['/locations', 'locations'],
    ['/learn', 'learn/index'],
    ['/learn/[slug]', 'learn/[slug]'],
    ['/about', 'about'],
  ],
};

const variantRoutes = {
  name: 'corner-store-variant',
  hooks: {
    'astro:config:setup': ({ injectRoute }) => {
      for (const [pattern, file] of routes[site.variant]) {
        injectRoute({ pattern, entrypoint: `./src/routes/${site.variant}/${file}.astro` });
      }
    },
  },
};

export default defineConfig({
  site: site.url,
  base: process.env.BASE_PATH || '/',
  trailingSlash: 'always',
  build: { format: 'directory', inlineStylesheets: 'always' },
  compressHTML: true,
  devToolbar: { enabled: false },
  integrations: [variantRoutes, sitemap({ filter: (page) => !page.includes('/404') })],
});
