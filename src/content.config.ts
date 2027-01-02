import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const products = defineCollection({
  loader: glob({ pattern: "**/*.json", base: "./src/content/products" }),
  schema: z.object({
    id: z.string(),
    name: z.string(),
    price: z.number(),
    displayOrder: z.number().int(),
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
    // Keystatic omits blank text fields when saving, so older saves may lack these.
    upcomingLabel: z.string().optional(),
    upcomingTitle: z.string().optional(),
    upcomingDescription: z.string().optional(),
    upcomingHighlights: z.array(z.string()).optional(),
    upcomingLinkLabel: z.string().optional(),
    upcomingLinkUrl: z.string().optional(),
    baseLabel: z.string().optional(),
    baseTitle: z.string().optional(),
    baseDescription: z.string().optional(),
    headquartersTitle: z.string().optional(),
    headquartersDescription: z.string().optional(),
    reachTitle: z.string().optional(),
    reachDescription: z.string().optional(),
    sponsorsTitle: z.string().optional(),
    sponsorsDescription: z.string().optional(),
  }),
});

const site = defineCollection({
  loader: glob({ pattern: "site.json", base: "./src/content/pages" }),
  schema: z.object({
    navigation: z.object({
      programmes: z.string(),
      events: z.string(),
      media: z.string(),
      shop: z.string(),
      about: z.string(),
      signUp: z.string(),
    }),
    footer: z.object({
      description: z.string(),
      programmesHeading: z.string(),
      organizationHeading: z.string(),
      newsletterHeading: z.string(),
      newsletterDescription: z.string(),
      newsletterButton: z.string(),
      copyright: z.string(),
      organizationLinks: z.array(z.object({ label: z.string(), url: z.string() })),
      programmeLinks: z.array(z.object({ label: z.string(), url: z.string() })),
      socialLinks: z.array(z.object({ label: z.string(), url: z.string() })),
    }),
    contact: z.object({
      eyebrow: z.string(),
      title: z.string(),
      description: z.string(),
      headquartersTitle: z.string(),
      headquarters: z.string(),
      emailTitle: z.string(),
      socialTitle: z.string(),
      emailCtaTitle: z.string(),
      emailCtaDescription: z.string(),
      emailButton: z.string(),
      email: z.string(),
      socials: z.array(z.object({ label: z.string(), url: z.string() })),
    }),
    sponsors: z.object({
      eyebrow: z.string(),
      title: z.string(),
      description: z.string(),
      missionTitle: z.string(),
      missionParagraphs: z.array(z.string()),
      sponsorsTitle: z.string(),
      ctaTitle: z.string(),
      ctaDescription: z.string(),
      ctaButton: z.string(),
      logos: z.array(z.object({
        name: z.string(),
        image: z.string(),
        widthMode: z.enum(['auto', 'custom']).optional(),
        width: z.number().optional(),
      })),
    }),
    signup: z.object({
      eyebrow: z.string(),
      title: z.string(),
      description: z.string(),
      nameLabel: z.string(),
      namePlaceholder: z.string(),
      emailLabel: z.string(),
      emailPlaceholder: z.string(),
      newsletterLabel: z.string(),
      eventsLabel: z.string(),
      submitLabel: z.string(),
      privacyNote: z.string(),
    }),
    shop: z.object({
      eyebrow: z.string(),
      title: z.string(),
      description: z.string(),
      educationalDiscountsTitle: z.string(),
      educationalDiscountsText: z.string(),
      shippingTitle: z.string(),
      shippingText: z.string(),
      missionTitle: z.string(),
      missionText: z.string(),
      cartTitle: z.string(),
      emptyCart: z.string(),
      totalLabel: z.string(),
      checkoutLabel: z.string(),
    }),
    listings: z.object({
      programmesEyebrow: z.string(),
      programmesTitle: z.string(),
      programmesFilterLabel: z.string(),
      eventsEyebrow: z.string(),
      eventsTitle: z.string(),
      eventsDescription: z.string(),
      mediaEyebrow: z.string(),
      mediaTitle: z.string(),
      mediaDescription: z.string(),
      learnMoreLabel: z.string(),
      readMoreLabel: z.string(),
    }),
  }),
});

