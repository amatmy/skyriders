import React from 'react'
import fs from 'node:fs'
import path from 'node:path'
import { getPayload } from 'payload'
import config from '@payload-config'
import { HomeFromDesign } from '../../components/home/HomeFromDesign'

export const dynamic = 'force-dynamic'

export default async function HomePage() {
  const payload = await getPayload({ config })
  let homeGlobal = (await payload.findGlobal({ slug: 'home', depth: 2 })) as unknown as Record<string, unknown>

  const firstSection = homeGlobal?.['first-section'] as unknown as Record<string, unknown> | undefined
  if (!firstSection || !firstSection.h1_023) {
    const seedPath = path.resolve(process.cwd(), 'public/data/content/home.json')
    const seedData = JSON.parse(fs.readFileSync(seedPath, 'utf8'))
    homeGlobal = (await payload.updateGlobal({
      slug: 'home',
      data: seedData,
    })) as unknown as Record<string, unknown>
  }

  let siteSettings = (await payload.findGlobal({ slug: 'site-settings' })) as unknown as Record<string, unknown>
  if (!siteSettings?.phone) {
    siteSettings = (await payload.updateGlobal({
      slug: 'site-settings',
      data: { phone: '+506 8888 0000' },
    })) as unknown as Record<string, unknown>
  }

  const [locationsRes, toursRes] = await Promise.all([
    payload.find({ collection: 'locations', limit: 100, depth: 2 }),
    payload.find({ collection: 'tours', limit: 200, depth: 2 }),
  ])

  const initialData: Record<string, unknown> = {
    ...(homeGlobal || {}),
    cmsLocations: locationsRes.docs,
    cmsTours: toursRes.docs,
    siteSettings,
  }

  return <HomeFromDesign initialData={initialData} />
}
