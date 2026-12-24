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
  if (pageName !== 'home') {
    assert.ok(html.includes('id="nav-spacer"'), `[${pageName}] Missing #nav-spacer`)
  } else {
    assert.ok(html.includes('bg-transparent'), `[${pageName}] Missing transparent navbar`)
    assert.ok(html.includes('id="nav-wrap-sticky"'), `[${pageName}] Missing #nav-wrap-sticky`)
  }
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
  assertClasses(blocks[1], ['id="locations"', 'h-screen', 'py-12'], 'home:s2-locations')
  assertClasses(blocks[2], ['bg-cover', 'bg-center', 'py-12'], 'home:s3-experience')
  assertClasses(blocks[3], ['px-6', 'md:px-12', 'py-12'], 'home:s4-stats')
  assertClasses(blocks[4], ['bg-[#102538]', 'text-white'], 'home:s5-reviews')
  assertClasses(blocks[5], ['py-12', 'flex-col', 'gap-8'], 'home:s6-gallery')
  assertClasses(blocks[6], ['id="about"', 'px-6', 'md:px-12'], 'home:s7-story')
  assertClasses(blocks[7], ['bg-[#102538]', 'text-white'], 'home:s8-team')
  assertClasses(blocks[8], ['id="fleet-section"', 'gap-12'], 'home:s9-fleet')
  assertClasses(blocks[9], ['id="faq"', 'px-6', 'md:px-12'], 'home:s10-faq')
  assertClasses(blocks[10], ['h-screen', 'px-6', 'md:px-12', 'py-12', 'flex'], 'home:s11-final-cta')
  assertClasses(blocks[11], ['<footer', 'bg-[#102538]', 'text-white'], 'home:footer')
  assert.ok(html.includes('id="loc-home-swiper" class="swiper w-full px-6 md:px-12"'), '[home] #loc-home-swiper missing px-6 md:px-12')
  assert.ok(html.includes('id="mtf-swiper"'), '[home] Missing #mtf-swiper')
  assert.ok(html.includes('id="team-swiper"'), '[home] Missing #team-swiper')
  assert.ok(!blocks[1].match(/^<section[^>]*px-6/), '[home:s2-locations] <section> must not have px-6')
  assert.ok(!blocks[2].match(/^<section[^>]*px-6/), '[home:s3-experience] <section> must not have px-6')
  assert.ok(!blocks[7].match(/^<section[^>]*px-6/), '[home:s8-team] <section> must not have px-6')
  assert.ok(html.includes('aspect-[4/5] md:aspect-[2/3]'), '[home:s8-team] Missing aspect-[4/5] md:aspect-[2/3] on team cards')
  assert.ok(html.includes('aspect-[4/5] md:aspect-video'), '[home:s9-fleet] Missing aspect-[4/5] md:aspect-video on fleet images')
  assert.ok(html.includes('flex-wrap justify-center md:flex-nowrap'), '[home:s6-gallery] Missing mobile flex-wrap on gallery')
  assert.ok(html.includes('w-full h-full px-8 py-16 rounded-2xl'), '[home:s11-final-cta] Missing w-full h-full on inner banner')
  assert.ok(html.includes('data-section="Locations"'), '[home] Missing data-section="Locations"')
  assert.ok(html.includes('data-section="Meet The Team"'), '[home] Missing data-section="Meet The Team"')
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

      assertClasses(blocks[0], ['id="first-section"', 'h-screen', 'px-0', 'md:px-12', 'flex'], `${loc.slug}:s1-hero`)
      assertClasses(blocks[1], ['id="tours"', 'py-12'], `${loc.slug}:s2-tours`)
      assert.ok(!blocks[1].match(/^<section[^>]*px-6/), `[${loc.slug}:s2-tours] <section> must not have px-6`)
      assert.ok(html.includes('id="loc-tours-swiper" class="swiper w-full px-6 md:px-12"'), `[${loc.slug}] #loc-tours-swiper missing px-6 md:px-12`)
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
      assertClasses(blocks[3], ['w-full', 'py-12', 'flex'], `${tour.slug}:s4-related`)
      assert.ok(html.includes('id="related-swiper"'), `[${tour.slug}] Missing #related-swiper`)
      assert.ok(html.includes('id="related-prev"'), `[${tour.slug}] Missing #related-prev`)
      assert.ok(html.includes('id="related-next"'), `[${tour.slug}] Missing #related-next`)
      assertClasses(blocks[4], ['<footer', 'bg-[#102538]', 'text-white'], `${tour.slug}:footer`)
      assert.ok(html.includes('id="tour-split"'), `[${tour.slug}] Missing #tour-split`)
      assert.ok(html.includes('id="tour-info-col"'), `[${tour.slug}] Missing #tour-info-col`)
    })
  }
})
