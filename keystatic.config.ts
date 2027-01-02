import { config, fields, collection, singleton } from '@keystatic/core';

// Keystatic drops blank text from the saved file. Use this for every field that
// src/content.config.ts requires, so a blank is caught on save and not by the build.
const requiredText = (options: { label: string; description?: string; multiline?: boolean }) =>
  fields.text({ ...options, validation: { isRequired: true } });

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
        date: fields.date({ label: 'Published Date', validation: { isRequired: true } }),
        description: requiredText({ label: 'Summary', multiline: true }),
        content: fields.markdoc({ label: 'Content' }),
        author: fields.text({ label: 'Author' }),
        tags: fields.array(requiredText({ label: 'Tag' }), {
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
        id: requiredText({ label: 'Product ID (must match Stripe)' }),
        name: requiredText({ label: 'Display Name' }),
        price: fields.number({ label: 'Price (NZD)', validation: { isRequired: true } }),
        displayOrder: fields.number({ label: 'Display order', validation: { isRequired: true } }),
        description: requiredText({ label: 'Description', multiline: true }),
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
            validation: { isRequired: true },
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
        description: requiredText({ label: 'Description', multiline: true }),
        category: fields.select({
          label: 'Category',
          options: [
            { label: 'Robotics', value: 'Robotics' },
            { label: 'Education', value: 'Education' },
            { label: 'Workshop', value: 'Workshop' },
          ],
          defaultValue: 'Education',
        }),
        link: requiredText({ label: 'Link (e.g. /programmes/aquabots)' }),
        linkLabel: fields.text({ label: 'Link Button Label (optional)' }),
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
            validation: { isRequired: true },
          }),
          { label: 'Programme Photos', itemLabel: props => props.value?.filename || 'Programme Photo' }
        ),
        heroTitle: fields.text({ label: 'Hero Title (optional)' }),
        heroSubtitle: fields.text({ label: 'Hero Subtitle (optional)', multiline: true }),
        pageContent: fields.object({
          overview: fields.object({
            title: fields.text({ label: 'Overview Title' }),
            paragraphs: fields.array(requiredText({ label: 'Paragraph', multiline: true }), {
              label: 'Overview Paragraphs',
              itemLabel: props => props.value || 'Paragraph',
            }),
            facts: fields.array(
              fields.object({
                label: requiredText({ label: 'Fact Label' }),
                value: requiredText({ label: 'Fact Value' }),
              }),
              { label: 'Key Facts', itemLabel: props => props.fields.label.value }
            ),
          }, { label: 'Overview Section' }),
          registrationCard: fields.object({
            title: fields.text({ label: 'Card Title' }),
            description: fields.text({ label: 'Card Description', multiline: true }),
            imageAlt: fields.text({ label: 'Image Description' }),
            links: fields.array(
              fields.object({
                label: requiredText({ label: 'Button Label' }),
                url: requiredText({ label: 'Button URL' }),
              }),
              { label: 'Card Buttons', itemLabel: props => props.fields.label.value }
            ),
          }, { label: 'Registration Card' }),
          competitionCategories: fields.object({
            title: fields.text({ label: 'Categories Heading' }),
            items: fields.array(
              fields.object({
                title: requiredText({ label: 'Category Title' }),
                description: requiredText({ label: 'Category Description', multiline: true }),
              }),
              { label: 'Categories', itemLabel: props => props.fields.title.value }
            ),
          }, { label: 'Competition Categories' }),
        }, { label: 'RoboCup Jr Page Content' }),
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
            title: requiredText({ label: 'Session Title' }),
            subtitle: requiredText({ label: 'Subtitle' }),
            content: requiredText({ label: 'Content', multiline: true }),
            exampleTitle: requiredText({ label: 'Example Title' }),
            exampleContent: requiredText({ label: 'Example Content', multiline: true }),
          }),
          { label: 'Sessions (e.g. Ignite, Explore, Create)', itemLabel: props => props.fields.title.value }
        ),
        threadLearning: fields.object({
          title: fields.text({ label: 'Title' }),
          content: fields.text({ label: 'Content', multiline: true }),
          items: fields.array(requiredText({ label: 'Item' }), { label: 'Learning Items' }),
        }),
        recommendedFor: fields.array(
          fields.object({
            title: requiredText({ label: 'Title' }),
            description: requiredText({ label: 'Description' }),
          }),
          { label: 'Recommended For', itemLabel: props => props.fields.title.value }
        ),
        locations: fields.array(
          fields.object({
            name: requiredText({ label: 'Location Name' }),
            address: requiredText({ label: 'Address' }),
          }),
          { label: 'Locations', itemLabel: props => props.fields.name.value }
        ),
        schedule: fields.text({ label: 'Schedule (e.g. Classes run from 9-245)' }),
        registrationLinks: fields.array(
          fields.object({
            label: requiredText({ label: 'Label' }),
            url: requiredText({ label: 'URL' }),
          }),
          { label: 'Registration Links', itemLabel: props => props.fields.label.value }
        ),
        cost: fields.text({ label: 'Cost Details', multiline: true }),
        faqs: fields.array(
          fields.object({
            question: requiredText({ label: 'Question' }),
            answer: requiredText({ label: 'Answer', multiline: true }),
          }),
          { label: 'FAQs', itemLabel: props => props.fields.question.value }
        ),
        sections: fields.array(
          fields.object({
            title: requiredText({ label: 'Section Title' }),
            content: fields.text({ label: 'Section Content', multiline: true }),
            items: fields.array(requiredText({ label: 'Item' }), { label: 'Section Items' }),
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
            title: requiredText({ label: 'Highlight Title' }),
            content: requiredText({ label: 'Highlight Content', multiline: true }),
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
        date: requiredText({ label: 'Date (e.g. April 14-16, 2026)' }),
        description: requiredText({ label: 'Description', multiline: true }),
        location: requiredText({ label: 'Location' }),
        link: requiredText({ label: 'Link' }),
        image: fields.image({
          label: 'Feature Image',
          directory: 'src/assets/event-photos',
          publicPath: '/event-photos/',
        }),
        images: fields.array(
          fields.image({
            label: 'Event Photo',
            directory: 'src/assets/event-photos',
            publicPath: '/event-photos/',
            validation: { isRequired: true },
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
          volunteerLabel: fields.text({ label: 'Volunteer Label', defaultValue: 'Volunteer for 2027' }),
          volunteerUrl: fields.text({ label: 'Volunteer URL' }),
          volunteerDescription: fields.text({ label: 'Volunteer Description', multiline: true }),
        }, { label: 'Key Information' }),
        pastEvent: fields.object({
          endedTitle: fields.text({ label: 'Ended Notice Title', description: 'Leave blank to hide the notice.' }),
          endedMessage: fields.text({ label: 'Ended Notice Message', multiline: true }),
          photosTitle: fields.text({ label: 'Photo Gallery Title' }),
          photos: fields.array(
            fields.object({
              image: fields.image({
                label: 'Photo',
                description: 'JPG, PNG or WebP.',
                directory: 'src/assets/event-photos',
                publicPath: '/event-photos/',
              }),
              alt: fields.text({ label: 'Photo Description', description: 'Describes the photo for people using screen readers.' }),
            }),
            { label: 'Past Event Photos', description: 'The gallery appears on the page once a photo is added.', itemLabel: props => props.fields.alt.value || 'Photo' }
          ),
        }, { label: 'Past Event (ended notice and photos)' }),
        sections: fields.array(
          fields.object({
            title: requiredText({ label: 'Section Title' }),
            content: fields.text({ label: 'Section Content', multiline: true }),
            items: fields.array(
              requiredText({ label: 'List Item', multiline: true }),
              { label: 'List Items', itemLabel: props => props.value || 'List item' }
            ),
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
            title: requiredText({ label: 'Highlight Title' }),
            content: requiredText({ label: 'Highlight Content', multiline: true }),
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
        heroTitle: requiredText({ label: 'Hero Title' }),
        heroSubtitle: requiredText({ label: 'Hero Subtitle', multiline: true }),
        metrics: fields.array(
          fields.object({
            value: requiredText({ label: 'Value (e.g. 5000+)' }),
            label: requiredText({ label: 'Label' }),
          }),
          { label: 'Metrics', itemLabel: props => props.fields.label.value }
        ),
        pillars: fields.array(
          fields.object({
            number: requiredText({ label: 'Number (e.g. 01)' }),
            title: requiredText({ label: 'Title' }),
            description: requiredText({ label: 'Description', multiline: true }),
            link: requiredText({ label: 'Link' }),
          }),
          { label: 'Pillars', itemLabel: props => props.fields.title.value }
        ),
        upcomingLabel: requiredText({ label: 'Upcoming Label' }),
        upcomingTitle: requiredText({ label: 'Upcoming Title' }),
        upcomingDescription: requiredText({ label: 'Upcoming Description', multiline: true }),
        upcomingHighlights: fields.array(requiredText({ label: 'Highlight' }), { label: 'Upcoming Highlights' }),
        upcomingLinkLabel: requiredText({ label: 'Upcoming Link Label' }),
        upcomingLinkUrl: requiredText({ label: 'Register Now Link URL' }),
        baseLabel: requiredText({ label: 'Base Label' }),
        baseTitle: requiredText({ label: 'Base Title' }),
        baseDescription: requiredText({ label: 'Base Description', multiline: true }),
        headquartersTitle: requiredText({ label: 'Headquarters Title' }),
        headquartersDescription: requiredText({ label: 'Headquarters Description', multiline: true }),
        reachTitle: requiredText({ label: 'Reach Title' }),
        reachDescription: requiredText({ label: 'Reach Description', multiline: true }),
        sponsorsTitle: requiredText({ label: 'Sponsors Title' }),
        sponsorsDescription: requiredText({ label: 'Sponsors Description', multiline: true }),
      },
    }),
    site: singleton({
      label: 'Site-wide Content',
      path: 'src/content/pages/site',
      format: { data: 'json' },
      schema: {
        navigation: fields.object({
          programmes: requiredText({ label: 'Programmes' }),
          events: requiredText({ label: 'Events' }),
          media: requiredText({ label: 'Media' }),
          shop: requiredText({ label: 'Shop' }),
          about: requiredText({ label: 'About' }),
          signUp: requiredText({ label: 'Sign Up' }),
        }, { label: 'Navigation' }),
        footer: fields.object({
          description: requiredText({ label: 'Description', multiline: true }),
          programmesHeading: requiredText({ label: 'Programmes Heading' }),
          organizationHeading: requiredText({ label: 'Organisation Heading' }),
          newsletterHeading: requiredText({ label: 'Newsletter Heading' }),
          newsletterDescription: requiredText({ label: 'Newsletter Description', multiline: true }),
          newsletterButton: requiredText({ label: 'Newsletter Button' }),
          copyright: requiredText({ label: 'Copyright' }),
          organizationLinks: fields.array(fields.object({
            label: requiredText({ label: 'Label' }),
            url: requiredText({ label: 'URL' }),
          }), { label: 'Organisation Links', itemLabel: props => props.fields.label.value }),
          programmeLinks: fields.array(fields.object({
            label: requiredText({ label: 'Label' }),
            url: requiredText({ label: 'URL' }),
          }), { label: 'Programme Links', itemLabel: props => props.fields.label.value }),
          socialLinks: fields.array(fields.object({
            label: requiredText({ label: 'Label' }),
            url: requiredText({ label: 'URL' }),
          }), { label: 'Social Links', itemLabel: props => props.fields.label.value }),
        }, { label: 'Footer' }),
        contact: fields.object({
          eyebrow: requiredText({ label: 'Eyebrow' }),
          title: requiredText({ label: 'Title' }),
          description: requiredText({ label: 'Description', multiline: true }),
          headquartersTitle: requiredText({ label: 'Headquarters Heading' }),
          headquarters: requiredText({ label: 'Headquarters' }),
          emailTitle: requiredText({ label: 'Email Heading' }),
          socialTitle: requiredText({ label: 'Social Heading' }),
          emailCtaTitle: requiredText({ label: 'Email CTA Title' }),
          emailCtaDescription: requiredText({ label: 'Email CTA Description', multiline: true }),
          emailButton: requiredText({ label: 'Email Button' }),
          email: requiredText({ label: 'Email Address' }),
          socials: fields.array(fields.object({
            label: requiredText({ label: 'Label' }),
            url: requiredText({ label: 'URL' }),
          }), { label: 'Social Profiles', itemLabel: props => props.fields.label.value }),
        }, { label: 'Contact Page' }),
        sponsors: fields.object({
          eyebrow: requiredText({ label: 'Eyebrow' }),
          title: requiredText({ label: 'Title' }),
          description: requiredText({ label: 'Description', multiline: true }),
          missionTitle: requiredText({ label: 'Mission Title' }),
          missionParagraphs: fields.array(requiredText({ label: 'Paragraph', multiline: true }), { label: 'Mission Paragraphs' }),
          sponsorsTitle: requiredText({ label: 'Sponsors Heading' }),
          ctaTitle: requiredText({ label: 'CTA Title' }),
          ctaDescription: requiredText({ label: 'CTA Description', multiline: true }),
          ctaButton: requiredText({ label: 'CTA Button' }),
          logos: fields.array(fields.object({
            name: requiredText({ label: 'Name' }),
            image: fields.image({ label: 'Logo', directory: 'public/sponsors', publicPath: '/sponsors/', validation: { isRequired: true } }),
            widthMode: fields.select({
              label: 'Width Behavior',
              options: [
                { label: 'Custom width', value: 'custom' },
                { label: 'Auto (use image size)', value: 'auto' },
              ],
              defaultValue: 'custom',
            }),
            width: fields.number({ label: 'Custom Width (px)', validation: { min: 80, max: 400 } }),
          }), { label: 'Sponsor Logos', itemLabel: props => props.fields.name.value }),
        }, { label: 'Sponsors Page' }),
        signup: fields.object({
          eyebrow: requiredText({ label: 'Eyebrow' }),
          title: requiredText({ label: 'Title' }),
          description: requiredText({ label: 'Description', multiline: true }),
          nameLabel: requiredText({ label: 'Name Label' }),
          namePlaceholder: requiredText({ label: 'Name Placeholder' }),
          emailLabel: requiredText({ label: 'Email Label' }),
          emailPlaceholder: requiredText({ label: 'Email Placeholder' }),
          newsletterLabel: requiredText({ label: 'Newsletter Label' }),
          eventsLabel: requiredText({ label: 'Events Label' }),
          submitLabel: requiredText({ label: 'Submit Label' }),
          privacyNote: requiredText({ label: 'Privacy Note' }),
        }, { label: 'Signup Page' }),
        shop: fields.object({
          eyebrow: requiredText({ label: 'Eyebrow' }),
          title: requiredText({ label: 'Title' }),
          description: requiredText({ label: 'Description', multiline: true }),
          educationalDiscountsTitle: requiredText({ label: 'Educational Discounts Title' }),
          educationalDiscountsText: requiredText({ label: 'Educational Discounts Text', multiline: true }),
          shippingTitle: requiredText({ label: 'Shipping Title' }),
          shippingText: requiredText({ label: 'Shipping Text', multiline: true }),
          missionTitle: requiredText({ label: 'Mission Title' }),
          missionText: requiredText({ label: 'Mission Text', multiline: true }),
          cartTitle: requiredText({ label: 'Cart Title' }),
          emptyCart: requiredText({ label: 'Empty Cart Text' }),
          totalLabel: requiredText({ label: 'Total Label' }),
          checkoutLabel: requiredText({ label: 'Checkout Label' }),
        }, { label: 'Shop Page' }),
        listings: fields.object({
          programmesEyebrow: requiredText({ label: 'Programmes Eyebrow' }),
          programmesTitle: requiredText({ label: 'Programmes Title' }),
          programmesFilterLabel: requiredText({ label: 'Programmes Filter Label' }),
          eventsEyebrow: requiredText({ label: 'Events Eyebrow' }),
          eventsTitle: requiredText({ label: 'Events Title' }),
          eventsDescription: requiredText({ label: 'Events Description', multiline: true }),
          mediaEyebrow: requiredText({ label: 'Media Eyebrow' }),
          mediaTitle: requiredText({ label: 'Media Title' }),
          mediaDescription: requiredText({ label: 'Media Description', multiline: true }),
          learnMoreLabel: requiredText({ label: 'Learn More Label' }),
          readMoreLabel: requiredText({ label: 'Read More Label' }),
        }, { label: 'Listing Pages' }),
      },
    }),
    aquabotsResources: singleton({
      label: 'AquaBots Resources Page',
      path: 'src/content/pages/aquabots-resources',
      format: { data: 'json' },
      schema: {
        title: requiredText({ label: 'Page Title' }),
        description: requiredText({ label: 'Page Description', multiline: true }),
        programmeLinkLabel: requiredText({ label: 'AquaBots Breadcrumb Label' }),
        indexTitle: requiredText({ label: 'Section Index Title' }),
        eventSection: fields.object({
          title: requiredText({ label: 'Events Section Title' }),
          description: requiredText({ label: 'Events Section Description', multiline: true }),
          eventLabel: requiredText({ label: 'Event Column Label' }),
          dateLabel: requiredText({ label: 'Date Column Label' }),
          locationLabel: requiredText({ label: 'Location Column Label' }),
          linkLabel: requiredText({ label: 'Registration Link Label' }),
          events: fields.array(
            fields.object({
              title: requiredText({ label: 'Event Name' }),
              date: requiredText({ label: 'Date' }),
              location: requiredText({ label: 'Location / Venue' }),
              linkLabel: fields.text({ label: 'Optional Link Label' }),
              url: fields.text({ label: 'Optional Link URL' }),
            }),
            { label: 'Event Dates and Locations', itemLabel: props => props.fields.title.value }
          ),
        }, { label: 'Event Dates and Locations' }),
        groups: fields.array(
          fields.object({
            title: requiredText({ label: 'Group Title' }),
            description: requiredText({ label: 'Group Description', multiline: true }),
            resources: fields.array(
              fields.object({
                title: requiredText({ label: 'Resource Title' }),
                description: requiredText({ label: 'Resource Description', multiline: true }),
                linkLabel: fields.text({ label: 'Link Label' }),
                file: fields.file({
                  label: 'Uploaded File',
                  directory: 'public/resources/aquabots',
                  publicPath: '/resources/aquabots/',
                }),
                url: fields.text({ label: 'External URL' }),
              }),
              { label: 'Resources', itemLabel: props => props.fields.title.value }
            ),
          }),
          { label: 'Resource Groups', itemLabel: props => props.fields.title.value }
        ),
        masterclasses: fields.object({
          title: requiredText({ label: 'Masterclasses Section Title' }),
          description: requiredText({ label: 'Description', multiline: true }),
          schedule: requiredText({ label: 'Schedule / Timing' }),
          topics: fields.array(
            fields.object({
              title: requiredText({ label: 'Topic Title' }),
              description: requiredText({ label: 'Topic Description', multiline: true }),
            }),
            { label: 'Masterclass Topics', itemLabel: props => props.fields.title.value }
          ),
        }, { label: 'Online Masterclasses' }),
        contact: fields.object({
          title: requiredText({ label: 'Contact Section Title' }),
          description: requiredText({ label: 'Contact Description', multiline: true }),
          name: requiredText({ label: 'Contact Name' }),
          email: requiredText({ label: 'Contact Email' }),
          linkLabel: requiredText({ label: 'Contact Link Label' }),
          buildDay: fields.object({
            title: requiredText({ label: 'Build Day Title' }),
            name: requiredText({ label: 'Build Day Contact Name' }),
            email: requiredText({ label: 'Build Day Contact Email' }),
            linkLabel: requiredText({ label: 'Build Day Link Label' }),
          }, { label: 'Build Day Contact' }),
        }, { label: 'Contact Details' }),
      },
    }),
    robocupCompetitions: singleton({
      label: 'RoboCup Competitions Page',
      path: 'src/content/pages/robocup-competitions',
      format: { data: 'json' },
      schema: {
        title: requiredText({ label: 'Page Title' }),
        description: requiredText({ label: 'Page Description', multiline: true }),
      },
    }),
    about: singleton({
      label: 'About Page',
      path: 'src/content/pages/about',
      format: { contentField: 'content' },
      schema: {
        title: requiredText({ label: 'Title' }),
        subtitle: fields.text({ label: 'Subtitle', multiline: true }),
        content: fields.markdoc({ label: 'Main Story Content' }),
        mission: fields.object({
          title: requiredText({ label: 'Mission Title' }),
          text: requiredText({ label: 'Mission Text', multiline: true }),
        }),
        teamTitle: fields.text({ label: 'Team Section Title' }),
        teamDescription: fields.text({ label: 'Team Description', multiline: true }),
        teamMembers: fields.array(
          fields.object({
            image: fields.image({
              label: 'Portrait',
              directory: 'src/assets/team-images',
              publicPath: '/team-images/',
            }),
            name: requiredText({ label: 'Name' }),
            title: requiredText({ label: 'Title' }),
          }),
          { label: 'Team Members', itemLabel: props => props.fields.name.value }
        ),
        visualKicker: fields.text({ label: 'Visual Kicker' }),
        visualWord: fields.text({ label: 'Visual Word' }),
        visualFooter: fields.text({ label: 'Visual Footer' }),
      },
    }),
  }
});
