import test from 'node:test'
import assert from 'node:assert/strict'

const BASE = process.env.BASE_URL || 'http://127.0.0.1:3000'

async function fetchHtml(path) {
  const res = await fetch(`${BASE}${path}`)
  assert.equal(res.status, 200, `${path} should return HTTP 200`)
  return await res.text()
}

function extractSections(html) {
  // Matches every opening <section ...> and <footer ...> tag in exact DOM order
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
}

test('Home (/) HTML structure, section order, and CSS match home.html', async () => {
  const html = await fetchHtml('/')
  assertGlobalChrome(html, 'home')

  const blocks = extractSections(html)
  // 11 <section> + 1 <footer> = 12 top-level blocks in exact order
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
})

test('Location (/locations/[slug]) HTML structure, section order, and CSS match location.html', async () => {
  const html = await fetchHtml('/locations/la-fortuna-arenal')
  assertGlobalChrome(html, 'location')

  const blocks = extractSections(html)
  // 5 <section> + 1 <footer> = 6 top-level blocks in exact order
  assert.equal(blocks.length, 6, `Expected 6 blocks (5 sections + footer), got ${blocks.length}`)

  assertClasses(blocks[0], ['id="first-section"', 'h-screen', 'flex'], 'location:s1-hero')
  assertClasses(blocks[1], ['id="tours"', 'px-6', 'md:px-12', 'py-12'], 'location:s2-tours')
  assertClasses(blocks[2], ['px-6', 'md:px-12', 'py-12'], 'location:s3-what-happens')
  assertClasses(blocks[3], ['id="faq"', 'px-6', 'md:px-12'], 'location:s4-faq')
  assertClasses(blocks[4], ['h-screen', 'px-6', 'md:px-12', 'py-12', 'flex'], 'location:s5-final-cta')
  assertClasses(blocks[5], ['<footer', 'bg-[#102538]', 'text-white'], 'location:footer')
  assert.ok(html.includes('rounded-3xl'), '[location] Missing rounded-3xl hero/CTA card')
})

test('Tour (/tours/[slug]) HTML structure, section order, and CSS match tour.html', async () => {
  const html = await fetchHtml('/tours/arenal-volcano-express')
  assertGlobalChrome(html, 'tour')

  const blocks = extractSections(html)
  // 4 <section> (hero, request-form, faq, you-might-also-like) + 1 <footer> = 5 blocks
  assert.equal(blocks.length, 5, `Expected 5 blocks (4 sections + footer), got ${blocks.length}`)

  assertClasses(blocks[0], ['id="tour-hero-section"', 'px-6', 'md:px-12'], 'tour:s1-hero')
  assertClasses(blocks[1], ['id="request-form"', 'md:flex-row', 'gap-8'], 'tour:s2-request-form')
  assertClasses(blocks[2], ['id="faq"', 'px-6', 'md:px-12'], 'tour:s3-faq')
  assertClasses(blocks[3], ['px-6', 'md:px-12', 'py-12'], 'tour:s4-related')
  assertClasses(blocks[4], ['<footer', 'bg-[#102538]', 'text-white'], 'tour:footer')
  assert.ok(html.includes('id="tour-split"'), '[tour] Missing #tour-split')
  assert.ok(html.includes('id="tour-info-col"'), '[tour] Missing #tour-info-col')
})
