import React from 'react'
import type { Metadata } from 'next'
import { getPayload } from 'payload'
import config from '@payload-config'
import { HomeClient } from '../../components/HomeClient'

export const dynamic = 'force-dynamic'

export async function generateMetadata({
  searchParams,
}: {
  searchParams: Promise<{ lang?: string }>
}): Promise<Metadata> {
  const { lang } = await searchParams
  const locale = lang === 'es' ? 'es' : 'en'
  const payload = await getPayload({ config })
  const home: any = await payload.findGlobal({ slug: 'home', depth: 1, locale })
  return {
    title: home?.seoTitle || 'SkyRiders — Scenic Flights Costa Rica',
    description: home?.seoDescription || undefined,
    keywords: home?.seoKeywords || undefined,
  }
}

export default async function HomePage({
  searchParams,
}: {
  searchParams: Promise<{ lang?: string }>
}) {
  const { lang } = await searchParams
  const locale = lang === 'es' ? 'es' : 'en'
  const payload = await getPayload({ config })
  const [navbar, faqChrome, footer, home, locationsRes, toursRes] = await Promise.all([
    payload.findGlobal({ slug: 'navbar', depth: 2, locale }),
    payload.findGlobal({ slug: 'faq-chrome', depth: 2, locale }),
    payload.findGlobal({ slug: 'footer', depth: 2, locale }),
    payload.findGlobal({ slug: 'home', depth: 2, locale }),
    payload.find({ collection: 'locations', limit: 50, depth: 2, locale }),
    payload.find({ collection: 'tours', limit: 50, depth: 2, locale }),
  ])
  const site = { ...navbar, ...faqChrome, ...footer }

  return (
    <HomeClient
      initialHome={home}
      site={site}
      locations={locationsRes.docs || []}
      tours={toursRes.docs || []}
      locale={locale}
    />
  )
}
