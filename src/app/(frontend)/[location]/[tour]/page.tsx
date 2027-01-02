import React from 'react'
import { notFound } from 'next/navigation'
import { getPayload } from 'payload'
import config from '@payload-config'
import { TourFromDesign } from '../../../../components/tour/TourFromDesign'

export const dynamic = 'force-dynamic'

export default async function LocationTourPage({
  params,
}: {
  params: Promise<{ location: string; tour: string }>
}) {
  const { location, tour } = await params
  const payload = await getPayload({ config })

  const locRes = await payload.find({
    collection: 'locations',
    where: { slug: { equals: location } },
    limit: 1,
  })
  const locDoc = locRes.docs[0]
  if (!locDoc) notFound()

  let siteSettings = (await payload.findGlobal({ slug: 'site-settings' })) as unknown as Record<string, unknown>
  if (!siteSettings?.phone) {
    siteSettings = (await payload.updateGlobal({
      slug: 'site-settings',
      data: { phone: '+506 8888 0000' },
    })) as unknown as Record<string, unknown>
  }

  const [tourRes, baseGlobal, allLocsRes, allToursRes] = await Promise.all([
    payload.find({
      collection: 'tours',
      where: {
        and: [
          { slug: { equals: tour } },
          { location: { equals: locDoc.id } },
        ],
      },
      limit: 1,
      depth: 2,
    }),
    payload.findGlobal({ slug: 'tour', depth: 2 }),
    payload.find({ collection: 'locations', limit: 100, depth: 2 }),
    payload.find({ collection: 'tours', limit: 200, depth: 2 }),
  ])
  const tourDoc = tourRes.docs[0]
  if (!tourDoc) notFound()

  const merged: Record<string, unknown> = {
    ...(baseGlobal as unknown as Record<string, unknown>),
    tourDoc: {
      ...tourDoc,
      location: locDoc,
    },
    cmsLocations: allLocsRes.docs,
    cmsTours: allToursRes.docs,
    siteSettings,
  }

  return <TourFromDesign initialData={merged} />
}
