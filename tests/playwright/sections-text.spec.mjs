import test from 'node:test'
import assert from 'node:assert/strict'
import { chromium } from 'playwright'
import {
  HOME_SECTIONS_MAP,
  LOCATION_SECTIONS_MAP,
  TOUR_SECTIONS_MAP,
} from '../../src/types/page-sections-map.ts'

const BASE_URL = process.env.BASE_URL || 'http://127.0.0.1:3000'

const SKIP_KEYS = new Set([
  'heroImage',
  'experienceBgImage',
  'reviewAvatar',
  'reviewPhotoCardImage',
  'galleryImages',
  'storyImage',
  'ctaBgImage',
  'seoOgImage',
  'slug',
  'gallery',
  'location',
])

function flatten(map) {
  const out = []
  for (const [section, fields] of Object.entries(map)) {
    for (const [key, sel] of Object.entries(fields)) {
      if (SKIP_KEYS.has(key)) continue
      out.push([`${section}.${key}`, sel])
    }
  }
  return out
}

function isAllCapsText(str) {
  const letters = str.replace(/[^A-Za-zÁÉÍÓÚÜÑáéíóúüñ]/g, '')
  return letters.length >= 4 && str === str.toUpperCase()
}

async function auditPage(page, label, map) {
  const missing = []
  const allCaps = []
  for (const [key, sel] of flatten(map)) {
    const loc = page.locator(sel)
    const count = await loc.count()
    if (count === 0) {
      missing.push(`${key} [MISSING] (${sel})`)
      continue
    }
    const isMeta = sel.includes('meta[')
    const val = isMeta
      ? ((await loc.first().getAttribute('content')) || '').trim()
      : (await loc.allTextContents()).join(' ').trim()
    if (!val) {
      missing.push(`${key} [BLANK] (${sel})`)
    } else if (isAllCapsText(val)) {
      allCaps.push(`${key} [ALL CAPS] "${val.slice(0, 60)}" (${sel})`)
    }
  }
  const issues = [...missing, ...allCaps]
  assert.equal(issues.length, 0, `[${label}] Issues (${issues.length}):\n- ${issues.join('\n- ')}`)
}

test('Playwright audit: Home (EN & ES) from HOME_SECTIONS_MAP', async () => {
  const browser = await chromium.launch()
  try {
    const page = await browser.newPage()
    for (const lang of ['en', 'es']) {
      await page.goto(`${BASE_URL}/?lang=${lang}`, { waitUntil: 'networkidle' })
      await auditPage(page, `home:${lang}`, HOME_SECTIONS_MAP)
    }
  } finally {
    await browser.close()
  }
})

test('Playwright audit: Locations (EN & ES) from LOCATION_SECTIONS_MAP', async () => {
  const browser = await chromium.launch()
  try {
    const page = await browser.newPage()
    for (const slug of ['la-fortuna-arenal', 'quepos-manuel-antonio']) {
      for (const lang of ['en', 'es']) {
        await page.goto(`${BASE_URL}/locations/${slug}?lang=${lang}`, { waitUntil: 'networkidle' })
        await auditPage(page, `location:${slug}:${lang}`, LOCATION_SECTIONS_MAP)
      }
    }
  } finally {
    await browser.close()
  }
})

test('Playwright audit: Tour (EN & ES) from TOUR_SECTIONS_MAP', async () => {
  const browser = await chromium.launch()
  try {
    const page = await browser.newPage()
    for (const lang of ['en', 'es']) {
      await page.goto(`${BASE_URL}/tours/la-fortuna-10-min-el-tanque-intro?lang=${lang}`, { waitUntil: 'networkidle' })
      await auditPage(page, `tour:${lang}`, TOUR_SECTIONS_MAP)
    }
  } finally {
    await browser.close()
  }
})
