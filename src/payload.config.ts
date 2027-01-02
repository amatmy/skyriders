import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { buildConfig } from 'payload'
import { sqliteAdapter } from '@payloadcms/db-sqlite'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import { homeFields } from './globals/homeFields'
import { locationFields } from './globals/locationFields'
import { tourFields } from './globals/tourFields'
import { seoFields, seoSettingsFields } from './globals/seoFields'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

export default buildConfig({
  secret: process.env.PAYLOAD_SECRET || 'skyriders-local-dev-secret-change-me',
  editor: lexicalEditor(),
  admin: {
    components: {
      afterNavLinks: ['/src/components/admin/BackupNavLink#BackupNavLink'],
    },
  },
  db: sqliteAdapter({
    push: false,
    client: {
      url: process.env.DATABASE_URI || `file:${path.resolve(dirname, '../skyriders.db')}`,
    },
  }),
  localization: {
    locales: ['en', 'es'],
    defaultLocale: 'en',
    fallback: true,
  },
  collections: [
    {
      slug: 'media',
      upload: { staticDir: path.resolve(dirname, '../media') },
      access: { read: () => true },
      fields: [{ name: 'alt', type: 'text', required: true, localized: true }],
    },
    {
      slug: 'locations',
      access: { read: () => true },
      admin: { useAsTitle: 'title' },
      fields: [
        { name: 'slug', type: 'text', required: true, unique: true },
        { name: 'title', type: 'text', required: true, localized: true },
        { name: 'eyebrow', type: 'text', localized: true },
        { name: 'heroDescription', type: 'textarea', localized: true },
        { name: 'heroImage', type: 'upload', relationTo: 'media' },
        { name: 'durationRange', type: 'text', localized: true },
        { name: 'airport', type: 'text', localized: true },
        {
          name: 'faqs',
          type: 'array',
          localized: true,
          fields: [
            { name: 'question', type: 'text', required: true },
            { name: 'answer', type: 'textarea', required: true },
          ],
        },
        {
          name: 'tours',
          label: 'Tours in This Location',
          type: 'join',
          collection: 'tours',
          on: 'location',
        },
        seoFields,
      ],
    },
    {
      slug: 'tours',
      access: { read: () => true },
      admin: { useAsTitle: 'title' },
      fields: [
        { name: 'slug', type: 'text', required: true, unique: true },
        { name: 'location', type: 'relationship', relationTo: 'locations', required: true },
        { name: 'title', type: 'text', required: true, localized: true },
        { name: 'duration', type: 'text', localized: true },
        { name: 'priceFrom', type: 'text', localized: true },
        { name: 'description', type: 'textarea', localized: true },
        { name: 'cardImage', label: 'Tour Card Image', type: 'upload', relationTo: 'media' },
        {
          name: 'pills',
          label: 'Feature Pills (e.g. Volcano, Crater Lake)',
          type: 'array',
          localized: true,
          fields: [{ name: 'label', type: 'text', required: true }],
        },
        {
          name: 'whatToBring',
          label: 'What to Bring (Add / Edit / Remove)',
          type: 'array',
          localized: true,
          fields: [{ name: 'item', type: 'text', required: true }],
        },
        {
          name: 'galleryImages',
          label: 'Gallery Images (Add / Edit / Remove)',
          type: 'array',
          fields: [
            { name: 'image', type: 'upload', relationTo: 'media', required: true },
            { name: 'caption', type: 'text', localized: true },
          ],
        },
        {
          name: 'highlights',
          label: 'Highlights (e.g. Arenal Volcano → Cerro Chato → Rainforest)',
          type: 'array',
          localized: true,
          fields: [{ name: 'label', type: 'text', required: true }],
        },
        {
          name: 'relatedTours',
          label: 'You Might Also Like (Tours)',
          type: 'relationship',
          relationTo: 'tours',
          hasMany: true,
        },
        {
          name: 'faqs',
          type: 'array',
          localized: true,
          fields: [
            { name: 'question', type: 'text', required: true },
            { name: 'answer', type: 'textarea', required: true },
          ],
        },
        seoFields,
      ],
    },
  ],
  globals: [
    {
      slug: 'site-settings',
      access: { read: () => true },
      fields: [
        { name: 'brandName', type: 'text', defaultValue: 'SkyRiders' },
        { name: 'phone', type: 'text', localized: true },
        { name: 'email', type: 'text' },
        { name: 'copyright', type: 'text', localized: true },
        {
          name: 'navItems',
          type: 'array',
          localized: true,
          fields: [
            { name: 'label', type: 'text', required: true },
            { name: 'href', type: 'text' },
            { name: 'isDropdown', type: 'checkbox', defaultValue: false },
          ],
        },
      ],
    },
    {
      slug: 'home',
      access: { read: () => true },
      fields: [
        {
          type: 'tabs',
          tabs: [
            ...((homeFields[0] as { tabs: Array<{ name?: string; label?: string; fields: unknown[] }> }).tabs).map((tab) => {
              if (tab.name === 'faq') {
                return {
                  ...tab,
                  fields: [
                    ...tab.fields,
                    {
                      name: 'faqItems',
                      label: 'FAQ Items (Add / Edit / Remove)',
                      type: 'array',
                      localized: true,
                      fields: [
                        { name: 'question', type: 'text', required: true },
                        { name: 'answer', type: 'textarea', required: true },
                      ],
                    },
                  ],
                }
              }
              if (tab.name === 'section_08') {
                return {
                  ...tab,
                  fields: [
                    ...tab.fields,
                    {
                      name: 'teamMembers',
                      label: 'Team Members (Add / Edit / Remove)',
                      type: 'array',
                      localized: true,
                      fields: [
                        { name: 'name', type: 'text', required: true },
                        { name: 'role', type: 'text', required: true },
                        { name: 'bio', type: 'textarea' },
                        { name: 'photo', type: 'upload', relationTo: 'media' },
                      ],
                    },
                  ],
                }
              }
              if (tab.name === 'section_06') {
                return {
                  ...tab,
                  fields: [
                    ...tab.fields,
                    {
                      name: 'galleryImages',
                      label: 'Gallery Images — A Glimpse From Above (Add / Edit / Remove)',
                      type: 'array',
                      fields: [
                        { name: 'image', type: 'upload', relationTo: 'media', required: true },
                        { name: 'caption', type: 'text', localized: true },
                      ],
                    },
                  ],
                }
              }
              if (tab.name === 'locations') {
                return {
                  ...tab,
                  fields: [
                    ...tab.fields,
                    {
                      name: 'youMightLikeCards',
                      label: 'You Might Like Cards (Add / Edit / Remove)',
                      type: 'array',
                      localized: true,
                      fields: [
                        { name: 'title', type: 'text', required: true },
                        { name: 'subtitle', type: 'text' },
                        { name: 'href', type: 'text', required: true },
                        { name: 'image', type: 'upload', relationTo: 'media' },
                      ],
                    },
                  ],
                }
              }
              if (tab.name === 'section_04') {
                return {
                  ...tab,
                  fields: [
                    ...tab.fields,
                    {
                      name: 'stats',
                      label: 'Stats Items (Add / Edit / Remove)',
                      type: 'array',
                      localized: true,
                      fields: [
                        { name: 'value', type: 'text', required: true },
                        { name: 'label', type: 'text', required: true },
                      ],
                    },
                  ],
                }
              }
              if (tab.name === 'fleet-section') {
                return {
                  ...tab,
                  fields: [
                    ...tab.fields,
                    {
                      name: 'aircraft',
                      label: 'Fleet Aircraft Cards (Add / Edit / Remove)',
                      type: 'array',
                      localized: true,
                      admin: { initCollapsed: true },
                      fields: [
                        { name: 'title', type: 'text', required: true },
                        { name: 'meta', label: 'Count & Type', type: 'text', required: true },
                        { name: 'description', type: 'textarea', required: true },
                        { name: 'image', label: 'Aircraft Image', type: 'upload', relationTo: 'media' },
                      ],
                    },
                  ],
                }
              }
              if (tab.name === 'first-section') {
                return {
                  ...tab,
                  fields: [
                    ...tab.fields,
                    { name: 'heroPoster', label: 'Hero Background / Video Poster Image', type: 'upload', relationTo: 'media' },
                  ],
                }
              }
              if (tab.name === 'third-section') {
                return {
                  ...tab,
                  fields: [
                    ...tab.fields,
                    { name: 'bannerImage', label: 'Section Background Banner Image', type: 'upload', relationTo: 'media' },
                    {
                      name: 'cards',
                      label: 'Experience Cards (Add / Edit / Remove)',
                      type: 'array',
                      localized: true,
                      fields: [
                        { name: 'title', type: 'text', required: true },
                        { name: 'description', type: 'textarea', required: true },
                        {
                          name: 'icon',
                          label: 'Google Material Icon Name (e.g. air, verified_user, timer, flight_takeoff, landscape)',
                          type: 'text',
                          defaultValue: 'air',
                        },
                      ],
                    },
                  ],
                }
              }
              if (tab.name === 'about') {
                return {
                  ...tab,
                  fields: [
                    ...tab.fields,
                    { name: 'storyImage', label: 'Our Story Image', type: 'upload', relationTo: 'media' },
                  ],
                }
              }
              if (tab.name === 'section_11') {
                return {
                  ...tab,
                  fields: [
                    ...tab.fields,
                    { name: 'ctaBannerImage', label: 'Final CTA Banner Image', type: 'upload', relationTo: 'media' },
                  ],
                }
              }
              if (tab.name === 'section_05') {
                return {
                  ...tab,
                  fields: [
                    ...tab.fields,
                    {
                      name: 'reviews',
                      label: 'Reviews Items (Add / Edit / Remove — auto-rotates content)',
                      type: 'array',
                      localized: true,
                      fields: [
                        { name: 'quote', type: 'textarea', required: true },
                        { name: 'author', type: 'text', required: true },
                        { name: 'flightLabel', type: 'text' },
                        { name: 'avatarUrl', type: 'text' },
                        { name: 'avatarAlt', label: 'Avatar ALT Text', type: 'text' },
                        { name: 'photoUrl', type: 'text' },
                        { name: 'photoAlt', label: 'Photo ALT Text', type: 'text' },
                        { name: 'buttonLabel', type: 'text' },
                        { name: 'stars', type: 'number', min: 1, max: 5, defaultValue: 5 },
                        { name: 'rating', type: 'text' },
                        { name: 'ratingSource', type: 'text' },
                        { name: 'ratingNote', type: 'textarea' },
                      ],
                    },
                  ],
                }
              }
              return tab
            }),
            {
              label: 'SEO',
              fields: [seoFields],
            },
          ],
        } as any,
      ],
    },
    {
      slug: 'location',
      access: { read: () => true },
      fields: [
        {
          type: 'tabs',
          tabs: [
            ...((locationFields[0] as { tabs: Array<{ name?: string; label?: string; fields: unknown[] }> }).tabs).map((tab) => {
              if (tab.name === 'first-section') {
                return {
                  ...tab,
                  fields: [
                    ...tab.fields,
                    { name: 'heroImage', label: 'Hero Background Image', type: 'upload', relationTo: 'media' },
                  ],
                }
              }
              if (tab.name === 'section_03') {
                return {
                  ...tab,
                  fields: [
                    ...tab.fields,
                    {
                      name: 'steps',
                      label: 'How It Works Cards (Add / Edit / Remove)',
                      type: 'array',
                      localized: true,
                      fields: [
                        { name: 'number', label: 'Step Number (e.g. 01)', type: 'text', required: true },
                        { name: 'title', type: 'text', required: true },
                        { name: 'description', type: 'textarea', required: true },
                      ],
                    },
                  ],
                }
              }
              if (tab.name === 'faq') {
                return {
                  ...tab,
                  fields: [
                    ...tab.fields,
                    {
                      name: 'faqItems',
                      label: 'FAQ Items (Add / Edit / Remove)',
                      type: 'array',
                      localized: true,
                      fields: [
                        { name: 'question', type: 'text', required: true },
                        { name: 'answer', type: 'textarea', required: true },
                      ],
                    },
                  ],
                }
              }
              if (tab.name === 'section_05') {
                return {
                  ...tab,
                  fields: [
                    ...tab.fields,
                    { name: 'ctaBannerImage', label: 'Final CTA Banner Image', type: 'upload', relationTo: 'media' },
                  ],
                }
              }
              return tab
            }),
            { label: 'SEO', fields: [seoFields] },
          ],
        } as any,
      ],
    },
    {
      slug: 'tour',
      access: { read: () => true },
      fields: [
        {
          type: 'tabs',
          tabs: [
            ...((tourFields[0] as { tabs: unknown[] }).tabs as Array<Record<string, unknown>>),
            { label: 'SEO', fields: [seoFields] },
          ],
        } as any,
      ],
    },
    {
      slug: 'seo-settings',
      label: 'SEO & URL Settings',
      access: { read: () => true },
      fields: seoSettingsFields,
    },
  ],
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
})
