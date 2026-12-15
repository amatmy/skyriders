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
  fields: [
    { name: 'question', type: 'text' as const, required: true },
    { name: 'answer', type: 'textarea' as const, required: true },
  ],
}

export default buildConfig({
  admin: {
    user: 'users',
  },
  cors: ['http://192.168.100.101:8081', 'http://localhost:8081', 'https://amatmy.github.io'],
  collections: [
    {
      slug: 'users',
      auth: true,
      fields: [],
    },
    {
      slug: 'media',
      upload: true,
      access: { read: () => true },
      fields: [{ name: 'alt', type: 'text' }],
    },
    {
      slug: 'locations',
      access: { read: () => true },
      admin: { useAsTitle: 'title' },
      fields: [
        { name: 'title', type: 'text', required: true },
        { name: 'slug', type: 'text', required: true, unique: true },
        { name: 'subtitle', type: 'text' },
        { name: 'durationRange', type: 'text', defaultValue: '10–60 min' },
        { name: 'airport', type: 'text', defaultValue: 'La Fortuna Airport (MRAN)' },
        { name: 'description', type: 'textarea' },
        { name: 'heroImage', type: 'upload', relationTo: 'media' },
        faqField,
      ],
    },
    {
      slug: 'tours',
      access: { read: () => true },
      admin: { useAsTitle: 'title' },
      fields: [
        { name: 'title', type: 'text', required: true },
        { name: 'slug', type: 'text', required: true, unique: true },
        { name: 'location', type: 'relationship', relationTo: 'locations', required: true },
        { name: 'price', type: 'number', required: true },
        { name: 'duration', type: 'text', required: true },
        { name: 'airport', type: 'text', defaultValue: 'La Fortuna Airport (MRAN)' },
        { name: 'tagline', type: 'text' },
        { name: 'description', type: 'textarea' },
        {
          name: 'highlights',
          type: 'array',
          fields: [{ name: 'label', type: 'text', required: true }],
        },
        {
          name: 'gallery',
          type: 'array',
          fields: [{ name: 'image', type: 'upload', relationTo: 'media', required: true }],
        },
        faqField,
      ],
    },
  ],
  globals: [
    {
      slug: 'home',
      access: { read: () => true },
      fields: [
        { name: 'heroTitle', type: 'text', defaultValue: 'Fly Above Costa Rica.' },
        { name: 'heroImage', type: 'upload', relationTo: 'media' },
        { name: 'storyHeading', type: 'text', defaultValue: 'Flying Is in Our Nature.' },
        { name: 'storyLeft', type: 'textarea' },
        { name: 'storyRight', type: 'textarea' },
        faqField,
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
