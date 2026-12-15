import React from 'react'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getPayload } from 'payload'
import config from '@payload-config'
import { Navbar } from '../../../../components/Navbar'
import { FaqSection } from '../../../../components/FaqSection'
import { Footer } from '../../../../components/Footer'

export const dynamic = 'force-dynamic'

function getMediaUrl(media: any): string {
  if (media && typeof media === 'object' && media.url) {
    return media.url
  }
  return ''
}

export default async function TourPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const payload = await getPayload({ config })

  const [site, locationsRes, currentRes, allToursRes] = await Promise.all([
    payload.findGlobal({ slug: 'site', depth: 2 }),
    payload.find({ collection: 'locations', limit: 50, depth: 1 }),
    payload.find({ collection: 'tours', where: { slug: { equals: slug } }, limit: 1, depth: 2 }),
    payload.find({ collection: 'tours', limit: 50, depth: 2 }),
  ])

  const tour = currentRes.docs?.[0]
  if (!tour) {
    notFound()
  }

  const locObj = typeof tour.location === 'object' && tour.location ? tour.location : null
  const allTours = allToursRes.docs || []
  const otherTours = allTours.filter((t) => t.id !== tour.id).slice(0, 3)
  const galleryImages = Array.isArray(tour.gallery)
    ? tour.gallery
        .map((g: any) => getMediaUrl(g.image))
        .filter((u: string) => Boolean(u))
    : []

  const mainImage = galleryImages[0] || ''
  const extraImages = galleryImages.slice(1)
  const siteLogoUrl = getMediaUrl(site.logo) || '/sky-riders-native.svg'
  const siteProps = { ...site, logoUrl: siteLogoUrl }

  return (
    <>
      <Navbar
        locations={(locationsRes.docs || []).map((l) => ({
          id: l.id,
          title: l.title,
          slug: l.slug,
        }))}
        site={siteProps}
      />

      <section id="tour-hero-section" className="w-full px-6 md:px-12 pt-0 pb-12 flex flex-col gap-6">
        {/* Breadcrumb */}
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
          <strong className="text-[#0f2a4d]">{tour.title}</strong>
        </div>

        {/* Split Layout */}
        <div id="tour-split" className="relative w-full flex flex-col md:flex-row gap-8">
          {/* Left Div: 1:1 Main Image + Full-width stacked 4:3 images */}
          <div className="flex-1 min-w-0 flex flex-col gap-4">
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

          {/* Right Div */}
          <div id="tour-info-wrapper" className="flex-1 min-w-0 relative">
            <div id="tour-info-col" className="flex flex-col gap-8">
              <div className="flex flex-col items-start gap-6">
                <div className="flex flex-col gap-1">
                  <h1 className="text-3xl md:text-5xl font-bold">{tour.title}</h1>
                  <span className="text-sm text-[#4a5e79]">
                    {tour.departurePrefix} {tour.airport}
                  </span>
                  <h2 className="text-2xl md:text-3xl font-bold mt-2">
                    {tour.priceDisplay || `From $${tour.price} + tax / person`}
                  </h2>
                </div>

                <div className="w-full flex flex-col md:flex-row md:flex-wrap items-center gap-4">
                  <a
                    href="#request-form"
                    className="w-full md:w-auto text-center bg-[#0f2a4d] hover:bg-[#143a66] text-white font-bold text-base px-7 py-4 rounded-full transition"
                  >
                    {tour.requestBtnText}
                  </a>
                  <a
                    href={site.whatsappUrl || '#contact'}
                    className="w-full md:w-auto text-center bg-[#f6a623] hover:bg-[#ffac4c] text-[#0f2a4d] font-bold text-base px-7 py-4 rounded-full transition"
                  >
                    {tour.whatsappBtnText}
                  </a>
                </div>
              </div>

              <div className="flex flex-col gap-6">
                <div className="flex flex-col gap-2">
                  <h3 className="text-xl font-bold">{tour.tagline}</h3>
                  <p className="text-sm text-[#4a5e79]">{tour.description}</p>
                </div>

                {Array.isArray(tour.highlights) && tour.highlights.length > 0 && (
                  <div className="flex flex-col gap-2">
                    <h3 className="text-base font-bold">{tour.highlightsHeading}</h3>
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

                <div className="text-xs text-[#4a5e79]">{tour.includesNote}</div>

                <div className="w-full flex flex-col sm:flex-row gap-4">
                  <div className="flex-1 flex items-center gap-3 p-4 rounded-xl">
                    <div className="w-auto shrink-0 text-[#f6a623]">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                        <circle cx="12" cy="12" r="9" />
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 7v5l3 3" />
                      </svg>
                    </div>
                    <div className="flex flex-col">
                      <span className="text-xs text-[#4a5e79]">{tour.durationLabel}</span>
                      <strong className="text-sm font-bold">{tour.duration}</strong>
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
                      <span className="text-xs text-[#4a5e79]">{tour.departureLabel}</span>
                      <strong className="text-sm font-bold">{tour.airport}</strong>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Second Section: Request Form + What to Bring & Same-Day WhatsApp */}
      <section id="request-form" className="w-full px-6 md:px-12 py-12 flex flex-col md:flex-row gap-8">
        <form className="flex-1 bg-white border border-[#ded8cc] rounded-2xl p-6 md:p-8 flex flex-col gap-6">
          <div className="flex flex-col gap-1">
            <h2 className="text-2xl md:text-3xl font-bold">{tour.formHeading}</h2>
            <p className="text-sm text-[#4a5e79]">{tour.formSubtitle}</p>
          </div>

          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 flex flex-col gap-2">
              <label className="text-sm font-bold">{tour.formNameLabel}</label>
              <input
                type="text"
                placeholder={tour.formNamePlaceholder || ''}
                className="w-full px-4 py-3 rounded-xl border border-[#ded8cc] bg-white text-sm"
              />
            </div>
            <div className="flex-1 flex flex-col gap-2">
              <label className="text-sm font-bold">{tour.formPhoneLabel}</label>
              <input
                type="tel"
                placeholder={tour.formPhonePlaceholder || ''}
                className="w-full px-4 py-3 rounded-xl border border-[#ded8cc] bg-white text-sm"
              />
            </div>
          </div>

          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 flex flex-col gap-2">
              <label className="text-sm font-bold">{tour.formTourLabel}</label>
              <select
                defaultValue={tour.slug}
                className="w-full px-4 py-3 rounded-xl border border-[#ded8cc] text-sm bg-white"
              >
                {allTours.map((t) => (
                  <option key={t.id} value={t.slug}>
                    {t.title} ({t.duration})
                  </option>
                ))}
              </select>
            </div>
            <div className="flex-1 flex flex-col gap-2">
              <label className="text-sm font-bold">{tour.formTimeLabel}</label>
              <select className="w-full px-4 py-3 rounded-xl border border-[#ded8cc] text-sm bg-white">
                {(Array.isArray(tour.timeSlots) ? tour.timeSlots : []).map((s: any, idx: number) => (
                  <option key={s.id || idx}>{s.slot}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 flex flex-col gap-2">
              <label className="text-sm font-bold">{tour.formEmailLabel}</label>
              <input
                type="email"
                placeholder={tour.formEmailPlaceholder || ''}
                className="w-full px-4 py-3 rounded-xl border border-[#ded8cc] bg-white text-sm"
              />
            </div>
            <div className="flex-1 flex flex-col gap-2">
              <label className="text-sm font-bold">{tour.formPassengersLabel}</label>
              <select className="w-full px-4 py-3 rounded-xl border border-[#ded8cc] text-sm bg-white">
                {(Array.isArray(tour.passengerOptions) ? tour.passengerOptions : []).map((p: any, idx: number) => (
                  <option key={p.id || idx}>{p.label}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 flex flex-col gap-2">
              <label className="text-sm font-bold">{tour.formDateLabel}</label>
              <input type="date" className="w-full px-4 py-3 rounded-xl border border-[#ded8cc] bg-white text-sm" />
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-[#f6a623] hover:bg-[#ffac4c] text-[#0f2a4d] font-bold text-base py-4 rounded-full transition"
          >
            {tour.formSubmitText}
          </button>
        </form>

        <div className="w-full md:w-[38%] flex flex-col gap-6">
          <div className="bg-white border border-[#ded8cc] rounded-2xl p-6 flex flex-col gap-3">
            <h3 className="text-xl font-bold">{tour.whatToBringHeading}</h3>
            <ul className="text-sm text-[#4a5e79] flex flex-col gap-2">
              {(Array.isArray(tour.whatToBringItems) ? tour.whatToBringItems : []).map((item: any, idx: number) => (
                <li key={item.id || idx}>• {item.item}</li>
              ))}
            </ul>
          </div>
          <div className="bg-[#102538] text-white rounded-2xl p-6 flex flex-col gap-4">
            <h3 className="text-xl font-bold">{tour.sameDayHeading}</h3>
            <p className="text-sm text-[#a9b8c4]">{tour.sameDayText}</p>
            <a
              href={site.whatsappUrl || '#contact'}
              className="w-fit bg-[#25d366] text-white font-bold text-sm px-6 py-3 rounded-full"
            >
              {tour.sameDayBtnText}
            </a>
          </div>
        </div>
      </section>

      <FaqSection faqs={tour.faqs || []} chrome={siteProps} />

      {otherTours.length > 0 && (
        <section className="w-full px-6 md:px-12 py-12 flex flex-col gap-8">
          <h2 className="text-3xl md:text-5xl font-bold text-[#f6a623]">{tour.relatedHeading}</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {otherTours.map((t) => {
              const imgUrl =
                Array.isArray(t.gallery) && t.gallery.length > 0
                  ? getMediaUrl(t.gallery[0].image)
                  : ''

              return (
                <Link
                  key={t.id}
                  href={`/tours/${t.slug}`}
                  className="bg-white rounded-2xl overflow-hidden flex flex-col border border-[#ded8cc]"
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
        </section>
      )}

      <Footer
        locations={(locationsRes.docs || []).map((l) => ({
          id: l.id,
          title: l.title,
          slug: l.slug,
        }))}
        tours={allTours.map((t) => ({
          id: t.id,
          title: t.title,
          slug: t.slug,
        }))}
        site={siteProps}
      />
    </>
  )
}