const aquabotsResources = defineCollection({
  loader: glob({ pattern: "aquabots-resources.json", base: "./src/content/pages" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    programmeLinkLabel: z.string(),
    indexTitle: z.string(),
    eventSection: z.object({
      title: z.string(),
      description: z.string(),
      eventLabel: z.string(),
      dateLabel: z.string(),
      locationLabel: z.string(),
      linkLabel: z.string(),
      events: z.array(z.object({
        title: z.string(),
        date: z.string(),
        location: z.string(),
        linkLabel: z.string().optional(),
        url: z.string().optional(),
      })),
    }),
    groups: z.array(z.object({
      title: z.string(),
      description: z.string(),
      resources: z.array(z.object({
        title: z.string(),
        description: z.string(),
        linkLabel: z.string().optional(),
        file: z.string().nullable().optional(),
        url: z.string().optional(),
      })),
    })),
    masterclasses: z.object({
      title: z.string(),
      description: z.string(),
      schedule: z.string(),
      topics: z.array(z.object({
        title: z.string(),
        description: z.string(),
      })),
    }),
    contact: z.object({
      title: z.string(),
      description: z.string(),
      name: z.string(),
      email: z.string(),
      linkLabel: z.string(),
      buildDay: z.object({
        title: z.string(),
        name: z.string(),
        email: z.string(),
        linkLabel: z.string(),
      }).optional(),
    }),
  }),
});

const robocupCompetitions = defineCollection({
  loader: glob({ pattern: "robocup-competitions.json", base: "./src/content/pages" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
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
    teamTitle: z.string().optional(),
    teamDescription: z.string().optional(),
    teamMembers: z.array(z.object({
      image: z.string().optional(),
      name: z.string(),
      title: z.string(),
    })).optional(),
    visualKicker: z.string().optional(),
    visualWord: z.string().optional(),
    visualFooter: z.string().optional(),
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
    linkLabel: z.string().optional(),
    image: z.string().optional(),
    images: z.array(z.string()).optional(),
    heroTitle: z.string().optional(),
    heroSubtitle: z.string().optional(),
    // Keystatic saves this object for every programme, even where it is unused.
    pageContent: z.object({
      overview: z.object({
        title: z.string().optional(),
        paragraphs: z.array(z.string()),
        facts: z.array(z.object({
          label: z.string(),
          value: z.string(),
        })),
      }),
      registrationCard: z.object({
        title: z.string().optional(),
        description: z.string().optional(),
        imageAlt: z.string().optional(),
        links: z.array(z.object({
          label: z.string(),
          url: z.string(),
        })),
      }),
      competitionCategories: z.object({
        title: z.string().optional(),
        items: z.array(z.object({
          title: z.string(),
          description: z.string(),
        })),
      }),
    }).optional(),
    philosophy: z.object({
      title: z.string().optional(),
      text: z.string().optional(),
    }).optional(),
    meta: z.object({
      philosophy: z.string().optional(),
      goal: z.string().optional(),
      impact: z.string().optional(),
    }).optional(),
    sessions: z.array(z.object({
      title: z.string(),
      subtitle: z.string(),
      content: z.string(),
      exampleTitle: z.string(),
      exampleContent: z.string(),
    })).optional(),
    threadLearning: z.object({
      title: z.string().optional(),
      content: z.string().optional(),
      items: z.array(z.string()).optional(),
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
      content: z.string().optional(),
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
      volunteerLabel: z.string().optional(),
      volunteerUrl: z.string().optional(),
      volunteerDescription: z.string().optional(),
    }).optional(),
    pastEvent: z.object({
      endedTitle: z.string().optional(),
      endedMessage: z.string().optional(),
      photosTitle: z.string().optional(),
      photos: z.array(z.object({
        image: z.string().nullish(),
        alt: z.string().optional(),
      })).optional(),
    }).optional(),
    sections: z.array(z.object({
      title: z.string(),
      content: z.string().optional(),
      image: z.string().optional(),
      items: z.array(z.string()).optional(),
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
  'site': site,
  'aquabotsResources': aquabotsResources,
  'robocupCompetitions': robocupCompetitions,
  'about': about,
  'policies': policies,
  'programmes': programmes,
  'events': events,
};
