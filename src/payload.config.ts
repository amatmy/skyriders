import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { buildConfig } from 'payload'
import { sqliteAdapter } from '@payloadcms/db-sqlite'
import { lexicalEditor } from '@payloadcms/richtext-lexical'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

export default buildConfig({
  secret: process.env.PAYLOAD_SECRET || 'skyriders-local-dev-secret-change-me',
  editor: lexicalEditor(),
  db: sqliteAdapter({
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
        {
          name: 'faqs',
          type: 'array',
          localized: true,
          fields: [
            { name: 'question', type: 'text', required: true },
            { name: 'answer', type: 'textarea', required: true },
          ],
        },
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
        { name: 'heroHeading', type: 'text', localized: true },
        { name: 'heroSubheading', type: 'textarea', localized: true },
        {
          name: 'faqs',
          type: 'array',
          localized: true,
          fields: [
            { name: 'question', type: 'text', required: true },
            { name: 'answer', type: 'textarea', required: true },
          ],
        },
      ],
    },
  ],
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
})
