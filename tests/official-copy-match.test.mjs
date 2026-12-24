import test from 'node:test'
import assert from 'node:assert/strict'
import { chromium } from 'playwright'

const BASE_URL = process.env.BASE_URL || 'http://127.0.0.1:3000'

function norm(str) {
  return (str || '').replace(/\s+/g, ' ').trim()
}

const EXPECTED_HOME = {
  en: {
    scalars: {
      '[data-section="Hero"] [data-cms-field="heroTitle"]': 'Feel the wind on your face. See Costa Rica from above.',
      '[data-section="Hero"] [data-cms-field="heroPrimaryBtnText"]': 'Book Your Flight',
      '[data-section="Hero"] [data-cms-field="heroWhatsappBtnText"]': 'WhatsApp Us',
      '[data-section="Locations"] [data-cms-field="locationsEyebrow"]': 'Scenic Flights',
      '[data-section="Locations"] [data-cms-field="locationsHeading"]': 'Choose Your Location',
      '[data-section="Experience"] [data-cms-field="experienceEyebrow"]': 'THE SKY RIDERS EXPERIENCE',
      '[data-section="Experience"] [data-cms-field="experienceHeading"]': 'An unforgettable view from an open cockpit.',
      '[data-section="Experience"] [data-cms-field="experienceSubtitle"]':
        'Discover Costa Rica like never before with SKY RIDERS Flight Tours. Experience the freedom of flying in an open-cockpit ultralight while enjoying breathtaking views of volcanoes, tropical rainforests, rivers and lakes.',
      '[data-section="Stats"] [data-cms-field="statsHeading"]': 'By The Numbers',
      '[data-section="Meet The Team"] [data-cms-field="teamEyebrow"]': 'MEET THE TEAM',
      '[data-section="Meet The Team"] [data-cms-field="teamHeading"]': 'The People Behind Sky Riders.',
      '[data-section="Meet The Team"] [data-cms-field="teamSubtitle"]':
        'Licensed pilots and dedicated ground crew committed to your safety and experience.',
      '[data-section="Final CTA Banner"] [data-cms-field="ctaHeading"]':
        'Feel the wind. Experience the freedom. Fly with SKY RIDERS.',
      '[data-section="Final CTA Banner"] [data-cms-field="ctaSubtitle"]': 'Flying Is in Our Nature.',
      '[data-section="Final CTA Banner"] [data-cms-field="ctaPrimaryBtnText"]': 'Book Your Flight',
      '[data-section="Final CTA Banner"] [data-cms-field="ctaWhatsappBtnText"]': 'WhatsApp Us',
      'head > title': 'SKY RIDERS Flight Tours | Open-Cockpit Scenic Flights in Costa Rica',
    },
    contains: {
      '[data-section="Experience"] [data-cms-field="experienceCards"]': [
        'Open-Cockpit Flying',
        'A Personal Experience',
        'Breathtaking Landscapes',
        'Safety Comes First',
      ],
      '[data-section="Meet The Team"] [data-cms-field="teamMembers"]': [
        'Rodolfo Chinchilla',
        'César Chinchilla Ramírez',
        'Maynor López',
        'Pietro Blotta Phillips',
        'Justin Jafet Porras Chavarría',
      ],
    },
  },
  es: {
    scalars: {
      '[data-section="Hero"] [data-cms-field="heroTitle"]':
        'Siente el viento en tu rostro. Descubre Costa Rica desde las alturas.',
      '[data-section="Hero"] [data-cms-field="heroPrimaryBtnText"]': 'Reserva tu vuelo',
      '[data-section="Hero"] [data-cms-field="heroWhatsappBtnText"]': 'WhatsApp',
      '[data-section="Locations"] [data-cms-field="locationsEyebrow"]': 'Vuelos panorámicos',
      '[data-section="Locations"] [data-cms-field="locationsHeading"]': 'Nuestros destinos',
      '[data-section="Experience"] [data-cms-field="experienceEyebrow"]': 'LA EXPERIENCIA SKY RIDERS',
      '[data-section="Experience"] [data-cms-field="experienceHeading"]':
        'Una vista inolvidable desde una cabina abierta.',
      '[data-section="Experience"] [data-cms-field="experienceSubtitle"]':
        'Descubre Costa Rica como nunca antes con SKY RIDERS Flight Tours. Vive la libertad de volar en un ultraligero de cabina abierta.',
      '[data-section="Stats"] [data-cms-field="statsHeading"]': 'En números',
      '[data-section="Meet The Team"] [data-cms-field="teamEyebrow"]': 'NUESTRO EQUIPO',
      '[data-section="Meet The Team"] [data-cms-field="teamHeading"]': 'Las personas detrás de Sky Riders.',
      '[data-section="Meet The Team"] [data-cms-field="teamSubtitle"]':
        'Pilotos certificados y personal de tierra comprometidos con tu seguridad y experiencia.',
      '[data-section="Final CTA Banner"] [data-cms-field="ctaHeading"]':
        'Siente el viento. Vive la libertad. Vuela con SKY RIDERS.',
      '[data-section="Final CTA Banner"] [data-cms-field="ctaSubtitle"]': 'Volar está en nuestra naturaleza.',
      '[data-section="Final CTA Banner"] [data-cms-field="ctaPrimaryBtnText"]': 'Reserva tu vuelo',
      '[data-section="Final CTA Banner"] [data-cms-field="ctaWhatsappBtnText"]': 'WhatsApp',
      'head > title': 'SKY RIDERS Flight Tours | Vuelos panorámicos en Costa Rica',
    },
    contains: {
      '[data-section="Experience"] [data-cms-field="experienceCards"]': [
        'Vuelo en cabina abierta',
        'Una experiencia personal',
        'Paisajes impresionantes',
        'La seguridad es lo primero',
      ],
      '[data-section="Meet The Team"] [data-cms-field="teamMembers"]': [
        'Rodolfo Chinchilla',
        'César Chinchilla Ramírez',
        'Maynor López',
        'Pietro Blotta Phillips',
        'Justin Jafet Porras Chavarría',
      ],
    },
  },
}

