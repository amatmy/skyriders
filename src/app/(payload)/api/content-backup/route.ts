import { NextResponse } from 'next/server'
import { getPayload } from 'payload'
import config from '@payload-config'

const GLOBAL_SLUGS = ['home', 'location', 'tour', 'site-settings', 'seo-settings'] as const

const stripSystemFields = (obj: Record<string, unknown>): Record<string, unknown> => {
  const out: Record<string, unknown> = {}
  for (const [k, v] of Object.entries(obj)) {
    if (['id', 'createdAt', 'updatedAt', 'globalType'].includes(k)) continue
    out[k] = v
  }
  return out
}

export async function GET() {
  const payload = await getPayload({ config })

  const globals: Record<string, unknown> = {}
  for (const slug of GLOBAL_SLUGS) {
    try {
      const doc = (await payload.findGlobal({ slug, depth: 0 })) as unknown as Record<string, unknown>
      globals[slug] = stripSystemFields(doc)
    } catch (err) {
      globals[slug] = { _error: String(err) }
    }
  }

  const [locationsRes, toursRes] = await Promise.all([
    payload.find({ collection: 'locations', limit: 200, depth: 0 }),
    payload.find({ collection: 'tours', limit: 200, depth: 0 }),
  ])

  const body = {
    exportedAt: new Date().toISOString(),
    globals,
    collections: {
      locations: locationsRes.docs.map((d) => stripSystemFields(d as unknown as Record<string, unknown>)),
      tours: toursRes.docs.map((d) => stripSystemFields(d as unknown as Record<string, unknown>)),
    },
  }

  return new NextResponse(JSON.stringify(body, null, 2), {
    status: 200,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Content-Disposition': 'attachment; filename="skyriders-content-backup.json"',
      'Cache-Control': 'no-store',
    },
  })
}

export async function POST(req: Request) {
  const payload = await getPayload({ config })
  const auth = await payload.auth({ headers: req.headers })
  if (!auth?.user) {
    return NextResponse.json({ ok: false, error: 'Unauthorized — please log in first.' }, { status: 401 })
  }

  let data: {
    globals?: Record<string, Record<string, unknown>>
    collections?: {
      locations?: Array<Record<string, unknown>>
      tours?: Array<Record<string, unknown>>
    }
  }
  try {
    data = await req.json()
  } catch {
    return NextResponse.json({ ok: false, error: 'Invalid JSON body.' }, { status: 400 })
  }

  const updated: string[] = []

  // 1. Update globals
  if (data.globals && typeof data.globals === 'object') {
    for (const slug of GLOBAL_SLUGS) {
      const gData = data.globals[slug]
      if (!gData || typeof gData !== 'object' || '_error' in gData) continue
      await payload.updateGlobal({
        slug,
        data: stripSystemFields(gData) as any,
      })
      updated.push(`global:${slug}`)
    }
  }

  // 2. Upsert locations by slug
  const locIdBySlug = new Map<string, number | string>()
  const existingLocs = await payload.find({ collection: 'locations', limit: 200, depth: 0 })
  for (const l of existingLocs.docs) {
    if (l.slug) locIdBySlug.set(String(l.slug), l.id)
  }

  if (Array.isArray(data.collections?.locations)) {
    for (const loc of data.collections!.locations!) {
      const slug = typeof loc.slug === 'string' ? loc.slug.trim() : ''
      if (!slug) continue
      const clean = stripSystemFields(loc)
      const existingId = locIdBySlug.get(slug)
      if (existingId !== undefined) {
        await payload.update({ collection: 'locations', id: existingId, data: clean as any })
        updated.push(`location:update:${slug}`)
      } else {
        const created = await payload.create({ collection: 'locations', data: clean as any })
        locIdBySlug.set(slug, created.id)
        updated.push(`location:create:${slug}`)
      }
    }
  }

  // 3. Upsert tours by slug
  if (Array.isArray(data.collections?.tours)) {
    const existingTours = await payload.find({ collection: 'tours', limit: 200, depth: 0 })
    const tourIdBySlug = new Map<string, number | string>()
    for (const t of existingTours.docs) {
      if (t.slug) tourIdBySlug.set(String(t.slug), t.id)
    }
    for (const tour of data.collections!.tours!) {
      const slug = typeof tour.slug === 'string' ? tour.slug.trim() : ''
      if (!slug) continue
      const clean = stripSystemFields(tour)
      if (typeof clean.location === 'string' && locIdBySlug.has(clean.location)) {
        clean.location = locIdBySlug.get(clean.location)
      } else if (clean.location && typeof clean.location === 'object' && 'slug' in (clean.location as unknown as Record<string, unknown>)) {
        const lSlug = String((clean.location as { slug?: unknown }).slug || '')
        if (locIdBySlug.has(lSlug)) clean.location = locIdBySlug.get(lSlug)
      }
      const existingId = tourIdBySlug.get(slug)
      if (existingId !== undefined) {
        await payload.update({ collection: 'tours', id: existingId, data: clean as any })
        updated.push(`tour:update:${slug}`)
      } else {
        await payload.create({ collection: 'tours', data: clean as any })
        updated.push(`tour:create:${slug}`)
      }
    }
  }

  return NextResponse.json({ ok: true, updated })
}
