// @ts-check
import { defineConfig } from 'astro/config';
import vercel from "@astrojs/vercel";
import keystatic from '@keystatic/astro';
import react from '@astrojs/react';
import markdoc from '@astrojs/markdoc';

// https://astro.build/config
export default defineConfig({
  site: 'https://moi-nine-psi.vercel.app',
  output: 'server',
  adapter: vercel({
    webAnalytics: { enabled: true },
    imageService: true,
    imagesConfig: { sizes: [320, 640, 1280] },
  }),
  integrations: [keystatic(), react(), markdoc()],
  vite: {
    define: {
      'process.env.SITE': JSON.stringify('https://moi-nine-psi.vercel.app'),
    },
  },
});
