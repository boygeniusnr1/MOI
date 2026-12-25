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
        displayOrder: fields.number({ label: 'Display order' }),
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
          }),
          { label: 'Programme Photos', itemLabel: props => props.value?.filename || 'Programme Photo' }
        ),
        heroTitle: fields.text({ label: 'Hero Title (optional)' }),
        heroSubtitle: fields.text({ label: 'Hero Subtitle (optional)', multiline: true }),
        pageContent: fields.object({
          overview: fields.object({
            title: fields.text({ label: 'Overview Title' }),
            paragraphs: fields.array(fields.text({ label: 'Paragraph', multiline: true }), {
              label: 'Overview Paragraphs',
              itemLabel: props => props.value || 'Paragraph',
            }),
            facts: fields.array(
              fields.object({
                label: fields.text({ label: 'Fact Label' }),
                value: fields.text({ label: 'Fact Value' }),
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
                label: fields.text({ label: 'Button Label' }),
                url: fields.text({ label: 'Button URL' }),
              }),
              { label: 'Card Buttons', itemLabel: props => props.fields.label.value }
            ),
          }, { label: 'Registration Card' }),
          competitionCategories: fields.object({
            title: fields.text({ label: 'Categories Heading' }),
            items: fields.array(
              fields.object({
                title: fields.text({ label: 'Category Title' }),
                description: fields.text({ label: 'Category Description', multiline: true }),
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
          directory: 'src/assets/event-photos',
          publicPath: '/event-photos/',
        }),
        images: fields.array(
          fields.image({
            label: 'Event Photo',
            directory: 'src/assets/event-photos',
            publicPath: '/event-photos/',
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
            title: fields.text({ label: 'Section Title' }),
            content: fields.text({ label: 'Section Content', multiline: true }),
            items: fields.array(
              fields.text({ label: 'List Item', multiline: true }),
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
        upcomingLabel: fields.text({ label: 'Upcoming Label' }),
        upcomingTitle: fields.text({ label: 'Upcoming Title' }),
        upcomingDescription: fields.text({ label: 'Upcoming Description', multiline: true }),
        upcomingHighlights: fields.array(fields.text({ label: 'Highlight' }), { label: 'Upcoming Highlights' }),
        upcomingLinkLabel: fields.text({ label: 'Upcoming Link Label' }),
        upcomingLinkUrl: fields.text({ label: 'Register Now Link URL' }),
        baseLabel: fields.text({ label: 'Base Label' }),
        baseTitle: fields.text({ label: 'Base Title' }),
        baseDescription: fields.text({ label: 'Base Description', multiline: true }),
        headquartersTitle: fields.text({ label: 'Headquarters Title' }),
        headquartersDescription: fields.text({ label: 'Headquarters Description', multiline: true }),
        reachTitle: fields.text({ label: 'Reach Title' }),
        reachDescription: fields.text({ label: 'Reach Description', multiline: true }),
        sponsorsTitle: fields.text({ label: 'Sponsors Title' }),
        sponsorsDescription: fields.text({ label: 'Sponsors Description', multiline: true }),
      },
    }),
    site: singleton({
      label: 'Site-wide Content',
      path: 'src/content/pages/site',
      format: { data: 'json' },
      schema: {
        navigation: fields.object({
          programmes: fields.text({ label: 'Programmes' }),
          events: fields.text({ label: 'Events' }),
          media: fields.text({ label: 'Media' }),
          shop: fields.text({ label: 'Shop' }),
          about: fields.text({ label: 'About' }),
          signUp: fields.text({ label: 'Sign Up' }),
        }, { label: 'Navigation' }),
        footer: fields.object({
          description: fields.text({ label: 'Description', multiline: true }),
          programmesHeading: fields.text({ label: 'Programmes Heading' }),
          organizationHeading: fields.text({ label: 'Organisation Heading' }),
          newsletterHeading: fields.text({ label: 'Newsletter Heading' }),
          newsletterDescription: fields.text({ label: 'Newsletter Description', multiline: true }),
          newsletterButton: fields.text({ label: 'Newsletter Button' }),
          copyright: fields.text({ label: 'Copyright' }),
          organizationLinks: fields.array(fields.object({
            label: fields.text({ label: 'Label' }),
            url: fields.text({ label: 'URL' }),
          }), { label: 'Organisation Links', itemLabel: props => props.fields.label.value }),
          programmeLinks: fields.array(fields.object({
            label: fields.text({ label: 'Label' }),
            url: fields.text({ label: 'URL' }),
          }), { label: 'Programme Links', itemLabel: props => props.fields.label.value }),
          socialLinks: fields.array(fields.object({
            label: fields.text({ label: 'Label' }),
            url: fields.text({ label: 'URL' }),
          }), { label: 'Social Links', itemLabel: props => props.fields.label.value }),
        }, { label: 'Footer' }),
        contact: fields.object({
          eyebrow: fields.text({ label: 'Eyebrow' }),
          title: fields.text({ label: 'Title' }),
          description: fields.text({ label: 'Description', multiline: true }),
          headquartersTitle: fields.text({ label: 'Headquarters Heading' }),
          headquarters: fields.text({ label: 'Headquarters' }),
          emailTitle: fields.text({ label: 'Email Heading' }),
          socialTitle: fields.text({ label: 'Social Heading' }),
          emailCtaTitle: fields.text({ label: 'Email CTA Title' }),
          emailCtaDescription: fields.text({ label: 'Email CTA Description', multiline: true }),
          emailButton: fields.text({ label: 'Email Button' }),
          email: fields.text({ label: 'Email Address' }),
          socials: fields.array(fields.object({
            label: fields.text({ label: 'Label' }),
            url: fields.text({ label: 'URL' }),
          }), { label: 'Social Profiles', itemLabel: props => props.fields.label.value }),
        }, { label: 'Contact Page' }),
        sponsors: fields.object({
          eyebrow: fields.text({ label: 'Eyebrow' }),
          title: fields.text({ label: 'Title' }),
          description: fields.text({ label: 'Description', multiline: true }),
          missionTitle: fields.text({ label: 'Mission Title' }),
          missionParagraphs: fields.array(fields.text({ label: 'Paragraph', multiline: true }), { label: 'Mission Paragraphs' }),
          sponsorsTitle: fields.text({ label: 'Sponsors Heading' }),
          ctaTitle: fields.text({ label: 'CTA Title' }),
          ctaDescription: fields.text({ label: 'CTA Description', multiline: true }),
          ctaButton: fields.text({ label: 'CTA Button' }),
          logos: fields.array(fields.object({
            name: fields.text({ label: 'Name' }),
            image: fields.image({ label: 'Logo', directory: 'public/sponsors', publicPath: '/sponsors/' }),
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
          eyebrow: fields.text({ label: 'Eyebrow' }),
          title: fields.text({ label: 'Title' }),
          description: fields.text({ label: 'Description', multiline: true }),
          nameLabel: fields.text({ label: 'Name Label' }),
          namePlaceholder: fields.text({ label: 'Name Placeholder' }),
          emailLabel: fields.text({ label: 'Email Label' }),
          emailPlaceholder: fields.text({ label: 'Email Placeholder' }),
          newsletterLabel: fields.text({ label: 'Newsletter Label' }),
          eventsLabel: fields.text({ label: 'Events Label' }),
          submitLabel: fields.text({ label: 'Submit Label' }),
          privacyNote: fields.text({ label: 'Privacy Note' }),
        }, { label: 'Signup Page' }),
        shop: fields.object({
          eyebrow: fields.text({ label: 'Eyebrow' }),
          title: fields.text({ label: 'Title' }),
          description: fields.text({ label: 'Description', multiline: true }),
          educationalDiscountsTitle: fields.text({ label: 'Educational Discounts Title' }),
          educationalDiscountsText: fields.text({ label: 'Educational Discounts Text', multiline: true }),
          shippingTitle: fields.text({ label: 'Shipping Title' }),
          shippingText: fields.text({ label: 'Shipping Text', multiline: true }),
          missionTitle: fields.text({ label: 'Mission Title' }),
          missionText: fields.text({ label: 'Mission Text', multiline: true }),
          cartTitle: fields.text({ label: 'Cart Title' }),
          emptyCart: fields.text({ label: 'Empty Cart Text' }),
          totalLabel: fields.text({ label: 'Total Label' }),
          checkoutLabel: fields.text({ label: 'Checkout Label' }),
        }, { label: 'Shop Page' }),
        listings: fields.object({
          programmesEyebrow: fields.text({ label: 'Programmes Eyebrow' }),
          programmesTitle: fields.text({ label: 'Programmes Title' }),
          programmesFilterLabel: fields.text({ label: 'Programmes Filter Label' }),
          eventsEyebrow: fields.text({ label: 'Events Eyebrow' }),
          eventsTitle: fields.text({ label: 'Events Title' }),
          eventsDescription: fields.text({ label: 'Events Description', multiline: true }),
          mediaEyebrow: fields.text({ label: 'Media Eyebrow' }),
          mediaTitle: fields.text({ label: 'Media Title' }),
          mediaDescription: fields.text({ label: 'Media Description', multiline: true }),
          learnMoreLabel: fields.text({ label: 'Learn More Label' }),
          readMoreLabel: fields.text({ label: 'Read More Label' }),
        }, { label: 'Listing Pages' }),
      },
    }),
    aquabotsResources: singleton({
      label: 'AquaBots Resources Page',
      path: 'src/content/pages/aquabots-resources',
      format: { data: 'json' },
      schema: {
        title: fields.text({ label: 'Page Title' }),
        description: fields.text({ label: 'Page Description', multiline: true }),
        programmeLinkLabel: fields.text({ label: 'AquaBots Breadcrumb Label' }),
        indexTitle: fields.text({ label: 'Section Index Title' }),
        eventSection: fields.object({
          title: fields.text({ label: 'Events Section Title' }),
          description: fields.text({ label: 'Events Section Description', multiline: true }),
          eventLabel: fields.text({ label: 'Event Column Label' }),
          dateLabel: fields.text({ label: 'Date Column Label' }),
          locationLabel: fields.text({ label: 'Location Column Label' }),
          linkLabel: fields.text({ label: 'Registration Link Label' }),
          events: fields.array(
            fields.object({
              title: fields.text({ label: 'Event Name' }),
              date: fields.text({ label: 'Date' }),
              location: fields.text({ label: 'Location / Venue' }),
              linkLabel: fields.text({ label: 'Optional Link Label' }),
              url: fields.text({ label: 'Optional Link URL' }),
            }),
            { label: 'Event Dates and Locations', itemLabel: props => props.fields.title.value }
          ),
        }, { label: 'Event Dates and Locations' }),
        groups: fields.array(
          fields.object({
            title: fields.text({ label: 'Group Title' }),
            description: fields.text({ label: 'Group Description', multiline: true }),
            resources: fields.array(
              fields.object({
                title: fields.text({ label: 'Resource Title' }),
                description: fields.text({ label: 'Resource Description', multiline: true }),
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
          title: fields.text({ label: 'Masterclasses Section Title' }),
          description: fields.text({ label: 'Description', multiline: true }),
          schedule: fields.text({ label: 'Schedule / Timing' }),
          topics: fields.array(
            fields.object({
              title: fields.text({ label: 'Topic Title' }),
              description: fields.text({ label: 'Topic Description', multiline: true }),
            }),
            { label: 'Masterclass Topics', itemLabel: props => props.fields.title.value }
          ),
        }, { label: 'Online Masterclasses' }),
        contact: fields.object({
          title: fields.text({ label: 'Contact Section Title' }),
          description: fields.text({ label: 'Contact Description', multiline: true }),
          name: fields.text({ label: 'Contact Name' }),
          email: fields.text({ label: 'Contact Email' }),
          linkLabel: fields.text({ label: 'Contact Link Label' }),
          buildDay: fields.object({
            title: fields.text({ label: 'Build Day Title' }),
            name: fields.text({ label: 'Build Day Contact Name' }),
            email: fields.text({ label: 'Build Day Contact Email' }),
            linkLabel: fields.text({ label: 'Build Day Link Label' }),
          }, { label: 'Build Day Contact' }),
        }, { label: 'Contact Details' }),
      },
    }),
    robocupCompetitions: singleton({
      label: 'RoboCup Competitions Page',
      path: 'src/content/pages/robocup-competitions',
      format: { data: 'json' },
      schema: {
        title: fields.text({ label: 'Page Title' }),
        description: fields.text({ label: 'Page Description', multiline: true }),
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
        teamTitle: fields.text({ label: 'Team Section Title' }),
        teamDescription: fields.text({ label: 'Team Description', multiline: true }),
        teamMembers: fields.array(
          fields.object({
            image: fields.image({
              label: 'Portrait',
              directory: 'src/assets/team-images',
              publicPath: '/team-images/',
            }),
            name: fields.text({ label: 'Name' }),
            title: fields.text({ label: 'Title' }),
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
