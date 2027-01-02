import React from 'react'
import { notFound } from 'next/navigation'
import { getPayload } from 'payload'
import config from '@payload-config'
import { LocationFromDesign } from '../../../components/location/LocationFromDesign'

export const dynamic = 'force-dynamic'

export default async function LocationSlugPage({
  params,
}: {
  params: Promise<{ location: string }>
}) {
  const { location } = await params
  const payload = await getPayload({ config })
  const res = await payload.find({
    collection: 'locations',
    where: { slug: { equals: location } },
    limit: 1,
    depth: 2,
  })
  const doc = res.docs[0]
  if (!doc) notFound()

  let siteSettings = (await payload.findGlobal({ slug: 'site-settings' })) as unknown as Record<string, unknown>
  if (!siteSettings?.phone) {
    siteSettings = (await payload.updateGlobal({
      slug: 'site-settings',
      data: { phone: '+506 8888 0000' },
    })) as unknown as Record<string, unknown>
  }

  const [baseGlobal, toursRes, allLocsRes, allToursRes] = await Promise.all([
    payload.findGlobal({ slug: 'location', depth: 2 }),
    payload.find({
      collection: 'tours',
      where: { location: { equals: doc.id } },
      limit: 100,
      depth: 2,
    }),
    payload.find({ collection: 'locations', limit: 100, depth: 2 }),
    payload.find({ collection: 'tours', limit: 200, depth: 2 }),
  ])

  const merged: Record<string, unknown> = {
    ...(baseGlobal as unknown as Record<string, unknown>),
    locationDoc: doc,
    locationTours: toursRes.docs,
    cmsLocations: allLocsRes.docs,
    cmsTours: allToursRes.docs,
    siteSettings,
  }

  return <LocationFromDesign initialData={merged} />
}
