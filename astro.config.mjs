import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import pagefind from 'astro-pagefind';

const site = 'https://your-domain.com';

export default defineConfig({
  site,
  integrations: [
    tailwind(),
    mdx(),
    sitemap(),
    pagefind(),
  ],
  markdown: {
    shikiConfig: {
      themes: {
        light: 'github-light',
        dark: 'one-dark-pro',
      },
      wrap: true,
    },
  },
  compressHTML: true,
  prefetch: true,
});