// @ts-check
import { defineConfig, fontProviders } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

import icon from 'astro-icon';

import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  // TODO: the real domain once it's known. `.example` is reserved, so this can never be a live
  // address. The sitemap, canonical URLs and the address in the business details all come from it.
  site: 'https://kalimcatering.example',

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
