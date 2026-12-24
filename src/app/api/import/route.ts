import { NextRequest, NextResponse } from 'next/server'
import { getPayload } from 'payload'
import configPromise from '@payload-config'

export async function GET() {
  return NextResponse.json({
    usage: 'POST JSON to /api/import with { locale: "en"|"es", home?: {...}, locations?: [...], tours?: [...] }',
    templates: {
      home: {
        heroHeading: 'Fly Above Costa Rica',
        heroPrimaryBtnText: 'Book a Flight',
        heroWhatsappBtnText: 'WhatsApp Us',
        locationsEyebrow: 'Scenic Flights',
        locationsHeading: 'Choose Your Location',
        experienceEyebrow: 'THE SKY RIDERS EXPERIENCE',
        experienceHeading: 'More Than a Flight.',
        experienceSubtitle: "Open-cockpit ultralight flights over Costa Rica's most iconic landscapes.",
        statsHeading: 'By The Numbers',
        teamEyebrow: 'MEET THE TEAM',
        teamHeading: 'The People Behind Sky Riders.',
        teamSubtitle: 'Licensed pilots and dedicated ground crew committed to your safety and experience.',
        ctaHeading: 'Ready to Take Flight?',
        ctaSubtitle: 'Your next Costa Rican adventure starts in the sky.',
        seoTitle: 'SkyRiders — Scenic Ultralight Flights Costa Rica',
        seoDescription: 'Open-cockpit ultralight scenic flights over La Fortuna, Arenal Volcano, and Quepos.',
      },
      locations: [
        {
          title: 'La Fortuna & Arenal',
          slug: 'la-fortuna-arenal',
          subtitle: 'Soar above Arenal Volcano and lush rainforest.',
          durationRange: '10–60 min',
          airport: 'Aeropuerto La Fortuna – El Tanque (MRAN)',
          availableFlightsHeading: 'Available Flights',
          dayHeading: 'What happens on the day',
          ctaHeading: 'Ready to Take Flight?',
          seoTitle: 'La Fortuna & Arenal Ultralight Tours | SkyRiders',
          seoDescription: 'Fly over Arenal Volcano, La Fortuna Waterfall, and Cerro Chato.',
        },
      ],
      tours: [
        {
          title: '10 MIN — EL TANQUE INTRO',
          slug: 'la-fortuna-10-min-el-tanque-intro',
          duration: '10 min',
          price: 55,
          airport: 'Aeropuerto La Fortuna – El Tanque (MRAN)',
          tagline: 'El Tanque · Farmland · Fortuna River',
          description: 'Your first ultralight experience over the rural landscapes of El Tanque.',
          seoTitle: '10 Min El Tanque Intro Flight | SkyRiders',
          seoDescription: 'Introductory 10-minute ultralight flight over El Tanque and Fortuna River.',
        },
      ],
    },
  })
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const locale = body.locale === 'es' ? 'es' : 'en'
    const payload = await getPayload({ config: configPromise })
    const results: Record<string, any> = {}

    if (body.home && typeof body.home === 'object') {
      await payload.updateGlobal({
        slug: 'home',
        locale,
        data: body.home,
      })
      results.home = 'updated'
    }

    if (Array.isArray(body.locations)) {
      results.locations = []
      for (const loc of body.locations) {
        if (!loc?.slug) continue
        const existing = await payload.find({
          collection: 'locations',
          where: { slug: { equals: loc.slug } },
          limit: 1,
        })
        if (existing.docs.length > 0) {
          await payload.update({
            collection: 'locations',
            id: existing.docs[0].id,
            locale,
            data: loc,
          })
          results.locations.push({ slug: loc.slug, status: 'updated' })
        } else {
          await payload.create({
            collection: 'locations',
            locale,
            data: loc,
          })
          results.locations.push({ slug: loc.slug, status: 'created' })
        }
      }
    }

    if (Array.isArray(body.tours)) {
      results.tours = []
      for (const tour of body.tours) {
        if (!tour?.slug) continue
        const existing = await payload.find({
          collection: 'tours',
          where: { slug: { equals: tour.slug } },
          limit: 1,
        })
        if (existing.docs.length > 0) {
          await payload.update({
            collection: 'tours',
            id: existing.docs[0].id,
            locale,
            data: tour,
          })
          results.tours.push({ slug: tour.slug, status: 'updated' })
        } else {
          await payload.create({
            collection: 'tours',
            locale,
            data: tour,
          })
          results.tours.push({ slug: tour.slug, status: 'created' })
        }
      }
    }

    return NextResponse.json({ ok: true, locale, results })
  } catch (err: any) {
    return NextResponse.json({ ok: false, error: err?.message || 'Import failed' }, { status: 400 })
  }
}