const EXPECTED_LOCATIONS = {
  'la-fortuna-arenal': {
    en: {
      '[data-section="Hero"] [data-cms-field="title"]': 'La Fortuna & Arenal Flight Tours',
      '[data-section="Hero"] [data-cms-field="subtitle"]': 'Feel the wind on your face. See Costa Rica from above.',
      '[data-section="Hero"] [data-cms-field="airport"]': 'La Fortuna Airport (MRAN), El Tanque, San Carlos',
      '[data-section="Available Flights"] [data-cms-field="availableFlightsHeading"]': 'Available Flights',
      '[data-section="What Happens on the Day"] [data-cms-field="dayHeading"]': 'What Happens on the Day',
      '[data-section="Final CTA Banner"] [data-cms-field="ctaHeading"]':
        'Feel the wind. Experience the freedom. Fly with SKY RIDERS.',
      'head > title': 'La Fortuna & Arenal Flight Tours | SKY RIDERS',
    },
    es: {
      '[data-section="Hero"] [data-cms-field="title"]': 'Vuelos panorámicos en La Fortuna y Arenal',
      '[data-section="Hero"] [data-cms-field="subtitle"]':
        'Siente el viento en tu rostro. Descubre Costa Rica desde las alturas.',
      '[data-section="Hero"] [data-cms-field="airport"]': 'Aeropuerto La Fortuna (MRAN), El Tanque, San Carlos',
      '[data-section="Available Flights"] [data-cms-field="availableFlightsHeading"]': 'Vuelos panorámicos',
      '[data-section="What Happens on the Day"] [data-cms-field="dayHeading"]': '¿Qué sucede el día de tu vuelo?',
      '[data-section="Final CTA Banner"] [data-cms-field="ctaHeading"]':
        'Siente el viento. Vive la libertad. Vuela con SKY RIDERS.',
      'head > title': 'Vuelos panorámicos en La Fortuna y Arenal | SKY RIDERS',
    },
  },
  'quepos-manuel-antonio': {
    en: {
      '[data-section="Hero"] [data-cms-field="title"]': 'Quepos & Manuel Antonio Flight Tours',
      '[data-section="Hero"] [data-cms-field="subtitle"]': 'Feel the wind on your face. See Costa Rica from above.',
      '[data-section="Hero"] [data-cms-field="airport"]': 'Aerodamas (MRAD), Quepos, Costa Rica',
      '[data-section="Available Flights"] [data-cms-field="availableFlightsHeading"]': 'Find Your Pacific Coast Adventure',
      '[data-section="What Happens on the Day"] [data-cms-field="dayHeading"]': 'What Happens on the Day',
      '[data-section="Final CTA Banner"] [data-cms-field="ctaHeading"]': 'The Pacific Coast Awaits You.',
      '[data-section="Final CTA Banner"] [data-cms-field="ctaSubtitle"]':
        'Feel the wind. Experience the freedom. Fly with SKY RIDERS.',
      'head > title': 'Quepos & Manuel Antonio Flight Tours | SKY RIDERS (Coming Soon)',
    },
    es: {
      '[data-section="Hero"] [data-cms-field="title"]': 'Vuelos panorámicos en Quepos y Manuel Antonio',
      '[data-section="Hero"] [data-cms-field="subtitle"]':
        'Siente el viento en tu rostro. Descubre Costa Rica desde las alturas.',
      '[data-section="Hero"] [data-cms-field="airport"]': 'Aerodamas (MRAD), Quepos, Costa Rica',
      '[data-section="Available Flights"] [data-cms-field="availableFlightsHeading"]':
        'Encuentra tu aventura en el Pacífico',
      '[data-section="What Happens on the Day"] [data-cms-field="dayHeading"]': '¿Qué sucede el día de tu vuelo?',
      '[data-section="Final CTA Banner"] [data-cms-field="ctaHeading"]': 'La costa del Pacífico te espera',
      '[data-section="Final CTA Banner"] [data-cms-field="ctaSubtitle"]':
        'Siente el viento. Vive la libertad. Vuela con SKY RIDERS.',
      'head > title': 'Vuelos panorámicos en Quepos y Manuel Antonio | SKY RIDERS (Próximamente)',
    },
  },
}

