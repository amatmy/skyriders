import React from 'react'
import fs from 'node:fs'
import path from 'node:path'
import { getPayload } from 'payload'
import config from '@payload-config'
import { TourFromDesign } from '../../../components/tour/TourFromDesign'

export const dynamic = 'force-dynamic'

export default async function TourPage() {
  const payload = await getPayload({ config })
  let globalDoc = (await payload.findGlobal({ slug: 'tour' })) as unknown as Record<string, unknown>

  const firstKey = Object.keys(globalDoc || {}).find((k) => !['id', 'createdAt', 'updatedAt', 'globalType'].includes(k))
  const firstGroup = firstKey ? (globalDoc[firstKey] as unknown as Record<string, unknown> | undefined) : undefined
  if (!firstGroup || Object.values(firstGroup).every((v) => !v)) {
    const seedPath = path.resolve(process.cwd(), 'public/data/content/tour.json')
    const seedData = JSON.parse(fs.readFileSync(seedPath, 'utf8'))
    globalDoc = (await payload.updateGlobal({
      slug: 'tour',
      data: seedData,
    })) as unknown as Record<string, unknown>
  }

  return <TourFromDesign initialData={globalDoc || {}} />
}
