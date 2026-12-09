// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// English lives at the root, Portuguese under /pt/ and Spanish under /es/.
export default defineConfig({
  site: 'https://blog.perfectname.net',
  trailingSlash: 'always',
  build: { format: 'directory' },
  integrations: [
    sitemap({
      i18n: { defaultLocale: 'en', locales: { en: 'en', pt: 'pt-BR', es: 'es' } },
    }),
  ],
});
