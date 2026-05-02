// @ts-check
import { defineConfig } from 'astro/config';
import vercel from "@astrojs/vercel";
import keystatic from '@keystatic/astro';
import react from '@astrojs/react';
import markdoc from '@astrojs/markdoc';

// https://astro.build/config
export default defineConfig({
  site: process.env.SITE || (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : 'https://moi-nine-psi.vercel.app/'),
  output: 'server',
  adapter: vercel({
    webAnalytics: { enabled: true },
    imagesConfig: { sizes: [320, 640, 1280] },
  }),
  integrations: [keystatic(), react(), markdoc()],
});
