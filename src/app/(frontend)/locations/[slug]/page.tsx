import React from 'react'
import { notFound } from 'next/navigation'
import { getPayload } from 'payload'
import config from '@payload-config'
import { LocationFromDesign } from '../../../../components/location/LocationFromDesign'

export const dynamic = 'force-dynamic'

export default async function DynamicLocationPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const payload = await getPayload({ config })
  const res = await payload.find({
    collection: 'locations',
    where: { slug: { equals: slug } },
    limit: 1,
  })
  const doc = res.docs[0]
  if (!doc) notFound()

  const baseGlobal = (await payload.findGlobal({ slug: 'location' })) as unknown as Record<string, unknown>
  const merged: Record<string, unknown> = {
    ...baseGlobal,
    locationDoc: doc,
  }

  return <LocationFromDesign initialData={merged} />
}
