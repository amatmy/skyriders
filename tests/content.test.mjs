import test from 'node:test'
import assert from 'node:assert/strict'
import { chromium } from 'playwright'

const BASE_URL = process.env.BASE_URL || 'http://127.0.0.1:3000'

const HOME_SELECTORS = [
  ['heroHeading', '[data-section="Hero"] [data-cms-field="heroTitle"]'],
  ['heroPrimaryBtnText', '[data-section="Hero"] [data-cms-field="heroPrimaryBtnText"]'],
  ['heroWhatsappBtnText', '[data-section="Hero"] [data-cms-field="heroWhatsappBtnText"]'],
  ['locationsEyebrow', '[data-section="Locations"] [data-cms-field="locationsEyebrow"]'],
  ['locationsHeading', '[data-section="Locations"] [data-cms-field="locationsHeading"]'],
  ['experienceEyebrow', '[data-section="Experience"] [data-cms-field="experienceEyebrow"]'],
  ['experienceHeading', '[data-section="Experience"] [data-cms-field="experienceHeading"]'],
  ['experienceSubtitle', '[data-section="Experience"] [data-cms-field="experienceSubtitle"]'],
  ['experienceCards', '[data-section="Experience"] [data-cms-field="experienceCards"]'],
  ['statsHeading', '[data-section="Stats"] [data-cms-field="statsHeading"]'],
  ['stats', '[data-section="Stats"] [data-cms-field="stats"]'],
  ['teamEyebrow', '[data-section="Meet The Team"] [data-cms-field="teamEyebrow"]'],
  ['teamHeading', '[data-section="Meet The Team"] [data-cms-field="teamHeading"]'],
  ['teamSubtitle', '[data-section="Meet The Team"] [data-cms-field="teamSubtitle"]'],
  ['teamMembers', '[data-section="Meet The Team"] [data-cms-field="teamMembers"]'],
  ['faqs', '#faq #faq-list'],
  ['ctaHeading', '[data-section="Final CTA Banner"] [data-cms-field="ctaHeading"]'],
  ['ctaSubtitle', '[data-section="Final CTA Banner"] [data-cms-field="ctaSubtitle"]'],
  ['ctaPrimaryBtnText', '[data-section="Final CTA Banner"] [data-cms-field="ctaPrimaryBtnText"]'],
  ['ctaWhatsappBtnText', '[data-section="Final CTA Banner"] [data-cms-field="ctaWhatsappBtnText"]'],
  ['seoTitle', 'head > title'],
]

const LOCATION_SELECTORS = [
  ['title', '[data-section="Hero"] [data-cms-field="title"]'],
  ['subtitle', '[data-section="Hero"] [data-cms-field="subtitle"]'],
  ['airport', '[data-section="Hero"] [data-cms-field="airport"]'],
  ['allFlightsBtnText', '[data-section="Hero"] [data-cms-field="allFlightsBtnText"]'],
  ['locationBtnText', '[data-section="Hero"] [data-cms-field="locationBtnText"]'],
  ['availableFlightsHeading', '[data-section="Available Flights"] [data-cms-field="availableFlightsHeading"]'],
  ['dayHeading', '[data-section="What Happens on the Day"] [data-cms-field="dayHeading"]'],
  ['daySteps', '[data-section="What Happens on the Day"] [data-cms-field="daySteps"]'],
  ['faqs', '#faq #faq-list'],
  ['ctaHeading', '[data-section="Final CTA Banner"] [data-cms-field="ctaHeading"]'],
  ['ctaSubtitle', '[data-section="Final CTA Banner"] [data-cms-field="ctaSubtitle"]'],
  ['seoTitle', 'head > title'],
]

const TOUR_SELECTORS = [
  ['title', '[data-cms-field="title"]'],
  ['price', '[data-cms-field="price"]'],
  ['duration', '[data-cms-field="duration"]'],
  ['airport', '[data-cms-field="airport"]'],
  ['tagline', '[data-cms-field="tagline"]'],
  ['description', '[data-cms-field="description"]'],
  ['highlightsHeading', '[data-cms-field="highlightsHeading"]'],
  ['highlights', '[data-cms-field="highlights"]'],
  ['infoItems', '[data-cms-field="infoItems"]'],
  ['formHeading', '#request-form [data-cms-field="formHeading"]'],
  ['formSubtitle', '#request-form [data-cms-field="formSubtitle"]'],
  ['formFields', '#request-form [data-cms-field="formFields"]'],
  ['formSubmitText', '#request-form [data-cms-field="formSubmitText"]'],
  ['whatToBringHeading', '[data-cms-field="whatToBringHeading"]'],
  ['whatToBringItems', '[data-cms-field="whatToBringItems"]'],
  ['sameDayHeading', '[data-cms-field="sameDayHeading"]'],
  ['sameDayText', '[data-cms-field="sameDayText"]'],
  ['sameDayBtnText', '[data-cms-field="sameDayBtnText"]'],
  ['faqs', '#faq #faq-list'],
  ['relatedHeading', '[data-cms-field="relatedHeading"]'],
  ['seoTitle', 'head > title'],
]

async function checkSelectors(page, label, selectors) {
  const missing = []
  for (const [key, sel] of selectors) {
    const count = await page.locator(sel).count()
    if (count === 0) {
      missing.push(`${key} (${sel})`)
      continue
    }
    const text = (await page.locator(sel).first().textContent())?.trim() || ''
    if (!text) missing.push(`${key} [EMPTY] (${sel})`)
  }
  assert.equal(missing.length, 0, `[${label}] Missing/empty mapped fields:\n- ${missing.join('\n- ')}`)
}

test('Home (EN & ES) contains content for all HOME_FIELD_MAP elements', async () => {
  const browser = await chromium.launch()
  try {
    const page = await browser.newPage()
    for (const lang of ['en', 'es']) {
      await page.goto(`${BASE_URL}/?lang=${lang}`, { waitUntil: 'networkidle' })
      await checkSelectors(page, `home:${lang}`, HOME_SELECTORS)
    }
  } finally {
    await browser.close()
  }
})

test('Locations (EN & ES) contain content for all LOCATION_FIELD_MAP elements', async () => {
  const browser = await chromium.launch()
  try {
    const page = await browser.newPage()
    for (const slug of ['la-fortuna-arenal', 'quepos-manuel-antonio']) {
      for (const lang of ['en', 'es']) {
        await page.goto(`${BASE_URL}/locations/${slug}?lang=${lang}`, { waitUntil: 'networkidle' })
        await checkSelectors(page, `location:${slug}:${lang}`, LOCATION_SELECTORS)
      }
    }
  } finally {
    await browser.close()
  }
})

test('Tour (EN & ES) contains content for all TOUR_FIELD_MAP elements', async () => {
  const browser = await chromium.launch()
  try {
    const page = await browser.newPage()
    for (const lang of ['en', 'es']) {
      await page.goto(`${BASE_URL}/tours/la-fortuna-10-min-el-tanque-intro?lang=${lang}`, { waitUntil: 'networkidle' })
      await checkSelectors(page, `tour:${lang}`, TOUR_SELECTORS)
    }
  } finally {
    await browser.close()
  }
})
