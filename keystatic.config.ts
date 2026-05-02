import { config, fields, collection, singleton } from '@keystatic/core';

const isProd = import.meta.env.PROD || !!import.meta.env.VERCEL;

export default config({
  storage: isProd
    ? {
        kind: 'github',
        repo: {
          owner: 'boygeniusnr1',
          name: 'MOI'
        },
        clientId: 'Iv23li8fsd89NkNJKBHM',
        adminOrigin: 'https://moi-nine-psi.vercel.app',
      }
    : {
        kind: 'local',
      },
  collections: {
    media: collection({
      label: 'Media (News & Articles)',
      slugField: 'title',
      path: 'src/content/media/*',
      format: { contentField: 'content' },
      schema: {
        title: fields.slug({ name: { label: 'Title' } }),
        date: fields.date({ label: 'Published Date' }),
        description: fields.text({ label: 'Summary', multiline: true }),
        content: fields.markdoc({ label: 'Content' }),
        author: fields.text({ label: 'Author' }),
        tags: fields.array(fields.text({ label: 'Tag' }), {
          label: 'Tags',
          itemLabel: props => props.value,
        }),
      },
    }),
    products: collection({
      label: 'Shop Products',
      slugField: 'id',
      path: 'src/content/products/*',
      format: { data: 'json' },
      schema: {
        id: fields.text({ label: 'Product ID (must match Stripe)' }),
        name: fields.text({ label: 'Display Name' }),
        price: fields.number({ label: 'Price (NZD)' }),
        description: fields.text({ label: 'Description', multiline: true }),
      },
    }),
    programmes: collection({
      label: 'Programmes',
      slugField: 'title',
      path: 'src/content/programmes/*',
      format: { data: 'json' },
      schema: {
        title: fields.slug({ name: { label: 'Title' } }),
        description: fields.text({ label: 'Description', multiline: true }),
        category: fields.select({
          label: 'Category',
          options: [
            { label: 'Robotics', value: 'Robotics' },
            { label: 'Education', value: 'Education' },
            { label: 'Workshop', value: 'Workshop' },
          ],
          defaultValue: 'Education',
        }),
        link: fields.text({ label: 'Link (e.g. /programmes/aquabots)' }),
      },
    }),
    events: collection({
      label: 'Events',
      slugField: 'title',
      path: 'src/content/events/*',
      format: { data: 'json' },
      schema: {
        title: fields.slug({ name: { label: 'Title' } }),
        date: fields.text({ label: 'Date (e.g. April 14-16, 2026)' }),
        description: fields.text({ label: 'Description', multiline: true }),
        location: fields.text({ label: 'Location' }),
        link: fields.text({ label: 'Link' }),
      },
    }),
  },
  singletons: {
    home: singleton({
      label: 'Home Page',
      path: 'src/content/pages/home',
      format: { data: 'json' },
      schema: {
        heroTitle: fields.text({ label: 'Hero Title' }),
        heroSubtitle: fields.text({ label: 'Hero Subtitle', multiline: true }),
        metrics: fields.array(
          fields.object({
            value: fields.text({ label: 'Value (e.g. 5000+)' }),
            label: fields.text({ label: 'Label' }),
          }),
          { label: 'Metrics', itemLabel: props => props.fields.label.value }
        ),
        pillars: fields.array(
          fields.object({
            number: fields.text({ label: 'Number (e.g. 01)' }),
            title: fields.text({ label: 'Title' }),
            description: fields.text({ label: 'Description', multiline: true }),
            link: fields.text({ label: 'Link' }),
          }),
          { label: 'Pillars', itemLabel: props => props.fields.title.value }
        ),
      },
    }),
    about: singleton({
      label: 'About Page',
      path: 'src/content/pages/about',
      format: { contentField: 'content' },
      schema: {
        title: fields.text({ label: 'Title' }),
        subtitle: fields.text({ label: 'Subtitle', multiline: true }),
        content: fields.markdoc({ label: 'Main Story Content' }),
        mission: fields.object({
          title: fields.text({ label: 'Mission Title' }),
          text: fields.text({ label: 'Mission Text', multiline: true }),
        }),
      },
    }),
  }
});

      label: 'Media (News & Articles)',
      slugField: 'title',
      path: 'src/content/media/*',
      format: { contentField: 'content' },
      schema: {
        title: fields.slug({ name: { label: 'Title' } }),
        date: fields.date({ label: 'Published Date' }),
        description: fields.text({ label: 'Summary', multiline: true }),
        content: fields.markdoc({ label: 'Content' }),
        author: fields.text({ label: 'Author' }),
        tags: fields.array(fields.text({ label: 'Tag' }), {
          label: 'Tags',
          itemLabel: props => props.value,
        }),
      },
    }),
    products: collection({
      label: 'Shop Products',
      slugField: 'id',
      path: 'src/content/products/*',
      format: { data: 'json' },
      schema: {
        id: fields.text({ label: 'Product ID (must match Stripe)' }),
        name: fields.text({ label: 'Display Name' }),
        price: fields.number({ label: 'Price (NZD)' }),
        description: fields.text({ label: 'Description', multiline: true }),
      },
    }),
    programmes: collection({
      label: 'Programmes',
      slugField: 'title',
      path: 'src/content/programmes/*',
      format: { data: 'json' },
      schema: {
        title: fields.slug({ name: { label: 'Title' } }),
        description: fields.text({ label: 'Description', multiline: true }),
        category: fields.select({
          label: 'Category',
          options: [
            { label: 'Robotics', value: 'Robotics' },
            { label: 'Education', value: 'Education' },
            { label: 'Workshop', value: 'Workshop' },
          ],
          defaultValue: 'Education',
        }),
        link: fields.text({ label: 'Link (e.g. /programmes/aquabots)' }),
      },
    }),
    events: collection({
      label: 'Events',
      slugField: 'title',
      path: 'src/content/events/*',
      format: { data: 'json' },
      schema: {
        title: fields.slug({ name: { label: 'Title' } }),
        date: fields.text({ label: 'Date (e.g. April 14-16, 2026)' }),
        description: fields.text({ label: 'Description', multiline: true }),
        location: fields.text({ label: 'Location' }),
        link: fields.text({ label: 'Link' }),
      },
    }),
  },
  singletons: {
    home: singleton({
      label: 'Home Page',
      path: 'src/content/pages/home',
      format: { data: 'json' },
      schema: {
        heroTitle: fields.text({ label: 'Hero Title' }),
        heroSubtitle: fields.text({ label: 'Hero Subtitle', multiline: true }),
        metrics: fields.array(
          fields.object({
            value: fields.text({ label: 'Value (e.g. 5000+)' }),
            label: fields.text({ label: 'Label' }),
          }),
          { label: 'Metrics', itemLabel: props => props.fields.label.value }
        ),
        pillars: fields.array(
          fields.object({
            number: fields.text({ label: 'Number (e.g. 01)' }),
            title: fields.text({ label: 'Title' }),
            description: fields.text({ label: 'Description', multiline: true }),
            link: fields.text({ label: 'Link' }),
          }),
          { label: 'Pillars', itemLabel: props => props.fields.title.value }
        ),
      },
    }),
    about: singleton({
      label: 'About Page',
      path: 'src/content/pages/about',
      format: { contentField: 'content' },
      schema: {
        title: fields.text({ label: 'Title' }),
        subtitle: fields.text({ label: 'Subtitle', multiline: true }),
        content: fields.markdoc({ label: 'Main Story Content' }),
        mission: fields.object({
          title: fields.text({ label: 'Mission Title' }),
          text: fields.text({ label: 'Mission Text', multiline: true }),
        }),
      },
    }),
  }
});
