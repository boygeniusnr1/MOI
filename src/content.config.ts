import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const products = defineCollection({
  loader: glob({ pattern: "**/*.json", base: "./src/content/products" }),
  schema: z.object({
    id: z.string(),
    name: z.string(),
    price: z.number(),
    description: z.string(),
    image: z.string().optional(),
  }),
});

const media = defineCollection({
  // Loader for Markdown files in the media folder
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/media" }),
  schema: z.object({
    title: z.string(),
    date: z.date(),
    description: z.string(),
    image: z.string().optional(),
    author: z.string().optional(),
    tags: z.array(z.string()).optional(),
  }),
});

const home = defineCollection({
  loader: glob({ pattern: "home.json", base: "./src/content/pages" }),
  schema: z.object({
    heroTitle: z.string(),
    heroSubtitle: z.string(),
    metrics: z.array(z.object({
      value: z.string(),
      label: z.string(),
    })).optional(),
    pillars: z.array(z.object({
      number: z.string(),
      title: z.string(),
      description: z.string(),
      link: z.string(),
    })).optional(),
  }),
});

const about = defineCollection({
  loader: glob({ pattern: "about.mdoc", base: "./src/content/pages" }),
  schema: z.object({
    title: z.string(),
    subtitle: z.string().optional(),
    mission: z.object({
      title: z.string(),
      text: z.string(),
    }).optional(),
  }),
});

const programmes = defineCollection({
  loader: glob({ pattern: "**/*.json", base: "./src/content/programmes" }),
  schema: z.object({
    title: z.string().optional(),
    description: z.string(),
    category: z.enum(['Robotics', 'Education', 'Workshop']),
    link: z.string(),
  }),
});

const events = defineCollection({
  loader: glob({ pattern: "**/*.json", base: "./src/content/events" }),
  schema: z.object({
    title: z.string().optional(),
    date: z.string(),
    description: z.string(),
    location: z.string(),
    link: z.string(),
  }),
});

export const collections = {
  'products': products,
  'media': media,
  'home': home,
  'about': about,
  'programmes': programmes,
  'events': events,
};