async function assertExact(page, label, map) {
  const diffs = []
  for (const [sel, expected] of Object.entries(map)) {
    const loc = page.locator(sel).first()
    if ((await loc.count()) === 0) {
      diffs.push(`MISSING: ${sel}`)
      continue
    }
    const actual = norm(await loc.textContent())
    if (actual !== norm(expected)) {
      diffs.push(`MISMATCH: ${sel}\n  expected: "${expected}"\n  actual:   "${actual}"`)
    }
  }
  assert.equal(diffs.length, 0, `[${label}]\n${diffs.join('\n')}`)
}

async function assertContains(page, label, map) {
  const diffs = []
  for (const [sel, items] of Object.entries(map)) {
    const loc = page.locator(sel)
    if ((await loc.count()) === 0) {
      diffs.push(`MISSING: ${sel}`)
      continue
    }
    const actual = norm((await loc.allTextContents()).join(' '))
    for (const item of items) {
      if (!actual.includes(norm(item))) {
        diffs.push(`NOT FOUND in ${sel}: "${item}"`)
      }
    }
  }
  assert.equal(diffs.length, 0, `[${label}]\n${diffs.join('\n')}`)
}

test('Homepage EN & ES exact official copy match', async () => {
  const browser = await chromium.launch()
  try {
    const page = await browser.newPage()
    for (const lang of ['en', 'es']) {
      await page.goto(`${BASE_URL}/?lang=${lang}`, { waitUntil: 'networkidle' })
      await assertExact(page, `home:${lang}:scalars`, EXPECTED_HOME[lang].scalars)
      await assertContains(page, `home:${lang}:lists`, EXPECTED_HOME[lang].contains)
    }
  } finally {
    await browser.close()
  }
})

test('Locations EN & ES exact official copy match', async () => {
  const browser = await chromium.launch()
  try {
    const page = await browser.newPage()
    for (const [slug, langs] of Object.entries(EXPECTED_LOCATIONS)) {
      for (const lang of ['en', 'es']) {
        await page.goto(`${BASE_URL}/locations/${slug}?lang=${lang}`, { waitUntil: 'networkidle' })
        await assertExact(page, `location:${slug}:${lang}`, langs[lang])
      }
    }
  } finally {
    await browser.close()
  }
})
