// @ts-check
import { defineConfig } from 'astro/config';
import vercel from "@astrojs/vercel";
import keystatic from '@keystatic/astro';
import react from '@astrojs/react';
import markdoc from '@astrojs/markdoc';

// https://astro.build/config
export default defineConfig({
  output: 'server',
  adapter: vercel(),
  integrations: [keystatic(), react(), markdoc()],
});
