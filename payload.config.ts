import { sqliteAdapter } from '@payloadcms/db-sqlite'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import path from 'path'
import { buildConfig } from 'payload'
import { fileURLToPath } from 'url'
import sharp from 'sharp'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

const faqField = {
  name: 'faqs',
  type: 'array' as const,
  label: 'Page Q&As',
  localized: true,
  fields: [
    { name: 'question', type: 'text' as const, required: true , localized: true },
    { name: 'answer', type: 'textarea' as const, required: true , localized: true },
  ],
}

export default buildConfig({
  localization: {
    locales: [
      { label: 'English', code: 'en' },
      { label: 'Español', code: 'es' },
    ],
    defaultLocale: 'en',
    fallback: true,
  },
  admin: {
    user: 'users',
    livePreview: {
      breakpoints: [
        { label: 'Mobile', name: 'mobile', width: 375, height: 667 },
        { label: 'Tablet', name: 'tablet', width: 768, height: 1024 },
        { label: 'Desktop', name: 'desktop', width: 1440, height: 900 },
      ],
    },
  },
  cors: ['http://192.168.100.101:8081', 'http://localhost:8081', 'https://amatmy.github.io'],
  collections: [
    {
      slug: 'users',
      auth: true,
      admin: { group: 'Admin & Access' },
      fields: [],
    },
    {
      slug: 'media',
      upload: {
        staticDir: path.resolve(dirname, 'public/media'),
      },
      access: { read: () => true },
      admin: { group: 'Media Library' },
      fields: [{ name: 'alt', label: 'Alt Text (Image Description)', type: 'text', localized: true }],
    },
    {
      slug: 'locations',
      access: { read: () => true },
      admin: {
        useAsTitle: 'title',
        group: 'Flight Experiences',
        livePreview: {
          url: ({ data, locale }) =>
            `/locations/${data?.slug || 'la-fortuna-arenal'}?lang=${locale?.code || 'en'}`,
        },
      },
      fields: [
        {
          type: 'tabs',
          tabs: [
            {
              label: '1. Hero & Airport',
              fields: [
                { name: 'title', label: 'Page Title', type: 'text', required: true, localized: true  },
                { name: 'slug', label: 'URL Slug (e.g. la-fortuna-arenal)', type: 'text', required: true, unique: true  },
                { name: 'breadcrumbPrefix', label: 'Breadcrumb Path', type: 'text', defaultValue: 'Home / Locations', localized: true  },
                { name: 'subtitle', label: 'Subtitle', type: 'textarea', localized: true  },
                { name: 'durationRange', label: 'Flight Duration Range', type: 'text', defaultValue: '10–60 min', localized: true  },
                { name: 'airport', label: 'Departure Airport', type: 'text', defaultValue: 'La Fortuna Airport (MRAN)', localized: true  },
                { name: 'description', label: 'Description', type: 'textarea', localized: true  },
                { name: 'heroImage', label: 'Hero Background Photo', type: 'upload', relationTo: 'media'  },
                { name: 'exploreBtnText', label: 'Explore Button Text', type: 'text', defaultValue: 'Explore Tours', localized: true  },
                { name: 'whatsappBtnText', label: 'WhatsApp Button Text', type: 'text', defaultValue: 'WhatsApp Us', localized: true  },
                { name: 'allFlightsBtnText', label: 'All Flights Button Text', type: 'text', defaultValue: 'All Flights', localized: true  },
                { name: 'locationBtnText', label: 'Location Button Text', type: 'text', defaultValue: 'Location', localized: true  },
              ],
            },
            {
              label: '2. Available Flights',
              fields: [
                { name: 'availableFlightsHeading', label: 'Section Heading', type: 'text', defaultValue: 'Available Flights', localized: true  },
                { name: 'availableFlightsSubtitle', label: 'Section Subtitle', type: 'text', localized: true  },
                { name: 'availableFlightsCta', label: 'Section Button Text', type: 'text', defaultValue: 'Book a Flight', localized: true  },
                { name: 'tourCardViewText', label: 'Card View Button Text', type: 'text', defaultValue: 'View', localized: true  },
                { name: 'tourCardBookText', label: 'Card Book Button Text', type: 'text', defaultValue: 'Book', localized: true  },
              ],
            },
            {
              label: '3. What Happens on the Day',
              fields: [
                { name: 'dayHeading', label: 'Section Heading', type: 'text', defaultValue: 'What happens on the day', localized: true  },
                {
                  name: 'daySubtitle',
                  type: 'textarea',
                  defaultValue: 'From booking to takeoff, here is what to expect on your flight day.',
                },
                {
                  name: 'daySteps',
                  type: 'array',
                  label: 'What Happens on the Day Steps',
                  fields: [
                    { name: 'stepNumber', type: 'text', required: true, localized: true },
                    { name: 'title', label: 'Page Title', type: 'text', required: true, localized: true  },
                    { name: 'description', label: 'Description', type: 'textarea', required: true, localized: true  },
                  ],
                },
              ],
            },
            {
              label: '4. Page Q&As',
              fields: [faqField],
            },
            {
              label: '5. Final CTA',
              fields: [
                { name: 'ctaBgImage', label: 'Banner Background Photo', type: 'upload', relationTo: 'media'  },
                { name: 'ctaHeading', label: 'Banner Heading', type: 'text', localized: true  },
                { name: 'ctaSubtitle', label: 'Banner Subtitle', type: 'textarea', localized: true  },
                { name: 'ctaPrimaryBtnText', label: 'Primary Button Text', type: 'text', defaultValue: 'Book a Flight', localized: true  },
                { name: 'ctaWhatsappBtnText', label: 'WhatsApp Button Text', type: 'text', defaultValue: 'WhatsApp Us', localized: true  },
              ],
            },
            {
              label: '6. SEO',
              fields: [
                { name: 'seoTitle', label: 'Meta Title', type: 'text', localized: true },
                { name: 'seoDescription', label: 'Meta Description', type: 'textarea', localized: true },
                { name: 'seoKeywords', label: 'Meta Keywords', type: 'text', localized: true },
                { name: 'seoOgImage', label: 'Social Share Image (OG)', type: 'upload', relationTo: 'media' },
              ],
            },
          ],
        },
      ],
    },
    {
      slug: 'tours',
      access: { read: () => true },
      admin: {
        useAsTitle: 'title',
        group: 'Flight Experiences',
        livePreview: {
          url: ({ data, locale }) =>
            `/tours/${data?.slug || 'la-fortuna-10-min-el-tanque-intro'}?lang=${locale?.code || 'en'}`,
        },
      },
      fields: [
        {
          type: 'tabs',
          tabs: [
            {
              label: '1. Overview & Pricing',
              fields: [
                { name: 'title', label: 'Page Title', type: 'text', required: true , localized: true  },
                { name: 'slug', label: 'URL Slug (e.g. la-fortuna-arenal)', type: 'text', required: true, unique: true  },
                { name: 'location', type: 'relationship', relationTo: 'locations', required: true, admin: { allowCreate: false } },
                { name: 'price', label: 'Starting Price (USD)', type: 'number', required: true  },
                { name: 'priceDisplay', label: 'Formatted Price Text', type: 'text' , localized: true  },
                { name: 'duration', label: 'Flight Duration', type: 'text', required: true , localized: true  },
                { name: 'durationLabel', label: 'Duration Card Label', type: 'text', defaultValue: 'Duration' , localized: true  },
                { name: 'airport', label: 'Departure Airport', type: 'text', defaultValue: 'La Fortuna Airport (MRAN)' , localized: true  },
                { name: 'departurePrefix', label: 'Departure Prefix (e.g. Departs from)', type: 'text', defaultValue: 'Departs from' , localized: true  },
                { name: 'departureLabel', label: 'Departure Card Label', type: 'text', defaultValue: 'Departure' , localized: true  },
                { name: 'infoItems', type: 'array', label: 'Info Cards (Icon, Label & Description)', fields: [{ name: 'icon', type: 'select', defaultValue: 'clock', options: [{ label: 'Clock', value: 'clock' }, { label: 'Location Pin', value: 'pin' }, { label: 'Users', value: 'users' }, { label: 'Shield', value: 'shield' }, { label: 'Camera', value: 'camera' }] }, { name: 'label', type: 'text', required: true, localized: true }, { name: 'description', label: 'Description', type: 'text', required: true, localized: true  }] },
                { name: 'requestBtnText', label: 'Primary Button Text (Request Tour)', type: 'text', defaultValue: 'Request This Tour' , localized: true  },
                { name: 'whatsappBtnText', label: 'WhatsApp Button Text', type: 'text', defaultValue: 'WhatsApp Us' , localized: true  },
                { name: 'tagline', label: 'Short Tagline', type: 'text' , localized: true  },
                { name: 'description', label: 'Description', type: 'textarea' , localized: true  }
              ],
            },
            {
              label: '2. Gallery & Highlights',
              fields: [
                { name: 'highlightsHeading', label: 'Highlights Heading', type: 'text', defaultValue: 'Highlights' , localized: true  },
                {
          name: 'highlights',
          type: 'array',
          fields: [{ name: 'label', type: 'text', required: true , localized: true }],
        },
                {
          name: 'includesNote',
          type: 'text',
          defaultValue: 'Includes safety briefing, intercom headset, and flight gear.',
        },
                {
          name: 'gallery',
          type: 'array',
          fields: [{ name: 'image', type: 'upload', relationTo: 'media', required: true }],
        }
              ],
            },
            {
              label: '3. Request Form',
              fields: [
                { name: 'formHeading', label: 'Form Heading', type: 'text', localized: true  },
                { name: 'formSubtitle', label: 'Form Subtitle', type: 'textarea', defaultValue: 'Fill out your details and our team will confirm your flight schedule.', localized: true  },
                {
                  name: 'formFields',
                  type: 'array',
                  label: 'Form Fields (Add, Edit, Reorder, or Remove)',
                  fields: [
                    { name: 'label', type: 'text', required: true, localized: true },
                    {
                      name: 'fieldType',
                      type: 'select',
                      defaultValue: 'text',
                      options: [
                        { label: 'Text', value: 'text' },
                        { label: 'Phone', value: 'tel' },
                        { label: 'Email', value: 'email' },
                        { label: 'Date', value: 'date' },
                        { label: 'Select Dropdown', value: 'select' },
                        { label: 'Textarea', value: 'textarea' },
                      ],
                    },
                    { name: 'placeholder', type: 'text', localized: true },
                    { name: 'options', type: 'text', label: 'Dropdown Options (comma-separated)', localized: true },
                    { name: 'required', type: 'checkbox', defaultValue: true },
                  ],
                },
                { name: 'formSubmitText', label: 'Submit Button Text', type: 'text', defaultValue: 'Request Flight', localized: true  }
              ],
            },
            {
              label: '4. What to Bring & WhatsApp',
              fields: [
                { name: 'whatToBringHeading', label: 'What to Bring Heading', type: 'text', defaultValue: 'What to Bring' , localized: true  },
                {
          name: 'whatToBringItems',
          type: 'array',
          fields: [{ name: 'item', type: 'text', required: true , localized: true }],
        },
                { name: 'sameDayHeading', label: 'Same-Day Card Heading', type: 'text', defaultValue: 'Same-Day Flight?' , localized: true  },
                {
          name: 'sameDayText',
          type: 'textarea',
          defaultValue: 'Message our flight desk directly on WhatsApp for immediate availability.',
        },
                { name: 'sameDayBtnText', label: 'Same-Day WhatsApp Button Text', type: 'text', defaultValue: 'WhatsApp Us' , localized: true  }
              ],
            },
            {
              label: '5. Page Q&As & Related',
              fields: [
                faqField,
                { name: 'relatedHeading', label: 'Related Tours Heading', type: 'text', defaultValue: 'You Might Also Like' , localized: true  }
              ],
            },
            {
              label: '8. SEO',
              fields: [
                { name: 'seoTitle', label: 'Meta Title', type: 'text', localized: true },
                { name: 'seoDescription', label: 'Meta Description', type: 'textarea', localized: true },
                { name: 'seoKeywords', label: 'Meta Keywords', type: 'text', localized: true },
                { name: 'seoOgImage', label: 'Social Share Image (OG)', type: 'upload', relationTo: 'media' },
              ],
            }
          ],
        },
      ],
    },
  ],
  globals: [
    {
      slug: 'navbar',
      label: 'Navbar',
      access: { read: () => true },
      admin: { group: 'Website Pages' },
      fields: [
        { name: 'logo', label: 'Site Logo', type: 'upload', relationTo: 'media'  },
        { name: 'brandName', label: 'Brand Name', type: 'text', defaultValue: 'SkyRiders', localized: true  },
        { name: 'navHomeLabel', label: 'Home Link Text', type: 'text', defaultValue: 'Home', localized: true  },
        { name: 'navLocationsLabel', label: 'Locations Dropdown Text', type: 'text', defaultValue: 'Locations', localized: true  },
        { name: 'navAboutLabel', label: 'About Us Link Text', type: 'text', defaultValue: 'About Us', localized: true  },
        { name: 'navFaqLabel', label: 'FAQ Link Text', type: 'text', defaultValue: 'FAQ', localized: true  },
        { name: 'navContactLabel', label: 'Contact Button Text', type: 'text', defaultValue: 'Contact Us', localized: true  },
        { name: 'mobileCancelLabel', label: 'Mobile Menu Cancel Text', type: 'text', defaultValue: 'Cancel', localized: true  },
        { name: 'whatsappUrl', label: 'WhatsApp Link / URL', type: 'text', defaultValue: '#contact'  },
      ],
    },
    {
      slug: 'faq-chrome',
      label: 'FAQ Section',
      access: { read: () => true },
      admin: { group: 'Website Pages' },
      fields: [
        { name: 'faqEyebrow', label: 'Small Eyebrow Label', type: 'text', defaultValue: 'BEFORE YOU FLY', localized: true  },
        { name: 'faqHeading', label: 'Section Heading', type: 'text', defaultValue: 'Frequently Asked Questions', localized: true  },
        { name: 'faqSubtitle', label: 'Section Subtitle', type: 'text', defaultValue: 'Everything you need to know before your flight.', localized: true  },
        { name: 'faqCardHeading', label: 'WhatsApp Card Heading', type: 'text', defaultValue: 'Still have questions?', localized: true  },
        { name: 'faqCardText', label: 'WhatsApp Card Description', type: 'text', defaultValue: 'Message our flight desk directly on WhatsApp.', localized: true  },
        { name: 'faqCardBtnText', label: 'WhatsApp Card Button Text', type: 'text', defaultValue: 'WhatsApp Us', localized: true  },
      ],
    },
    {
      slug: 'footer',
      label: 'Footer',
      access: { read: () => true },
      admin: { group: 'Website Pages' },
      fields: [
        { name: 'footerHeading', label: 'Footer Tagline', type: 'text', defaultValue: 'Discover Costa Rica from above.', localized: true  },
        {
          name: 'footerDescription',
          type: 'textarea',
          defaultValue: 'Open-cockpit ultralight flights over Arenal Volcano & Manuel Antonio since 2001.',
          localized: true,
        },
        { name: 'footerToursHeading', label: 'Tours Column Heading', type: 'text', defaultValue: 'Tours', localized: true  },
        { name: 'footerLocationsHeading', label: 'Locations Column Heading', type: 'text', defaultValue: 'Locations', localized: true  },
        { name: 'footerCompanyHeading', label: 'Company Column Heading', type: 'text', defaultValue: 'Company', localized: true  },
        { name: 'footerContactHeading', label: 'Contact Column Heading', type: 'text', defaultValue: 'Contact', localized: true  },
        { name: 'footerReviewsLabel', label: 'Reviews Link Text', type: 'text', defaultValue: 'Reviews', localized: true  },
        { name: 'contactPhone', label: 'Phone Number', type: 'text', defaultValue: '+506 0000 0000'  },
        { name: 'contactEmail', label: 'Email Address', type: 'text', defaultValue: 'info@skyriders.cr'  },
        { name: 'contactAddress', label: 'Airport / Base Address', type: 'text', defaultValue: 'La Fortuna Airport (MRAN)', localized: true  },
        { name: 'copyrightText', label: 'Copyright Notice', type: 'text', defaultValue: '© 2026 SkyRiders Costa Rica. All rights reserved.', localized: true  },
        { name: 'privacyLabel', label: 'Privacy Policy Link Text', type: 'text', defaultValue: 'Privacy Policy', localized: true  },
        { name: 'termsLabel', label: 'Terms & Conditions Link Text', type: 'text', defaultValue: 'Terms & Conditions', localized: true  },
        { name: 'safetyLabel', label: 'Safety Policy Link Text', type: 'text', defaultValue: 'Safety Policy', localized: true  },
      ],
    },
    {
      slug: 'home',
      label: 'Homepage',
      access: { read: () => true },
      admin: {
        group: 'Website Pages',
        livePreview: {
          url: ({ locale }) => `/?lang=${locale?.code || 'en'}`,
        },
      },
      fields: [
        {
          type: 'tabs',
          tabs: [
            {
              label: '1. Hero',
              fields: [
                // Section 1: Hero
        { name: 'heroTitle', label: 'Main Hero Heading', type: 'text', defaultValue: 'Fly Above Costa Rica.' , localized: true  },
                { name: 'heroImage', label: 'Hero Background Photo', type: 'upload', relationTo: 'media'  },
                { name: 'heroPrimaryBtnText', label: 'Primary Button Text', type: 'text', defaultValue: 'Book a Flight' , localized: true  },
                { name: 'heroWhatsappBtnText', label: 'WhatsApp Button Text', type: 'text', defaultValue: 'WhatsApp Us' , localized: true  },
                { name: 'heroBookTourBtnText', label: 'Search Bar Button Text', type: 'text', defaultValue: 'Book Tour' , localized: true  }
              ],
            },
            {
              label: '2. Locations',
              fields: [
                // Section 2: Locations
        { name: 'locationsEyebrow', label: 'Small Eyebrow Label', type: 'text', defaultValue: 'Scenic Flights' , localized: true  },
                { name: 'locationsHeading', label: 'Section Heading', type: 'text', defaultValue: 'Choose Your Location' , localized: true  },
                { name: 'locationCardTopBadge', label: 'Card Top Badge Text', type: 'text', defaultValue: 'BOOK A FLIGHT' , localized: true  },
                { name: 'locationCardCtaText', label: 'Card Bottom Link Text', type: 'text', defaultValue: 'VIEW' , localized: true  }
              ],
            },
            {
              label: '3. Experience',
              fields: [
                // Section 3: More Than a Flight
        { name: 'experienceBgImage', label: 'Section Background Photo', type: 'upload', relationTo: 'media'  },
                { name: 'experienceEyebrow', label: 'Small Eyebrow Label', type: 'text', defaultValue: 'THE SKY RIDERS EXPERIENCE' , localized: true  },
                { name: 'experienceHeading', label: 'Section Heading', type: 'text', defaultValue: 'More Than a Flight.' , localized: true  },
                {
          name: 'experienceSubtitle',
          type: 'textarea',
          localized: true,
          defaultValue: "Open-cockpit ultralight flights over Costa Rica's most iconic landscapes.",
        },
                {
          name: 'experienceCards',
          type: 'array',
          fields: [
            { name: 'title', label: 'Page Title', type: 'text', required: true , localized: true  },
            { name: 'description', label: 'Description', type: 'textarea', required: true , localized: true  },
          ],
        }
              ],
            },
            {
              label: '4. Stats',
              fields: [
                // Section 4: Stats
        { name: 'statsHeading', label: 'Section Heading', type: 'text', defaultValue: 'Sky Riders in Numbers' , localized: true  },
                {
          name: 'stats',
          type: 'array',
          fields: [
            { name: 'value', type: 'text', required: true , localized: true },
            { name: 'label', type: 'text', required: true , localized: true },
          ],
        }
              ],
            },
            {
              label: '5. Reviews',
              fields: [
                // Section 5: Reviews
        { name: 'reviewsEyebrow', label: 'Small Eyebrow Label', type: 'text', defaultValue: 'REAL PEOPLE. REAL EXPERIENCES.' , localized: true  },
                { name: 'reviewsHeading', label: 'Section Heading', type: 'text', defaultValue: 'Don’t Just Take Our Word for It.' , localized: true  },
                { name: 'reviewQuote', label: 'Featured Guest Quote', type: 'textarea' , localized: true  },
                { name: 'reviewAuthor', label: 'Guest Name', type: 'text' , localized: true  },
                { name: 'reviewFlightLabel', label: 'Flight Taken', type: 'text' , localized: true  },
                { name: 'reviewAvatar', label: 'Guest Avatar Photo', type: 'upload', relationTo: 'media'  },
                { name: 'reviewPhotoCardImage', label: 'Middle Photo Card Image', type: 'upload', relationTo: 'media'  },
                { name: 'reviewPhotoCardBtnText', label: 'Middle Photo Card Button Text', type: 'text', defaultValue: 'Real Guests, Real Views' , localized: true  },
                { name: 'reviewScoreTitle', label: 'Rating Score (e.g. 4.9 ★)', type: 'text', defaultValue: '4.9 ★' , localized: true  },
                { name: 'reviewScoreSubtitle', label: 'Rating Source (e.g. Google Reviews)', type: 'text', defaultValue: 'Google Reviews' , localized: true  },
                { name: 'reviewScoreDescription', label: 'Rating Description', type: 'textarea' , localized: true  },
                { name: 'reviewsBottomBtnText', label: 'Bottom Reviews Button Text', type: 'text', defaultValue: 'Google Reviews' , localized: true  }
              ],
            },
            {
              label: '6. Gallery',
              fields: [
                // Section 6: Gallery
        { name: 'galleryEyebrow', label: 'Small Eyebrow Label', type: 'text', defaultValue: 'A GLIMPSE FROM ABOVE' , localized: true  },
                { name: 'galleryHeading', label: 'Section Heading', type: 'text', defaultValue: 'This Could Be Your View.' , localized: true  },
                {
          name: 'gallerySubtitle',
          type: 'textarea',
          defaultValue: 'No windows. No crowds. Just you, the open sky and Costa Rica below.',
        },
                {
          name: 'galleryImages',
          type: 'array',
          fields: [{ name: 'image', type: 'upload', relationTo: 'media', required: true }],
        }
              ],
            },
            {
              label: '7. Our Story',
              fields: [
                // Section 7: Our Story
        { name: 'storyEyebrow', label: 'Small Eyebrow Label', type: 'text', defaultValue: 'OUR STORY' , localized: true  },
                { name: 'storyHeading', label: 'Section Heading', type: 'text', defaultValue: 'Flying Is in Our Nature.' , localized: true  },
                { name: 'storyLeft', label: 'Left Column Paragraph', type: 'textarea' , localized: true  },
                { name: 'storyRight', label: 'Right Column Paragraph', type: 'textarea' , localized: true  },
                { name: 'storyStatHeading', label: 'Highlight Year / Stat', type: 'text', defaultValue: 'Since 2001' , localized: true  },
                { name: 'storyStatLabel', label: 'Highlight Stat Caption', type: 'text', defaultValue: 'Sharing our passion for flight.' , localized: true  }
              ],
            },
            {
              label: '8. Meet The Team',
              fields: [
                // Section 8: Meet The Team
        { name: 'teamEyebrow', label: 'Small Eyebrow Label', type: 'text', defaultValue: 'MEET THE TEAM' , localized: true  },
                { name: 'teamHeading', label: 'Section Heading', type: 'text', defaultValue: 'The People Behind Sky Riders.' , localized: true  },
                {
          name: 'teamSubtitle',
          type: 'textarea',
          localized: true,
          defaultValue: 'Licensed pilots and dedicated ground crew committed to your safety and experience.',
        },
                {
          name: 'teamMembers',
          type: 'array',
          fields: [
            { name: 'name', type: 'text', required: true , localized: true },
            { name: 'role', type: 'text', required: true , localized: true },
            { name: 'photo', type: 'upload', relationTo: 'media', required: true },
          ],
        }
              ],
            },
            {
              label: '9. Our Fleet',
              fields: [
                // Section 9: Our Fleet
        { name: 'fleetEyebrow', label: 'Small Eyebrow Label', type: 'text', defaultValue: 'ABOUT THE AIRCRAFT' , localized: true  },
                { name: 'fleetHeading', label: 'Section Heading', type: 'text', defaultValue: 'Our Fleet.' , localized: true  },
                {
          name: 'fleetSubtitle',
          type: 'textarea',
          defaultValue: 'Maintained to strict aviation standards for open-cockpit scenic flights.',
        },
                {
          name: 'fleetAircraft',
          type: 'array',
          fields: [
            { name: 'name', type: 'text', required: true , localized: true },
            { name: 'badge', type: 'text', required: true , localized: true },
            { name: 'description', label: 'Description', type: 'textarea', required: true , localized: true  },
            { name: 'image', type: 'upload', relationTo: 'media', required: true },
          ],
        }
              ],
            },
            {
              label: '10. Page Q&As',
              fields: [
                faqField,
              ],
            },
            {
              label: '11. Final CTA',
              fields: [
                // Section 11: Final CTA
        { name: 'ctaBgImage', label: 'Banner Background Photo', type: 'upload', relationTo: 'media'  },
                { name: 'ctaHeading', label: 'Banner Heading', type: 'text', defaultValue: 'Ready to Take Flight?' , localized: true  },
                {
          name: 'ctaSubtitle',
          type: 'textarea',
          localized: true,
          defaultValue: 'Your next Costa Rican adventure starts in the sky.',
        },
                { name: 'ctaPrimaryBtnText', label: 'Primary Button Text', type: 'text', defaultValue: 'Book a Flight' , localized: true  },
                { name: 'ctaWhatsappBtnText', label: 'WhatsApp Button Text', type: 'text', defaultValue: 'WhatsApp Us' , localized: true  }
              ],
            },
            {
              label: '12. SEO',
              fields: [
                { name: 'seoTitle', label: 'Meta Title', type: 'text', localized: true },
                { name: 'seoDescription', label: 'Meta Description', type: 'textarea', localized: true },
                { name: 'seoKeywords', label: 'Meta Keywords', type: 'text', localized: true },
                { name: 'seoOgImage', label: 'Social Share Image (OG)', type: 'upload', relationTo: 'media' },
              ],
            }
          ],
        },
      ],
    },
  ],
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET || 'skyriders-dev-secret-2026',
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
  db: sqliteAdapter({
    client: {
      url: 'file:./skyriders.db',
    },
  }),
  sharp,
})
