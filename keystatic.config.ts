import { config, fields, collection, singleton } from '@keystatic/core';

export default config({
  storage: import.meta.env.PROD || import.meta.env.VERCEL
    ? {
        kind: 'github',
        repo: {
          owner: 'boygeniusnr1',
          name: 'MOI'
        },
        clientId: import.meta.env.KEYSTATIC_GITHUB_CLIENT_ID,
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
        shippingExempt: fields.checkbox({
          label: 'Shipping exempt',
          description: 'Enable for event registrations and other digital products that do not require shipping.',
          defaultValue: false,
        }),
        image: fields.text({ label: 'Image (relative path or URL)', description: 'Path to uploaded image (e.g. /src/content/media/image.jpg)' }),
        images: fields.array(
          fields.image({
            label: 'Product Image',
            directory: 'public/product-images',
            publicPath: '/product-images/',
          }),
          {
            label: 'Product Images',
            itemLabel: props => (typeof props.value === 'string' ? props.value : props.value?.filename) || 'Product Image',
          }
        ),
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
        image: fields.image({
          label: 'Feature Image',
          directory: 'public/programme-images',
          publicPath: '/programme-images/',
        }),
        images: fields.array(
          fields.image({
            label: 'Programme Photo',
            directory: 'public/programme-images',
            publicPath: '/programme-images/',
          }),
          { label: 'Programme Photos', itemLabel: props => props.value?.filename || 'Programme Photo' }
        ),
        heroTitle: fields.text({ label: 'Hero Title (optional)' }),
        heroSubtitle: fields.text({ label: 'Hero Subtitle (optional)', multiline: true }),
        philosophy: fields.object({
          title: fields.text({ label: 'Title' }),
          text: fields.text({ label: 'Text', multiline: true }),
        }),
        meta: fields.object({
          philosophy: fields.text({ label: 'Philosophy Label' }),
          goal: fields.text({ label: 'Goal Label' }),
          impact: fields.text({ label: 'Impact Label' }),
        }),
        sessions: fields.array(
          fields.object({
            title: fields.text({ label: 'Session Title' }),
            subtitle: fields.text({ label: 'Subtitle' }),
            content: fields.text({ label: 'Content', multiline: true }),
            exampleTitle: fields.text({ label: 'Example Title' }),
            exampleContent: fields.text({ label: 'Example Content', multiline: true }),
          }),
          { label: 'Sessions (e.g. Ignite, Explore, Create)', itemLabel: props => props.fields.title.value }
        ),
        threadLearning: fields.object({
          title: fields.text({ label: 'Title' }),
          content: fields.text({ label: 'Content', multiline: true }),
          items: fields.array(fields.text({ label: 'Item' }), { label: 'Learning Items' }),
        }),
        recommendedFor: fields.array(
          fields.object({
            title: fields.text({ label: 'Title' }),
            description: fields.text({ label: 'Description' }),
          }),
          { label: 'Recommended For', itemLabel: props => props.fields.title.value }
        ),
        locations: fields.array(
          fields.object({
            name: fields.text({ label: 'Location Name' }),
            address: fields.text({ label: 'Address' }),
          }),
          { label: 'Locations', itemLabel: props => props.fields.name.value }
        ),
        schedule: fields.text({ label: 'Schedule (e.g. Classes run from 9-245)' }),
        registrationLinks: fields.array(
          fields.object({
            label: fields.text({ label: 'Label' }),
            url: fields.text({ label: 'URL' }),
          }),
          { label: 'Registration Links', itemLabel: props => props.fields.label.value }
        ),
        cost: fields.text({ label: 'Cost Details', multiline: true }),
        faqs: fields.array(
          fields.object({
            question: fields.text({ label: 'Question' }),
            answer: fields.text({ label: 'Answer', multiline: true }),
          }),
          { label: 'FAQs', itemLabel: props => props.fields.question.value }
        ),
        sections: fields.array(
          fields.object({
            title: fields.text({ label: 'Section Title' }),
            content: fields.text({ label: 'Section Content', multiline: true }),
            items: fields.array(fields.text({ label: 'Item' }), { label: 'Section Items' }),
            linkText: fields.text({ label: 'Inline Link Text' }),
            linkUrl: fields.text({ label: 'Inline Link URL' }),
            image: fields.image({
              label: 'Section Image',
              directory: 'public/programme-images',
              publicPath: '/programme-images/',
            }),
          }),
          { label: 'Content Sections', itemLabel: props => props.fields.title.value }
        ),
        highlights: fields.array(
          fields.object({
            title: fields.text({ label: 'Highlight Title' }),
            content: fields.text({ label: 'Highlight Content', multiline: true }),
          }),
          { label: 'Highlights', itemLabel: props => props.fields.title.value }
        ),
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
        image: fields.image({
          label: 'Feature Image',
          directory: 'public/event-images',
          publicPath: '/event-images/',
        }),
        images: fields.array(
          fields.image({
            label: 'Event Photo',
            directory: 'public/event-images',
            publicPath: '/event-images/',
          }),
          { label: 'Event Photos', itemLabel: props => props.value?.filename || 'Event Photo' }
        ),
        heroSubtitle: fields.text({ label: 'Hero Subtitle', multiline: true }),
        keyInfo: fields.object({
          where: fields.text({ label: 'Location' }),
          when: fields.text({ label: 'When' }),
          cost: fields.text({ label: 'Cost' }),
          bookingsLabel: fields.text({ label: 'Bookings Label', defaultValue: 'Click here' }),
          bookingsUrl: fields.text({ label: 'Bookings URL' }),
          scheduleLabel: fields.text({ label: 'Schedule Label', defaultValue: 'Click here' }),
          scheduleUrl: fields.text({ label: 'Schedule URL' }),
          contactLabel: fields.text({ label: 'Contact Label', defaultValue: 'Questions' }),
          contactEmail: fields.text({ label: 'Contact Email' }),
        }, { label: 'Key Information' }),
        sections: fields.array(
          fields.object({
            title: fields.text({ label: 'Section Title' }),
            content: fields.text({ label: 'Section Content', multiline: true }),
            image: fields.image({
              label: 'Section Image',
              directory: 'public/event-images',
              publicPath: '/event-images/',
            }),
          }),
          { label: 'Content Sections', itemLabel: props => props.fields.title.value }
        ),
        highlights: fields.array(
          fields.object({
            title: fields.text({ label: 'Highlight Title' }),
            content: fields.text({ label: 'Highlight Content', multiline: true }),
          }),
          { label: 'Highlights', itemLabel: props => props.fields.title.value }
        ),
        noteTitle: fields.text({ label: 'Note Title' }),
        note: fields.text({ label: 'Note Content', multiline: true }),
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
