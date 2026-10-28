// @ts-check
import { defineConfig, fontProviders } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

import icon from 'astro-icon';

import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  // The live domain. The sitemap, robots.txt, canonical URLs and the business details all use it.
  site: 'https://kalimcatering.uk',

  // Pages build as menu.html (not menu/index.html) so /menu is served directly on Cloudflare,
  // matching the site's links, the sitemap and the canonical URLs, with no redirect.
  build: { format: 'file' },
  trailingSlash: 'never',

  vite: {
    plugins: [tailwindcss()],
  },

  integrations: [icon(), sitemap()],

  // Self-hosted at build time by Astro, no runtime requests to Google.
  fonts: [
    {
      provider: fontProviders.google(),
      name: 'Raleway',
      cssVariable: '--font-raleway',
      weights: ['400 700'], // variable font: one file covers the whole range
    },
    {
      provider: fontProviders.google(),
      name: 'Montserrat',
      cssVariable: '--font-montserrat',
      weights: ['400 600'], // variable font, so in-between weights like 450 work
    },
  ],
});
