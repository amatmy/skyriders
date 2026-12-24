import test from 'node:test'
import assert from 'node:assert/strict'
import { chromium } from 'playwright'

const BASE_URL = process.env.BASE_URL || 'http://127.0.0.1:3000'

test('Playwright: Footer v2 2-tier layout renders Locations and grouped Tours', async () => {
  const browser = await chromium.launch()
  try {
    const page = await browser.newPage()
    await page.goto(`${BASE_URL}/`, { waitUntil: 'networkidle' })
    assert.equal(await page.locator('footer[data-version="v2"]').count(), 1, 'Expected footer[data-version="v2"]')
    assert.equal(await page.locator('footer [data-footer-tier="top"]').count(), 1, 'Expected top tier')
    assert.equal(await page.locator('footer [data-footer-tier="tours"]').count(), 1, 'Expected tours tier')
    assert.ok((await page.locator('footer [data-footer-tier="top"] a[href^="/locations/"]').count()) >= 2, 'Expected Locations links in Tier 1')
    assert.ok((await page.locator('footer [data-footer-tier="tours"] a[href^="/tours/"]').count()) >= 6, 'Expected Tour links in Tier 2')
  } finally {
    await browser.close()
  }
})
