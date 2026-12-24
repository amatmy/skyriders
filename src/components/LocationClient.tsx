'use client'

import React, { useEffect } from 'react'
import Link from 'next/link'
import Swiper from 'swiper'
import { Navigation } from 'swiper/modules'
import 'swiper/css'
import { useLivePreview } from '@payloadcms/live-preview-react'
import { Navbar } from './Navbar'
import { FaqSection } from './FaqSection'
import { Footer } from './Footer'

function getMediaUrl(media: any): string {
  if (media && typeof media === 'object' && media.url) {
    return media.url
  }
  return ''
}

export function LocationClient({
  initialLocation,
  site,
  allLocations,
  tours,
  allTours,
  locale,
}: {
  initialLocation: any
  site: any
  allLocations: any[]
  tours: any[]
  allTours: any[]
  locale: 'en' | 'es'
}) {
  const { data: location } = useLivePreview({
    initialData: initialLocation,
    serverURL: typeof window !== 'undefined' ? window.location.origin : '',
    depth: 2,
  })

  useEffect(() => {
    const el = document.querySelector('#loc-tours-swiper')
    if (!el) return
    const swiper = new Swiper('#loc-tours-swiper', {
      modules: [Navigation],
      slidesPerView: 1,
      spaceBetween: 24,
      breakpoints: { 768: { slidesPerView: 3 } },
      navigation: { prevEl: '#loc-prev', nextEl: '#loc-next' },
    })
    return () => swiper.destroy(true, true)
  }, [])

  const heroBg = getMediaUrl(location.heroImage)
  const ctaBg = getMediaUrl(location.ctaBgImage) || heroBg
  const siteLogoUrl = getMediaUrl(site.logo) || '/sky-riders-native.svg'
  const siteProps = { ...site, logoUrl: siteLogoUrl }

  return (
    <>
      <Navbar
        locations={allLocations.map((l) => ({ id: l.id, title: l.title, slug: l.slug }))}
        site={siteProps}
        lang={locale}
      />

      <section id="first-section" data-section="Hero" className="w-full h-screen px-0 md:px-12 pt-0 pb-0 md:pb-12 flex">
        <div
          className="w-full h-full px-8 md:px-12 pt-24 md:pt-28 pb-10 rounded-none bg-cover bg-center text-white flex flex-col justify-end md:justify-between bg-[#102538]"
          style={heroBg ? { backgroundImage: `url('${heroBg}')` } : undefined}
        >
          <div className="w-full hidden md:flex justify-start">
            <span className="text-sm font-medium">
              <Link href="/" className="hover:underline">{site.navHomeLabel}</Link> / {location.breadcrumbPrefix} / {location.title}
            </span>
          </div>

          <div className="w-full flex flex-col gap-8">
            <div className="w-full flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
              <div className="flex flex-col gap-4">
                <h1 data-cms-field="title" className="text-4xl md:text-6xl font-bold leading-tight">{location.title}</h1>
                <div className="flex flex-nowrap items-center gap-3 md:gap-4">
                  <a
                    href="#tours"
                    data-cms-field="exploreBtnText"
                    className="bg-[#f6a623] hover:bg-[#ffac4c] text-[#0f2a4d] font-bold text-sm md:text-base px-4 md:px-7 py-3 md:py-4 rounded-full transition whitespace-nowrap"
                  >
                    {location.exploreBtnText}
                  </a>
                  <a
                    href={site.whatsappUrl || '#contact'}
                    data-cms-field="whatsappBtnText"
                    className="bg-[#25d366] hover:opacity-90 text-white font-bold text-sm md:text-base px-4 md:px-7 py-3 md:py-4 rounded-full transition whitespace-nowrap"
                  >
                    {location.whatsappBtnText}
                  </a>
                </div>
              </div>

              <div className="max-w-sm text-left md:text-right">
                <p data-cms-field="subtitle" className="text-base">{location.subtitle}</p>
              </div>
            </div>

            <div className="w-full flex flex-col md:flex-row items-center gap-6">
              <div className="hidden md:flex flex-1 min-w-0 w-full items-center gap-6">
                <div className="w-auto shrink-0 flex flex-col">
                  <span data-cms-field="durationRange" className="text-sm font-bold">{location.durationRange}</span>
                  <span data-cms-field="airport" className="text-xs">{location.airport}</span>
                </div>
                <div className="flex-1 h-px bg-white"></div>
              </div>

              <div className="w-auto shrink-0 flex items-center gap-3">
                <a
                  href="#tours"
                  className="flex items-center gap-2 border border-white text-white font-bold text-sm px-5 py-3 rounded-full"
                >
                  <span data-cms-field="allFlightsBtnText">{location.allFlightsBtnText}</span>
                </a>
                <a
                  href="#faq"
                  className="flex items-center gap-2 border border-white text-white font-bold text-sm px-5 py-3 rounded-full"
                >
                  <span data-cms-field="locationBtnText">{location.locationBtnText}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="tours" data-section="Available Flights" className="w-full h-auto py-12 flex flex-col gap-8">
        <div className="w-full px-6 md:px-12 flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
          <h2 data-cms-field="availableFlightsHeading" className="text-3xl md:text-5xl font-bold text-[#f6a623]">{location.availableFlightsHeading}</h2>
          <div className="flex flex-col items-start md:items-end gap-3">
            <p data-cms-field="availableFlightsSubtitle" className="text-sm">{location.availableFlightsSubtitle}</p>
            <a href="#tours" data-cms-field="availableFlightsCta" className="bg-[#f6a623] text-[#0f2a4d] font-bold text-sm px-6 py-3 rounded-full">
              {location.availableFlightsCta}
            </a>
          </div>
        </div>

        <div id="loc-tours-swiper" className="swiper w-full px-6 md:px-12">
          <div className="swiper-wrapper">
            {tours.map((tour) => {
              const imgUrl =
                Array.isArray(tour.gallery) && tour.gallery.length > 0
                  ? getMediaUrl(tour.gallery[0].image)
                  : ''

              return (
                <div
                  key={tour.id}
                  className="swiper-slide aspect-[9/16] md:aspect-[3/4] bg-white rounded-2xl overflow-hidden flex flex-col"
                >
                <div
                  className="w-full flex-1 bg-cover bg-center bg-[#f0ece2]"
                  style={imgUrl ? { backgroundImage: `url('${imgUrl}')` } : undefined}
                ></div>
                <div className="px-6 py-5 flex flex-col justify-between gap-6">
                  <div className="flex flex-col gap-2">
                    <span className="text-xs font-bold text-[#f6a623]">
                      {tour.duration} · ${tour.price}
                    </span>
                    <h3 className="text-xl font-bold text-[#0f2a4d]">{tour.title}</h3>
                    <p className="text-sm text-[#4a5e79]">{tour.tagline || tour.description}</p>
                  </div>
                  <div className="w-full flex justify-between items-center gap-4">
                    <div className="flex items-center gap-2">
                      <Link
                        href={`/tours/${tour.slug}`}
                        className="bg-[#f6a623] text-[#0f2a4d] font-bold text-xs px-4 py-2.5 rounded-full"
                      >
                        {location.tourCardViewText}
                      </Link>
                      <Link
                        href={`/tours/${tour.slug}#request-form`}
                        className="border border-[#0f2a4d] text-[#0f2a4d] bg-transparent font-bold text-xs px-4 py-2.5 rounded-full"
                      >
                        {location.tourCardBookText}
                      </Link>
                    </div>
                    <span className="text-lg font-bold text-[#0f2a4d]">${tour.price}</span>
                  </div>
                </div>
              </div>
            )
          })}
          </div>
        </div>

        <div className="w-full px-6 md:px-12 flex justify-end items-center gap-3">
          <button id="loc-prev" type="button" aria-label="Previous" className="w-10 h-10 rounded-full border border-[#0f2a4d] text-[#0f2a4d] flex items-center justify-center transition">←</button>
          <button id="loc-next" type="button" aria-label="Next" className="w-10 h-10 rounded-full border border-[#f6a623] bg-[#f6a623] text-[#0f2a4d] flex items-center justify-center transition">→</button>
        </div>
      </section>

      <section data-section="What Happens on the Day" className="w-full h-auto px-6 md:px-12 py-12 flex flex-col gap-8">
        <div className="w-full flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
          <h2 data-cms-field="dayHeading" className="text-3xl md:text-5xl font-bold">{location.dayHeading}</h2>
          <p data-cms-field="daySubtitle" className="text-sm max-w-sm">{location.daySubtitle}</p>
        </div>

        <div data-cms-field="daySteps" className="w-full flex flex-col md:flex-row gap-6">
          {(Array.isArray(location.daySteps) ? location.daySteps : []).map((step: any, idx: number) => (
            <div
              key={step.id || idx}
              className="flex-1 px-6 py-6 flex flex-col justify-between gap-4 bg-white border border-[#ded8cc] rounded-2xl"
            >
              <span className="text-3xl font-bold text-[#f6a623]">{step.stepNumber}</span>
              <div className="w-full h-px bg-[#ded8cc]"></div>
              <div className="flex flex-col gap-1">
                <h3 className="text-xl font-bold">{step.title}</h3>
                <p className="text-sm text-[#4a5e79]">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <FaqSection faqs={location.faqs || []} chrome={siteProps} />

      <section data-section="Final CTA Banner" className="w-full h-screen px-6 md:px-12 py-12 flex">
        <div
          className="w-full h-full px-8 py-16 rounded-3xl bg-cover bg-center text-white flex flex-col items-center justify-center text-center gap-6 bg-[#102538]"
          style={ctaBg ? { backgroundImage: `url('${ctaBg}')` } : undefined}
        >
          <h2 data-cms-field="ctaHeading" className="text-3xl md:text-5xl font-bold">{location.ctaHeading}</h2>
          <p data-cms-field="ctaSubtitle" className="text-base max-w-xl">{location.ctaSubtitle}</p>
          <div className="flex flex-wrap justify-center items-center gap-4">
            <a href="#tours" data-cms-field="ctaPrimaryBtnText" className="bg-[#f6a623] text-[#0f2a4d] font-bold text-base px-7 py-4 rounded-full">
              {location.ctaPrimaryBtnText}
            </a>
            <a
              href={site.whatsappUrl || '#contact'}
              data-cms-field="ctaWhatsappBtnText"
              className="bg-white/25 backdrop-blur-md text-white font-bold text-base px-7 py-4 rounded-full"
            >
              {location.ctaWhatsappBtnText}
            </a>
          </div>
        </div>
      </section>

      <Footer
        locations={allLocations.map((l) => ({ id: l.id, title: l.title, slug: l.slug }))}
        tours={allTours.map((t) => ({ id: t.id, title: t.title, slug: t.slug }))}
        site={siteProps}
      />
    </>
  )
}
