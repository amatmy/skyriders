import React from 'react'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getPayload } from 'payload'
import config from '@payload-config'
import { Navbar } from '../../../../components/Navbar'
import { FaqSection } from '../../../../components/FaqSection'
import { Footer } from '../../../../components/Footer'

export const dynamic = 'force-dynamic'

function getMediaUrl(media: any, fallback: string) {
  if (media && typeof media === 'object' && media.url) {
    return media.url
  }
  return fallback
}

export default async function TourPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const payload = await getPayload({ config })

  const [locationsRes, currentRes, allToursRes] = await Promise.all([
    payload.find({ collection: 'locations', limit: 50 }),
    payload.find({ collection: 'tours', where: { slug: { equals: slug } }, limit: 1, depth: 2 }),
    payload.find({ collection: 'tours', limit: 6, depth: 2 }),
  ])

  const tour = currentRes.docs?.[0]
  if (!tour) {
    notFound()
  }

  const locObj = typeof tour.location === 'object' && tour.location ? tour.location : null
  const otherTours = (allToursRes.docs || []).filter((t) => t.id !== tour.id).slice(0, 3)
  const galleryImages = Array.isArray(tour.gallery)
    ? tour.gallery
        .map((g: any) => getMediaUrl(g.image, ''))
        .filter((u: string) => Boolean(u))
    : []

  const mainImage =
    galleryImages[0] ||
    'https://images.unsplash.com/photo-1518182170546-07661fd94144?auto=format&fit=crop&w=1200&q=80'

  const extraImages =
    galleryImages.length > 1
      ? galleryImages.slice(1)
      : [
          'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80',
          'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=1200&q=80',
        ]

  return (
    <>
      <Navbar
        locations={(locationsRes.docs || []).map((l) => ({
          id: l.id,
          title: l.title,
          slug: l.slug,
        }))}
      />

      <section id="tour-hero-section" className="w-full px-6 md:px-12 pt-0 pb-12 flex flex-col gap-6">
        {/* Breadcrumb */}
        <div className="w-full text-sm text-[#4a5e79]">
          <Link href="/" className="hover:underline">Home</Link> /{' '}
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
              className="w-full aspect-square rounded-2xl bg-cover bg-center"
              style={{ backgroundImage: `url('${mainImage}')` }}
            ></div>

            <div className="hidden md:flex w-full flex-col gap-4">
              {extraImages.map((url: string, idx: number) => (
                <div
                  key={idx}
                  className="w-full aspect-[4/3] rounded-xl bg-cover bg-center"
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
                    Departs from {tour.airport || 'La Fortuna Airport (MRAN)'}
                  </span>
                  <h2 className="text-2xl md:text-3xl font-bold mt-2">
                    From ${tour.price} + tax / person
                  </h2>
                </div>

                <div className="w-full flex flex-col md:flex-row md:flex-wrap items-center gap-4">
                  <a
                    href="#request-form"
                    className="w-full md:w-auto text-center bg-[#0f2a4d] hover:bg-[#143a66] text-white font-bold text-base px-7 py-4 rounded-full transition"
                  >
                    Request This Tour
                  </a>
                  <a
                    href="#contact"
                    className="w-full md:w-auto text-center bg-[#f6a623] hover:bg-[#ffac4c] text-[#0f2a4d] font-bold text-base px-7 py-4 rounded-full transition"
                  >
                    WhatsApp Us
                  </a>
                </div>
              </div>

              <div className="flex flex-col gap-6">
                <div className="flex flex-col gap-2">
                  <h3 className="text-xl font-bold">{tour.tagline || 'A Different Side of Costa Rica.'}</h3>
                  <p className="text-sm text-[#4a5e79]">
                    {tour.description ||
                      'Glide past iconic volcanoes and lush Costa Rican rainforest canopy in an open-cockpit ultralight.'}
                  </p>
                </div>

                {Array.isArray(tour.highlights) && tour.highlights.length > 0 && (
                  <div className="flex flex-col gap-2">
                    <h3 className="text-base font-bold">Highlights</h3>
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

                <div className="text-xs text-[#4a5e79]">
                  Includes safety briefing, intercom headset, and flight gear.
                </div>

                <div className="w-full flex flex-col sm:flex-row gap-4">
                  <div className="flex-1 flex items-center gap-3 p-4 rounded-xl">
                    <div className="w-auto shrink-0 text-[#f6a623]">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                        <circle cx="12" cy="12" r="9" />
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 7v5l3 3" />
                      </svg>
                    </div>
                    <div className="flex flex-col">
                      <span className="text-xs text-[#4a5e79]">Duration</span>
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
                      <span className="text-xs text-[#4a5e79]">Departure</span>
                      <strong className="text-sm font-bold">{tour.airport || 'MRAN Airport'}</strong>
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
            <h2 className="text-2xl md:text-3xl font-bold">Request {tour.title}</h2>
            <p className="text-sm text-[#4a5e79]">Fill out your details and our team will confirm your flight schedule.</p>
          </div>

          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 flex flex-col gap-2">
              <label className="text-sm font-bold">Full Name</label>
              <input type="text" placeholder="Your full name" className="w-full px-4 py-3 rounded-xl border border-[#ded8cc] bg-white text-sm" />
            </div>
            <div className="flex-1 flex flex-col gap-2">
              <label className="text-sm font-bold">Phone Number</label>
              <input type="tel" placeholder="+506 0000 0000" className="w-full px-4 py-3 rounded-xl border border-[#ded8cc] bg-white text-sm" />
            </div>
          </div>

          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 flex flex-col gap-2">
              <label className="text-sm font-bold">Email</label>
              <input type="email" placeholder="you@example.com" className="w-full px-4 py-3 rounded-xl border border-[#ded8cc] bg-white text-sm" />
            </div>
            <div className="flex-1 flex flex-col gap-2">
              <label className="text-sm font-bold">Date</label>
              <input type="date" className="w-full px-4 py-3 rounded-xl border border-[#ded8cc] bg-white text-sm" />
            </div>
          </div>

          <button type="submit" className="w-full bg-[#f6a623] hover:bg-[#ffac4c] text-[#0f2a4d] font-bold text-base py-4 rounded-full transition">
            Request Flight
          </button>
        </form>

        <div className="w-full md:w-[38%] flex flex-col gap-6">
          <div className="bg-white border border-[#ded8cc] rounded-2xl p-6 flex flex-col gap-3">
            <h3 className="text-xl font-bold">What to Bring</h3>
            <ul className="text-sm text-[#4a5e79] flex flex-col gap-2">
              <li>• Closed-toe shoes</li>
              <li>• Light jacket or windbreaker</li>
              <li>• Sunglasses &amp; camera with strap</li>
            </ul>
          </div>
          <div className="bg-[#102538] text-white rounded-2xl p-6 flex flex-col gap-4">
            <h3 className="text-xl font-bold">Same-Day Flight?</h3>
            <p className="text-sm text-[#a9b8c4]">Message our flight desk directly on WhatsApp for immediate availability.</p>
            <a href="#contact" className="w-fit bg-[#25d366] text-white font-bold text-sm px-6 py-3 rounded-full">
              WhatsApp Us
            </a>
          </div>
        </div>
      </section>

      <FaqSection faqs={tour.faqs || []} />

      {otherTours.length > 0 && (
        <section className="w-full px-6 md:px-12 py-12 flex flex-col gap-8">
          <h2 className="text-3xl md:text-5xl font-bold text-[#f6a623]">You Might Also Like</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {otherTours.map((t) => {
              const firstImg =
                Array.isArray(t.gallery) && t.gallery.length > 0
                  ? getMediaUrl(t.gallery[0].image, '')
                  : ''
              const imgUrl =
                firstImg ||
                'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=80'

              return (
                <Link
                  key={t.id}
                  href={`/tours/${t.slug}`}
                  className="bg-white rounded-2xl overflow-hidden flex flex-col border border-[#ded8cc]"
                >
                  <div
                    className="w-full aspect-[4/3] bg-cover bg-center relative"
                    style={{ backgroundImage: `url('${imgUrl}')` }}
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
        tours={(allToursRes.docs || []).map((t) => ({
          id: t.id,
          title: t.title,
          slug: t.slug,
        }))}
      />
    </>
  )
}
