import fs from 'node:fs'
import path from 'node:path'

const footerPath = path.resolve(__dirname, '../../src/components/Footer.tsx')

describe('Footer v2 component contract', () => {
  const src = fs.readFileSync(footerPath, 'utf8')

  test('marks footer as v2', () => {
    expect(src).toContain('data-version="v2"')
  })

  test('uses 2-tier layout with dedicated tours directory tier', () => {
    expect(src).toContain('data-footer-tier="top"')
    expect(src).toContain('data-footer-tier="tours"')
  })

  test('keeps Locations, Company, and Contact columns in Tier 1', () => {
    expect(src).toContain('footerLocationsHeading')
    expect(src).toContain('footerCompanyHeading')
    expect(src).toContain('footerContactHeading')
  })

  test('groups tours by location using a responsive 2-column sub-grid', () => {
    expect(src).toContain('grid-cols-1 lg:grid-cols-2')
    expect(src).toContain('grid-cols-1 sm:grid-cols-2')
  })
})
