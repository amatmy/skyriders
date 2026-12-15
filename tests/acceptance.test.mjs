import test from 'node:test'
import assert from 'node:assert/strict'

const BASE = process.env.BASE_URL || 'http://127.0.0.1:3000'

async function fetchHtml(path) {
  const res = await fetch(`${BASE}${path}`)
  assert.equal(res.status, 200, `${path} should return HTTP 200`)
  return await res.text()
}

async function fetchJson(path) {
  const res = await fetch(`${BASE}${path}`)
  assert.equal(res.status, 200, `${path} should return HTTP 200`)
  return await res.json()
}

function extractSections(html) {
  return [...html.matchAll(/<(section|footer)\b[^>]*>/gi)].map((m) => m[0])
}

function assertClasses(tag, requiredClasses, label) {
  for (const cls of requiredClasses) {
    assert.ok(
      tag.includes(cls),
      `[${label}] Expected class/attr "${cls}" in tag: ${tag}`
    )
  }
}

function assertGlobalChrome(html, pageName) {
  assert.ok(html.includes('bg-[#fbf8f1]'), `[${pageName}] Missing body bg-[#fbf8f1]`)
  assert.ok(html.includes('text-[#0f2a4d]'), `[${pageName}] Missing body text-[#0f2a4d]`)
  assert.ok(html.includes('id="nav-wrap"'), `[${pageName}] Missing #nav-wrap`)
  assert.ok(html.includes('id="main-nav"'), `[${pageName}] Missing #main-nav`)
  assert.ok(html.includes('id="locations-dropdown"'), `[${pageName}] Missing #locations-dropdown`)
  assert.ok(html.includes('id="nav-spacer"'), `[${pageName}] Missing #nav-spacer`)
  assert.ok(html.includes('/theme.css'), `[${pageName}] Missing /theme.css stylesheet`)
  assert.ok(
    !html.includes('images.unsplash.com'),
    `[${pageName}] Found hardcoded external Unsplash image URL instead of Payload Media`
  )
  assert.ok(
    html.includes('/api/media/file/'),
    `[${pageName}] Expected Payload Media upload URLs (/api/media/file/...)`
  )
}

test('Home (/) HTML structure, section order, and CSS match home.html', async () => {
  const html = await fetchHtml('/')
  assertGlobalChrome(html, 'home')

  const blocks = extractSections(html)
  assert.equal(blocks.length, 12, `Expected 12 blocks (11 sections + footer), got ${blocks.length}`)

  assertClasses(blocks[0], ['id="first-section"', 'h-screen', 'bg-cover', 'bg-center'], 'home:s1-hero')
  assertClasses(blocks[1], ['id="locations"', 'px-6', 'md:px-12', 'py-12'], 'home:s2-locations')
  assertClasses(blocks[2], ['bg-cover', 'bg-center', 'px-6', 'md:px-12'], 'home:s3-experience')
  assertClasses(blocks[3], ['px-6', 'md:px-12', 'py-12'], 'home:s4-stats')
  assertClasses(blocks[4], ['bg-[#102538]', 'text-white'], 'home:s5-reviews')
  assertClasses(blocks[5], ['px-6', 'md:px-12', 'py-12'], 'home:s6-gallery')
  assertClasses(blocks[6], ['id="about"', 'px-6', 'md:px-12'], 'home:s7-story')
  assertClasses(blocks[7], ['bg-[#102538]', 'text-white'], 'home:s8-team')
  assertClasses(blocks[8], ['id="fleet-section"', 'gap-12'], 'home:s9-fleet')
  assertClasses(blocks[9], ['id="faq"', 'px-6', 'md:px-12'], 'home:s10-faq')
  assertClasses(blocks[10], ['px-6', 'md:px-12', 'py-12'], 'home:s11-final-cta')
  assertClasses(blocks[11], ['<footer', 'bg-[#102538]', 'text-white'], 'home:footer')
  assert.ok(html.includes('id="loc-select-label"'), '[home] Missing #loc-select-label')
  assert.ok(html.includes('id="loc-select-menu"'), '[home] Missing #loc-select-menu')
  assert.ok(html.includes('id="dur-select-label"'), '[home] Missing #dur-select-label')
  assert.ok(html.includes('id="dur-select-menu"'), '[home] Missing #dur-select-menu')
})

test('Every Location (/locations/[slug]) matches location.html structure, order, and CSS', async (t) => {
  const data = await fetchJson('/api/locations?limit=100')
  const locations = data.docs || []
  assert.ok(locations.length > 0, 'Expected at least 1 location in Payload CMS')

  for (const loc of locations) {
    await t.test(`/locations/${loc.slug}`, async () => {
      const html = await fetchHtml(`/locations/${loc.slug}`)
      assertGlobalChrome(html, `location:${loc.slug}`)

      const blocks = extractSections(html)
      assert.equal(
        blocks.length,
        6,
        `[${loc.slug}] Expected 6 blocks (5 sections + footer), got ${blocks.length}`
      )

      assertClasses(blocks[0], ['id="first-section"', 'h-screen', 'flex'], `${loc.slug}:s1-hero`)
      assertClasses(blocks[1], ['id="tours"', 'px-6', 'md:px-12', 'py-12'], `${loc.slug}:s2-tours`)
      assertClasses(blocks[2], ['px-6', 'md:px-12', 'py-12'], `${loc.slug}:s3-what-happens`)
      assertClasses(blocks[3], ['id="faq"', 'px-6', 'md:px-12'], `${loc.slug}:s4-faq`)
      assertClasses(blocks[4], ['h-screen', 'px-6', 'md:px-12', 'py-12', 'flex'], `${loc.slug}:s5-final-cta`)
      assertClasses(blocks[5], ['<footer', 'bg-[#102538]', 'text-white'], `${loc.slug}:footer`)
      assert.ok(html.includes('rounded-3xl'), `[${loc.slug}] Missing rounded-3xl hero/CTA card`)
    })
  }
})

test('Every Tour (/tours/[slug]) matches tour.html structure, order, and CSS', async (t) => {
  const data = await fetchJson('/api/tours?limit=100')
  const tours = data.docs || []
  assert.ok(tours.length > 0, 'Expected at least 1 tour in Payload CMS')

  for (const tour of tours) {
    await t.test(`/tours/${tour.slug}`, async () => {
      const html = await fetchHtml(`/tours/${tour.slug}`)
      assertGlobalChrome(html, `tour:${tour.slug}`)

      const blocks = extractSections(html)
      assert.equal(
        blocks.length,
        5,
        `[${tour.slug}] Expected 5 blocks (4 sections + footer), got ${blocks.length}`
      )

      assertClasses(blocks[0], ['id="tour-hero-section"', 'px-6', 'md:px-12'], `${tour.slug}:s1-hero`)
      assertClasses(blocks[1], ['id="request-form"', 'md:flex-row', 'gap-8'], `${tour.slug}:s2-request-form`)
      assertClasses(blocks[2], ['id="faq"', 'px-6', 'md:px-12'], `${tour.slug}:s3-faq`)
      assertClasses(blocks[3], ['px-6', 'md:px-12', 'py-12'], `${tour.slug}:s4-related`)
      assertClasses(blocks[4], ['<footer', 'bg-[#102538]', 'text-white'], `${tour.slug}:footer`)
      assert.ok(html.includes('id="tour-split"'), `[${tour.slug}] Missing #tour-split`)
      assert.ok(html.includes('id="tour-info-col"'), `[${tour.slug}] Missing #tour-info-col`)
    })
  }
})
