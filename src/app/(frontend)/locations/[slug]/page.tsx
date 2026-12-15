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

export default async function LocationPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const payload = await getPayload({ config })

  const [locationsRes, currentRes, allToursRes] = await Promise.all([
    payload.find({ collection: 'locations', limit: 50 }),
    payload.find({ collection: 'locations', where: { slug: { equals: slug } }, limit: 1 }),
    payload.find({ collection: 'tours', limit: 50, depth: 1 }),
  ])

  const location = currentRes.docs?.[0]
  if (!location) {
    notFound()
  }

  const toursRes = await payload.find({
    collection: 'tours',
    where: { location: { equals: location.id } },
    limit: 50,
    depth: 2,
  })
  const tours = toursRes.docs || []

  const heroBg = getMediaUrl(
    location.heroImage,
    'https://images.unsplash.com/photo-1518182170546-07661fd94144?auto=format&fit=crop&w=1920&q=80'
  )

  return (
    <>
      <Navbar
        locations={(locationsRes.docs || []).map((l) => ({
          id: l.id,
          title: l.title,
          slug: l.slug,
        }))}
      />

      {/* First Section: Rounded-3xl Hero Card */}
      <section id="first-section" className="w-full h-screen px-4 md:px-12 pt-0 pb-8 md:pb-12 flex">
        <div
          className="w-full h-full px-8 md:px-12 py-10 rounded-3xl bg-cover bg-center text-white flex flex-col justify-between"
          style={{ backgroundImage: `url('${heroBg}')` }}
        >
          <div className="w-full flex justify-start">
            <span className="text-sm font-medium">
              <Link href="/" className="hover:underline">Home</Link> / Locations / {location.title}
            </span>
          </div>

          <div className="w-full flex flex-col gap-8">
            <div className="w-full flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
              <div className="flex flex-col gap-4">
                <h1 className="text-4xl md:text-6xl font-bold leading-tight">{location.title}</h1>
                <div className="flex flex-nowrap items-center gap-3 md:gap-4">
                  <a
                    href="#tours"
                    className="bg-[#f6a623] hover:bg-[#ffac4c] text-[#0f2a4d] font-bold text-sm md:text-base px-4 md:px-7 py-3 md:py-4 rounded-full transition whitespace-nowrap"
                  >
                    Explore Tours
                  </a>
                  <a
                    href="#contact"
                    className="bg-[#25d366] hover:opacity-90 text-white font-bold text-sm md:text-base px-4 md:px-7 py-3 md:py-4 rounded-full transition whitespace-nowrap"
                  >
                    WhatsApp Us
                  </a>
                </div>
              </div>

              <div className="max-w-sm text-left md:text-right">
                <p className="text-base">
                  {location.subtitle ||
                    'Soar above iconic volcanoes and lush rainforest canopy in an open-cockpit ultralight.'}
                </p>
              </div>
            </div>

            <div className="w-full flex flex-col md:flex-row items-center gap-6">
              <div className="hidden md:flex flex-1 min-w-0 w-full items-center gap-6">
                <div className="w-auto shrink-0 flex flex-col">
                  <span className="text-sm font-bold">{location.durationRange || '10–60 min'}</span>
                  <span className="text-xs">{location.airport || 'La Fortuna Airport (MRAN)'}</span>
                </div>
                <div className="flex-1 h-px bg-white"></div>
              </div>

              <div className="w-auto shrink-0 flex items-center gap-3">
                <a
                  href="#tours"
                  className="flex items-center gap-2 border border-white text-white font-bold text-sm px-5 py-3 rounded-full"
                >
                  <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <circle cx="12" cy="12" r="9" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 7v5l3 3" />
                  </svg>
                  <span>All Flights</span>
                </a>
                <a
                  href="#faq"
                  className="flex items-center gap-2 border border-white text-white font-bold text-sm px-5 py-3 rounded-full"
                >
                  <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 21s-6-5.686-6-10a6 6 0 1112 0c0 4.314-6 10-6 10z" />
                    <circle cx="12" cy="11" r="2" />
                  </svg>
                  <span>Location</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Second Section: Available Flights */}
      <section id="tours" className="w-full h-auto px-6 md:px-12 py-12 flex flex-col gap-8">
        <div className="w-full flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
          <h2 className="text-3xl md:text-5xl font-bold text-[#f6a623]">Available Flights</h2>
          <div className="flex flex-col items-start md:items-end gap-3">
            <p className="text-sm">Choose your flight duration over {location.title}.</p>
            <a href="#tours" className="bg-[#f6a623] text-[#0f2a4d] font-bold text-sm px-6 py-3 rounded-full">
              Book a Flight
            </a>
          </div>
        </div>

        {tours.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full">
            {tours.map((tour) => {
              const firstImg =
                Array.isArray(tour.gallery) && tour.gallery.length > 0
                  ? getMediaUrl(tour.gallery[0].image, '')
                  : ''
              const imgUrl =
                firstImg ||
                'https://images.unsplash.com/photo-1518182170546-07661fd94144?auto=format&fit=crop&w=900&q=80'

              return (
                <div
                  key={tour.id}
                  className="aspect-[9/16] md:aspect-[3/4] bg-white rounded-2xl overflow-hidden flex flex-col"
                >
                  <div
                    className="w-full flex-1 bg-cover bg-center"
                    style={{ backgroundImage: `url('${imgUrl}')` }}
                  ></div>
                  <div className="px-6 py-5 flex flex-col justify-between gap-6">
                    <div className="flex flex-col gap-2">
                      <span className="text-xs font-bold uppercase text-[#f6a623]">
                        {tour.duration} · ${tour.price}
                      </span>
                      <h3 className="text-xl font-bold text-[#0f2a4d]">{tour.title}</h3>
                      <p className="text-sm text-[#4a5e79]">
                        {tour.tagline || tour.description || 'Scenic ultralight flight.'}
                      </p>
                      {Array.isArray(tour.highlights) && tour.highlights.length > 0 && (
                        <div className="flex flex-wrap gap-2 mt-1">
                          {tour.highlights.slice(0, 2).map((h: any, i: number) => (
                            <span
                              key={h.id || i}
                              className="px-3 py-1 rounded-full bg-[#f0ece2] text-xs font-medium text-[#0f2a4d]"
                            >
                              {h.label}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                    <div className="w-full flex justify-between items-center gap-4">
                      <div className="flex items-center gap-2">
                        <Link
                          href={`/tours/${tour.slug}`}
                          className="bg-[#f6a623] text-[#0f2a4d] font-bold text-xs px-4 py-2.5 rounded-full"
                        >
                          View
                        </Link>
                        <Link
                          href={`/tours/${tour.slug}#request-form`}
                          className="border border-[#0f2a4d] text-[#0f2a4d] bg-transparent font-bold text-xs px-4 py-2.5 rounded-full"
                        >
                          Book
                        </Link>
                      </div>
                      <span className="text-lg font-bold text-[#0f2a4d]">${tour.price}</span>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        ) : (
          <p className="text-[#4a5e79]">No flights assigned to this location yet.</p>
        )}
      </section>

      {/* Third Section: What happens on the day */}
      <section className="w-full h-auto px-6 md:px-12 py-12 flex flex-col gap-8">
        <div className="w-full flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
          <h2 className="text-3xl md:text-5xl font-bold">What happens on the day</h2>
          <p className="text-sm max-w-sm">From booking to takeoff, here is what to expect on your flight day.</p>
        </div>

        <div className="w-full flex flex-col md:flex-row gap-6">
          <div className="flex-1 px-6 py-6 flex flex-col justify-between gap-4 bg-white border border-[#ded8cc] rounded-2xl">
            <span className="text-3xl font-bold text-[#f6a623]">01</span>
            <div className="w-full h-px bg-[#ded8cc]"></div>
            <div className="flex flex-col gap-1">
              <h3 className="text-xl font-bold">Book your flight</h3>
              <p className="text-sm text-[#4a5e79]">Choose your tour, preferred date, and confirm your take-off time.</p>
            </div>
          </div>
          <div className="flex-1 px-6 py-6 flex flex-col justify-between gap-4 bg-white border border-[#ded8cc] rounded-2xl">
            <span className="text-3xl font-bold text-[#f6a623]">02</span>
            <div className="w-full h-px bg-[#ded8cc]"></div>
            <div className="flex flex-col gap-1">
              <h3 className="text-xl font-bold">Meet at {location.airport || 'the Airport'}</h3>
              <p className="text-sm text-[#4a5e79]">Arrive 15 minutes before takeoff for your pilot briefing and gear check.</p>
            </div>
          </div>
          <div className="flex-1 px-6 py-6 flex flex-col justify-between gap-4 bg-white border border-[#ded8cc] rounded-2xl">
            <span className="text-3xl font-bold text-[#f6a623]">03</span>
            <div className="w-full h-px bg-[#ded8cc]"></div>
            <div className="flex flex-col gap-1">
              <h3 className="text-xl font-bold">Take off &amp; enjoy</h3>
              <p className="text-sm text-[#4a5e79]">Soar above {location.title} in an open-cockpit ultralight.</p>
            </div>
          </div>
        </div>
      </section>

      <FaqSection faqs={location.faqs || []} />

      {/* Fifth Section: Final CTA Banner */}
      <section className="w-full h-screen px-6 md:px-12 py-12 flex">
        <div
          className="w-full h-full px-8 py-16 rounded-3xl bg-cover bg-center text-white flex flex-col items-center justify-center text-center gap-6"
          style={{ backgroundImage: `url('${heroBg}')` }}
        >
          <h2 className="text-3xl md:text-5xl font-bold">Ready to Fly Over {location.title}?</h2>
          <p className="text-base max-w-xl">Book your open-cockpit ultralight flight today.</p>
          <div className="flex flex-wrap justify-center items-center gap-4">
            <a href="#tours" className="bg-[#f6a623] text-[#0f2a4d] font-bold text-base px-7 py-4 rounded-full">
              Book a Flight
            </a>
            <a href="#contact" className="bg-white/25 backdrop-blur-md text-white font-bold text-base px-7 py-4 rounded-full">
              WhatsApp Us
            </a>
          </div>
        </div>
      </section>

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
