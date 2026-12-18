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

export function TourClient({
  initialTour,
  site,
  allLocations,
  allTours,
  locale,
}: {
  initialTour: any
  site: any
  allLocations: any[]
  allTours: any[]
  locale: 'en' | 'es'
}) {
  const { data: tour } = useLivePreview({
    initialData: initialTour,
    serverURL: typeof window !== 'undefined' ? window.location.origin : '',
    depth: 2,
  })

  useEffect(() => {
    const el = document.querySelector('#related-swiper')
    if (!el) return
    const swiper = new Swiper('#related-swiper', {
      modules: [Navigation],
      slidesPerView: 1,
      spaceBetween: 24,
      breakpoints: { 768: { slidesPerView: 4 } },
      navigation: { prevEl: '#related-prev', nextEl: '#related-next' },
    })
    return () => swiper.destroy(true, true)
  }, [])

  const locObj = typeof tour.location === 'object' && tour.location ? tour.location : null
  const otherTours = allTours.filter((t) => t.id !== tour.id).slice(0, 3)
  const galleryImages = Array.isArray(tour.gallery)
    ? tour.gallery.map((g: any) => getMediaUrl(g.image)).filter((u: string) => Boolean(u))
    : []

  const mainImage = galleryImages[0] || ''
  const extraImages = galleryImages.slice(1)
  const siteLogoUrl = getMediaUrl(site.logo) || '/sky-riders-native.svg'
  const siteProps = { ...site, logoUrl: siteLogoUrl }

  return (
    <>
      <Navbar
        locations={allLocations.map((l) => ({ id: l.id, title: l.title, slug: l.slug }))}
        site={siteProps}
        lang={locale}
      />

      <section id="tour-hero-section" className="w-full px-6 md:px-12 pt-0 pb-12 flex flex-col gap-6">
        <div className="w-full text-sm text-[#4a5e79]">
          <Link href="/" className="hover:underline">{site.navHomeLabel}</Link> /{' '}
          {locObj ? (
            <>
              <Link href={`/locations/${locObj.slug}`} className="hover:underline">
                {locObj.title}
              </Link>{' '}
              /{' '}
            </>
          ) : null}
          <strong className="text-[#0f2a4d]" data-cms-field="title">{tour.title}</strong>
        </div>

        <div id="tour-split" className="relative w-full flex flex-col md:flex-row gap-8">
          <div data-cms-field="gallery" className="flex-1 min-w-0 flex flex-col gap-4">
            <div
              className="w-full aspect-square rounded-2xl bg-cover bg-center bg-[#f0ece2]"
              style={mainImage ? { backgroundImage: `url('${mainImage}')` } : undefined}
            ></div>

            <div className="hidden md:flex w-full flex-col gap-4">
              {extraImages.map((url: string, idx: number) => (
                <div
                  key={idx}
                  className="w-full aspect-[4/3] rounded-xl bg-cover bg-center bg-[#f0ece2]"
                  style={{ backgroundImage: `url('${url}')` }}
                ></div>
              ))}
            </div>
          </div>

          <div id="tour-info-wrapper" className="flex-1 min-w-0 relative">
            <div id="tour-info-col" className="flex flex-col gap-8">
              <div className="flex flex-col items-start gap-6">
                <div className="flex flex-col gap-1">
                  <h1 data-cms-field="title" className="text-3xl md:text-5xl font-bold">{tour.title}</h1>
                  <span data-cms-field="airport" className="text-sm text-[#4a5e79]">
                    {tour.departurePrefix} {tour.airport}
                  </span>
                  <h2 data-cms-field="priceDisplay" className="text-2xl md:text-3xl font-bold mt-2">
                    {tour.priceDisplay || `From $${tour.price} + tax / person`}
                  </h2>
                </div>

                <div className="w-full flex flex-col md:flex-row md:flex-wrap items-center gap-4">
                  <a
                    href="#request-form"
                    data-cms-field="requestBtnText"
                    className="w-full md:w-auto text-center bg-[#0f2a4d] hover:bg-[#143a66] text-white font-bold text-base px-7 py-4 rounded-full transition"
                  >
                    {tour.requestBtnText}
                  </a>
                  <a
                    href={site.whatsappUrl || '#contact'}
                    data-cms-field="whatsappBtnText"
                    className="w-full md:w-auto text-center bg-[#f6a623] hover:bg-[#ffac4c] text-[#0f2a4d] font-bold text-base px-7 py-4 rounded-full transition"
                  >
                    {tour.whatsappBtnText}
                  </a>
                </div>
              </div>

              <div className="flex flex-col gap-6">
                <div className="flex flex-col gap-2">
                  <h3 data-cms-field="tagline" className="text-xl font-bold">{tour.tagline}</h3>
                  <p data-cms-field="description" className="text-sm text-[#4a5e79]">{tour.description}</p>
                </div>

                {Array.isArray(tour.highlights) && tour.highlights.length > 0 && (
                  <div data-cms-field="highlights" className="flex flex-col gap-2">
                    <h3 data-cms-field="highlightsHeading" className="text-base font-bold">{tour.highlightsHeading}</h3>
                    <div className="flex flex-wrap gap-2">
                      {tour.highlights.map((h: any, idx: number) => (
                        <span
                          key={h.id || idx}
                          className="px-4 py-1.5 rounded-full bg-[#f0ece2] border border-[#ded8cc] text-[#0f2a4d] text-xs font-medium"
                        >
                          {h.label}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                <div data-cms-field="includesNote" className="text-xs text-[#4a5e79]">{tour.includesNote}</div>

                <div data-cms-field="infoItems" className="w-full flex flex-col sm:flex-row flex-wrap gap-4">
                  {Array.isArray(tour.infoItems) && tour.infoItems.length > 0 ? (
                    tour.infoItems.map((item: any, idx: number) => (
                      <div key={item.id || idx} className="flex-1 min-w-[180px] flex items-center gap-3 p-4 rounded-xl">
                        <div className="w-auto shrink-0 text-[#f6a623]">
                          {item.icon === 'pin' ? (
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" d="M12 21s-6-5.686-6-10a6 6 0 1112 0c0 4.314-6 10-6 10z" />
                              <circle cx="12" cy="11" r="2" />
                            </svg>
                          ) : item.icon === 'users' ? (
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" />
                              <circle cx="9" cy="7" r="4" />
                            </svg>
                          ) : item.icon === 'shield' ? (
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                            </svg>
                          ) : item.icon === 'camera' ? (
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" d="M23 19a2 2 0 01-2 2H3a2 2 0 01-2-2V8a2 2 0 012-2h4l2-3h6l2 3h4a2 2 0 012 2z" />
                              <circle cx="12" cy="13" r="4" />
                            </svg>
                          ) : (
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                              <circle cx="12" cy="12" r="9" />
                              <path strokeLinecap="round" strokeLinejoin="round" d="M12 7v5l3 3" />
                            </svg>
                          )}
                        </div>
                        <div className="flex flex-col">
                          <span className="text-xs text-[#4a5e79]">{item.label}</span>
                          <strong className="text-sm font-bold">{item.description}</strong>
                        </div>
                      </div>
                    ))
                  ) : (
                    <>
                      <div className="flex-1 flex items-center gap-3 p-4 rounded-xl">
                        <div className="w-auto shrink-0 text-[#f6a623]">
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                            <circle cx="12" cy="12" r="9" />
                            <path strokeLinecap="round" strokeLinejoin="round" d="M12 7v5l3 3" />
                          </svg>
                        </div>
                        <div className="flex flex-col">
                          <span data-cms-field="durationLabel" className="text-xs text-[#4a5e79]">{tour.durationLabel}</span>
                          <strong data-cms-field="duration" className="text-sm font-bold">{tour.duration}</strong>
                        </div>
                      </div>

                      <div className="flex-1 flex items-center gap-3 p-4 rounded-xl">
                        <div className="w-auto shrink-0 text-[#f6a623]">
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M12 21s-6-5.686-6-10a6 6 0 1112 0c0 4.314-6 10-6 10z" />
                            <circle cx="12" cy="11" r="2" />
                          </svg>
                        </div>
                        <div className="flex flex-col">
                          <span data-cms-field="departureLabel" className="text-xs text-[#4a5e79]">{tour.departureLabel}</span>
                          <strong data-cms-field="airport" className="text-sm font-bold">{tour.airport}</strong>
                        </div>
                      </div>
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="request-form" className="w-full px-6 md:px-12 py-12 flex flex-col md:flex-row gap-8">
        <form className="flex-1 bg-white border border-[#ded8cc] rounded-2xl p-6 md:p-8 flex flex-col gap-6">
          <div className="flex flex-col gap-1">
            <h2 data-cms-field="formHeading" className="text-2xl md:text-3xl font-bold">{tour.formHeading}</h2>
            <p data-cms-field="formSubtitle" className="text-sm text-[#4a5e79]">{tour.formSubtitle}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4" data-cms-field="formFields">
            {(Array.isArray(tour.formFields) ? tour.formFields : []).map((f: any, idx: number) => {
              const isFull = f.fieldType === 'textarea'
              return (
                <div key={f.id || idx} className={`flex flex-col gap-2 ${isFull ? 'md:col-span-2' : ''}`}>
                  <label className="text-sm font-bold">{f.label}</label>
                  {f.fieldType === 'select' ? (
                    <select
                      required={Boolean(f.required)}
                      className="w-full px-4 py-3 rounded-xl border border-[#ded8cc] text-sm bg-white"
                    >
                      {(f.options || '')
                        .split(',')
                        .map((o: string) => o.trim())
                        .filter(Boolean)
                        .map((opt: string, i: number) => (
                          <option key={i}>{opt}</option>
                        ))}
                    </select>
                  ) : f.fieldType === 'textarea' ? (
                    <textarea
                      rows={3}
                      required={Boolean(f.required)}
                      placeholder={f.placeholder || ''}
                      className="w-full px-4 py-3 rounded-xl border border-[#ded8cc] bg-white text-sm"
                    />
                  ) : (
                    <input
                      type={f.fieldType || 'text'}
                      required={Boolean(f.required)}
                      placeholder={f.placeholder || ''}
                      className="w-full px-4 py-3 rounded-xl border border-[#ded8cc] bg-white text-sm"
                    />
                  )}
                </div>
              )
            })}
          </div>

          <button
            type="submit"
            data-cms-field="formSubmitText"
            className="w-full bg-[#f6a623] hover:bg-[#ffac4c] text-[#0f2a4d] font-bold text-base py-4 rounded-full transition"
          >
            {tour.formSubmitText}
          </button>
        </form>

        <div className="w-full md:w-[38%] flex flex-col gap-6">
          <div data-cms-field="whatToBringItems" className="bg-white border border-[#ded8cc] rounded-2xl p-6 flex flex-col gap-3">
            <h3 data-cms-field="whatToBringHeading" className="text-xl font-bold">{tour.whatToBringHeading}</h3>
            <ul className="text-sm text-[#4a5e79] flex flex-col gap-2">
              {(Array.isArray(tour.whatToBringItems) ? tour.whatToBringItems : []).map((item: any, idx: number) => (
                <li key={item.id || idx}>• {item.item}</li>
              ))}
            </ul>
          </div>
          <div className="bg-[#102538] text-white rounded-2xl p-6 flex flex-col gap-4">
            <h3 data-cms-field="sameDayHeading" className="text-xl font-bold">{tour.sameDayHeading}</h3>
            <p data-cms-field="sameDayText" className="text-sm text-[#a9b8c4]">{tour.sameDayText}</p>
            <a
              href={site.whatsappUrl || '#contact'}
              data-cms-field="sameDayBtnText"
              className="w-fit bg-[#25d366] text-white font-bold text-sm px-6 py-3 rounded-full"
            >
              {tour.sameDayBtnText}
            </a>
          </div>
        </div>
      </section>

      <FaqSection faqs={tour.faqs || []} chrome={siteProps} />

      {otherTours.length > 0 && (
        <section className="w-full py-12 flex flex-col gap-8">
          <div className="w-full px-6 md:px-12 flex justify-between items-center gap-4">
            <h2 data-cms-field="relatedHeading" className="text-3xl md:text-5xl font-bold text-[#f6a623]">{tour.relatedHeading}</h2>
          </div>
          <div id="related-swiper" className="swiper w-full px-6 md:px-12">
            <div className="swiper-wrapper">
              {otherTours.map((t) => {
                const imgUrl =
                  Array.isArray(t.gallery) && t.gallery.length > 0 ? getMediaUrl(t.gallery[0].image) : ''

                return (
                  <Link
                    key={t.id}
                    href={`/tours/${t.slug}`}
                    className="swiper-slide bg-white rounded-2xl overflow-hidden flex flex-col border border-[#ded8cc]"
                  >
                    <div
                      className="w-full aspect-[4/3] bg-cover bg-center relative bg-[#f0ece2]"
                      style={imgUrl ? { backgroundImage: `url('${imgUrl}')` } : undefined}
                    >
                      <span className="absolute top-3 left-3 bg-[#fbf8f1] text-[#0f2a4d] text-xs font-bold px-3 py-1.5 rounded-full">
                        {t.duration}
                      </span>
                    </div>
                    <div className="p-5 flex justify-between items-center">
                      <h3 className="text-lg font-bold text-[#0f2a4d]">{t.title}</h3>
                      <span className="text-base font-bold text-[#f6a623]">${t.price}</span>
                    </div>
                  </Link>
                )
              })}
            </div>
          </div>
          <div className="w-full px-6 md:px-12 flex justify-end items-center gap-3">
            <button id="related-prev" type="button" aria-label="Previous" className="w-10 h-10 rounded-full border border-[#0f2a4d] text-[#0f2a4d] flex items-center justify-center transition">←</button>
            <button id="related-next" type="button" aria-label="Next" className="w-10 h-10 rounded-full border border-[#f6a623] bg-[#f6a623] text-[#0f2a4d] flex items-center justify-center transition">→</button>
          </div>
        </section>
      )}

      <Footer
        locations={allLocations.map((l) => ({ id: l.id, title: l.title, slug: l.slug }))}
        tours={allTours.map((t) => ({ id: t.id, title: t.title, slug: t.slug }))}
        site={siteProps}
      />
    </>
  )
}
