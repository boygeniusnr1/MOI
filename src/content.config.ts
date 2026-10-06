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
    images: z.array(z.string()).optional(),
    shippingExempt: z.boolean().default(false),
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

const policies = defineCollection({
  loader: glob({ pattern: "policies.mdoc", base: "./src/content/pages" }),
  schema: z.object({
    title: z.string(),
    subtitle: z.string().optional(),
  }),
});

const programmes = defineCollection({
  loader: glob({ pattern: "**/*.json", base: "./src/content/programmes" }),
  schema: z.object({
    title: z.string().optional(),
    description: z.string(),
    category: z.enum(['Robotics', 'Education', 'Workshop']),
    link: z.string(),
    image: z.string().optional(),
    images: z.array(z.string()).optional(),
    heroTitle: z.string().optional(),
    heroSubtitle: z.string().optional(),
    philosophy: z.object({
      title: z.string(),
      text: z.string(),
    }).optional(),
    meta: z.object({
      philosophy: z.string(),
      goal: z.string(),
      impact: z.string(),
    }).optional(),
    sessions: z.array(z.object({
      title: z.string(),
      subtitle: z.string(),
      content: z.string(),
      exampleTitle: z.string(),
      exampleContent: z.string(),
    })).optional(),
    threadLearning: z.object({
      title: z.string(),
      content: z.string(),
      items: z.array(z.string()),
    }).optional(),
    recommendedFor: z.array(z.object({
      title: z.string(),
      description: z.string(),
    })).optional(),
    locations: z.array(z.object({
      name: z.string(),
      address: z.string(),
    })).optional(),
    schedule: z.string().optional(),
    registrationLinks: z.array(z.object({
      label: z.string(),
      url: z.string(),
    })).optional(),
    cost: z.string().optional(),
    faqs: z.array(z.object({
      question: z.string(),
      answer: z.string(),
    })).optional(),
    sections: z.array(z.object({
      title: z.string(),
      content: z.string(),
      image: z.string().optional(),
      items: z.array(z.string()).optional(),
      linkText: z.string().optional(),
      linkUrl: z.string().optional(),
    })).optional(),
    highlights: z.array(z.object({
      title: z.string(),
      content: z.string(),
    })).optional(),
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
    image: z.string().optional(),
    images: z.array(z.string()).optional(),
    heroSubtitle: z.string().optional(),
    keyInfo: z.object({
      where: z.string().optional(),
      when: z.string().optional(),
      cost: z.string().optional(),
      bookingsLabel: z.string().optional(),
      bookingsUrl: z.string().optional(),
      scheduleLabel: z.string().optional(),
      scheduleUrl: z.string().optional(),
      contactLabel: z.string().optional(),
      contactEmail: z.string().optional(),
    }).optional(),
    sections: z.array(z.object({
      title: z.string(),
      content: z.string(),
      image: z.string().optional(),
    })).optional(),
    highlights: z.array(z.object({
      title: z.string(),
      content: z.string(),
    })).optional(),
    noteTitle: z.string().optional(),
    note: z.string().optional(),
  }),
});

export const collections = {
  'products': products,
  'media': media,
  'home': home,
  'about': about,
  'policies': policies,
  'programmes': programmes,
  'events': events,
};
