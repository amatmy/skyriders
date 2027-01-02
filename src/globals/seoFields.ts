import type { Field } from 'payload'

export const seoFields: Field = {
  name: 'seo',
  label: 'SEO & Metadata',
  type: 'group',
  fields: [
    {
      name: 'metaTitle',
      label: 'Meta Title',
      type: 'text',
      localized: true,
    },
    {
      name: 'metaDescription',
      label: 'Meta Description',
      type: 'textarea',
      localized: true,
    },
    {
      name: 'canonicalUrl',
      label: 'Canonical URL (override)',
      type: 'text',
    },
    {
      name: 'ogImage',
      label: 'Social / OG Image (with ALT text)',
      type: 'upload',
      relationTo: 'media',
    },
    {
      name: 'noIndex',
      label: 'Hide from search engines (noindex)',
      type: 'checkbox',
      defaultValue: false,
    },
  ],
}

export const seoSettingsFields: Field[] = [
  {
    name: 'siteBaseUrl',
    label: 'Site Base URL',
    type: 'text',
    defaultValue: 'https://skyriders.cr',
  },
  {
    name: 'locationUrlPattern',
    label: 'Location URL Pattern',
    type: 'text',
    defaultValue: '/locations/{slug}',
    admin: { description: 'Use {slug} as a placeholder.' },
  },
  {
    name: 'tourUrlPattern',
    label: 'Tour URL Pattern',
    type: 'text',
    defaultValue: '/tours/{location}/{slug}',
    admin: { description: 'Use {location} and {slug} as placeholders.' },
  },
  {
    name: 'trailingSlash',
    label: 'Add trailing slash to URLs',
    type: 'checkbox',
    defaultValue: false,
  },
  {
    name: 'defaultMetaTitle',
    label: 'Default Meta Title',
    type: 'text',
    localized: true,
    defaultValue: 'SkyRiders — Open-Cockpit Ultralight Flight Tours in Costa Rica',
  },
  {
    name: 'defaultMetaDescription',
    label: 'Default Meta Description',
    type: 'textarea',
    localized: true,
    defaultValue: 'Fly above Arenal Volcano, La Fortuna, and Manuel Antonio with DGAC-certified pilots.',
  },
  {
    name: 'defaultOgImage',
    label: 'Default OG Image (with ALT text)',
    type: 'upload',
    relationTo: 'media',
  },
]
