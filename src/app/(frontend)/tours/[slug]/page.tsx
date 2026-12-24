import React from 'react'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getPayload } from 'payload'
import config from '@payload-config'
import { TourClient } from '../../../../components/TourClient'

export const dynamic = 'force-dynamic'

export async function generateMetadata({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>
  searchParams: Promise<{ lang?: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const { lang } = await searchParams
  const locale = lang === 'es' ? 'es' : 'en'
  const payload = await getPayload({ config })
  const res = await payload.find({
    collection: 'tours',
    where: { slug: { equals: slug } },
    limit: 1,
    depth: 1,
    locale,
  })
  const tour: any = res.docs?.[0]
  return {
    title: tour?.seoTitle || tour?.title || 'SkyRiders — Scenic Flights Costa Rica',
    description: tour?.seoDescription || tour?.tagline || tour?.description || undefined,
    keywords: tour?.seoKeywords || undefined,
  }
}

export default async function TourPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>
  searchParams: Promise<{ lang?: string }>
}) {
  const { slug } = await params
  const { lang } = await searchParams
  const locale = lang === 'es' ? 'es' : 'en'
  const payload = await getPayload({ config })

  const [navbar, faqChrome, footer, locationsRes, currentRes, allToursRes] = await Promise.all([
    payload.findGlobal({ slug: 'navbar', depth: 2, locale }),
    payload.findGlobal({ slug: 'faq-chrome', depth: 2, locale }),
    payload.findGlobal({ slug: 'footer', depth: 2, locale }),
    payload.find({ collection: 'locations', limit: 50, depth: 1, locale }),
    payload.find({ collection: 'tours', where: { slug: { equals: slug } }, limit: 1, depth: 2, locale }),
    payload.find({ collection: 'tours', limit: 50, depth: 2, locale }),
  ])
  const site = { ...navbar, ...faqChrome, ...footer }

  const tour = currentRes.docs?.[0]
  if (!tour) {
    notFound()
  }

  return (
    <TourClient
      initialTour={tour}
      site={site}
      allLocations={locationsRes.docs || []}
      allTours={allToursRes.docs || []}
      locale={locale}
    />
  )
}
