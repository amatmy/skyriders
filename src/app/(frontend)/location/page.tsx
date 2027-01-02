import React from 'react'
import fs from 'node:fs'
import path from 'node:path'
import { getPayload } from 'payload'
import config from '@payload-config'
import { LocationFromDesign } from '../../../components/location/LocationFromDesign'

export const dynamic = 'force-dynamic'

export default async function LocationPage() {
  const payload = await getPayload({ config })
  let globalDoc = (await payload.findGlobal({ slug: 'location' })) as unknown as Record<string, unknown>

  const firstKey = Object.keys(globalDoc || {}).find((k) => !['id', 'createdAt', 'updatedAt', 'globalType'].includes(k))
  const firstGroup = firstKey ? (globalDoc[firstKey] as unknown as Record<string, unknown> | undefined) : undefined
  if (!firstGroup || Object.values(firstGroup).every((v) => !v)) {
    const seedPath = path.resolve(process.cwd(), 'public/data/content/location.json')
    const seedData = JSON.parse(fs.readFileSync(seedPath, 'utf8'))
    globalDoc = (await payload.updateGlobal({
      slug: 'location',
      data: seedData,
    })) as unknown as Record<string, unknown>
  }

  return <LocationFromDesign initialData={globalDoc || {}} />
}
