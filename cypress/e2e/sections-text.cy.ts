import {
  HOME_SECTIONS_MAP,
  LOCATION_SECTIONS_MAP,
  TOUR_SECTIONS_MAP,
} from '../../src/types/page-sections-map'

const SKIP_KEYS = new Set([
  'heroImage',
  'experienceBgImage',
  'reviewAvatar',
  'reviewPhotoCardImage',
  'galleryImages',
  'storyImage',
  'ctaBgImage',
  'seoOgImage',
  'seoKeywords',
  'slug',
  'gallery',
  'location',
])

function flattenTextSelectors(map: Record<string, Record<string, string>>): Array<[string, string]> {
  const out: Array<[string, string]> = []
  for (const [section, fields] of Object.entries(map)) {
    for (const [key, sel] of Object.entries(fields)) {
      if (SKIP_KEYS.has(key)) continue
      out.push([`${section}.${key}`, sel])
    }
  }
  return out
}

function assertNonBlankDom(label: string, pairs: Array<[string, string]>) {
  cy.document().then((doc) => {
    const missing: string[] = []
    for (const [key, sel] of pairs) {
      const els = doc.querySelectorAll(sel)
      if (els.length === 0) {
        missing.push(`${key} [MISSING] (${sel})`)
        continue
      }
      const isMeta = sel.includes('meta[')
      const text = isMeta
        ? (els[0].getAttribute('content') || '').trim()
        : Array.from(els)
            .map((el) => (el.textContent || '').trim())
            .join(' ')
            .trim()
      if (!text) missing.push(`${key} [BLANK] (${sel})`)
    }
    expect(missing, `[${label}] Missing or blank selectors`).to.deep.equal([])
  })
}

describe('page-sections-map.ts DOM non-blank text checks (Cypress)', () => {
  for (const lang of ['en', 'es']) {
    it(`Home (${lang}) renders non-blank text for mapped selectors`, () => {
      cy.visit(`/?lang=${lang}`)
      assertNonBlankDom(`home:${lang}`, flattenTextSelectors(HOME_SECTIONS_MAP))
    })

    for (const slug of ['la-fortuna-arenal', 'quepos-manuel-antonio']) {
      it(`Location ${slug} (${lang}) renders non-blank text for mapped selectors`, () => {
        cy.visit(`/locations/${slug}?lang=${lang}`)
        assertNonBlankDom(`location:${slug}:${lang}`, flattenTextSelectors(LOCATION_SECTIONS_MAP))
      })
    }

    it(`Tour (${lang}) renders non-blank text for mapped selectors`, () => {
      cy.visit(`/tours/la-fortuna-10-min-el-tanque-intro?lang=${lang}`)
      assertNonBlankDom(`tour:${lang}`, flattenTextSelectors(TOUR_SECTIONS_MAP))
    })
  }
})
