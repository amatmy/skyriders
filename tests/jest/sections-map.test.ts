import {
  HOME_SECTIONS_MAP,
  LOCATION_SECTIONS_MAP,
  TOUR_SECTIONS_MAP,
} from '../../src/types/page-sections-map'

const BASE_URL = process.env.BASE_URL || 'http://127.0.0.1:3000'

const MEDIA_KEYS = new Set([
  'heroImage',
  'experienceBgImage',
  'reviewAvatar',
  'reviewPhotoCardImage',
  'galleryImages',
  'storyImage',
  'ctaBgImage',
  'seoOgImage',
  'gallery',
  'reviewRole',
  'storyBody',
  'faqs',
])

function isNonBlank(val: unknown): boolean {
  if (typeof val === 'string') return val.trim().length > 0
  if (typeof val === 'number') return Number.isFinite(val)
  if (Array.isArray(val)) return val.length > 0
  return val !== null && val !== undefined
}

describe('page-sections-map.ts contract', () => {
  for (const [name, map] of [
    ['HOME_SECTIONS_MAP', HOME_SECTIONS_MAP],
    ['LOCATION_SECTIONS_MAP', LOCATION_SECTIONS_MAP],
    ['TOUR_SECTIONS_MAP', TOUR_SECTIONS_MAP],
  ] as const) {
    test(`${name} has valid non-empty CSS selectors for every section & field`, () => {
      const invalid: string[] = []
      for (const [section, fields] of Object.entries(map)) {
        for (const [field, selector] of Object.entries(fields as Record<string, string>)) {
          if (typeof selector !== 'string' || selector.trim().length === 0) {
            invalid.push(`${section}.${field}`)
          }
        }
      }
      expect(invalid).toEqual([])
    })
  }
})

describe('Payload API non-blank text integrity (EN & ES)', () => {
  for (const locale of ['en', 'es'] as const) {
    test(`home global (${locale}) has non-blank values for mapped text fields`, async () => {
      const res = await fetch(`${BASE_URL}/api/globals/home?locale=${locale}&depth=0`)
      expect(res.ok).toBe(true)
      const data = await res.json()
      const empty: string[] = []
      for (const [section, fields] of Object.entries(HOME_SECTIONS_MAP)) {
        for (const field of Object.keys(fields)) {
          if (MEDIA_KEYS.has(field)) continue
          if (!isNonBlank(data[field])) empty.push(`${section}.${field}`)
        }
      }
      expect(empty).toEqual([])
    })

    test(`locations (${locale}) have non-blank values for mapped text fields and daySteps`, async () => {
      const res = await fetch(`${BASE_URL}/api/locations?locale=${locale}&depth=0&limit=50`)
      expect(res.ok).toBe(true)
      const { docs } = await res.json()
      expect(docs.length).toBeGreaterThan(0)
      const empty: string[] = []
      for (const doc of docs) {
        for (const [section, fields] of Object.entries(LOCATION_SECTIONS_MAP)) {
          for (const field of Object.keys(fields)) {
            if (MEDIA_KEYS.has(field)) continue
            if (!isNonBlank(doc[field])) empty.push(`${doc.slug}:${section}.${field}`)
          }
        }
        if (Array.isArray(doc.daySteps)) {
          doc.daySteps.forEach((step: Record<string, unknown>, i: number) => {
            if (!isNonBlank(step.title)) empty.push(`${doc.slug}:daySteps[${i}].title`)
            if (!isNonBlank(step.description)) empty.push(`${doc.slug}:daySteps[${i}].description`)
          })
        }
      }
      expect(empty).toEqual([])
    })
  }
})
