import React from 'react'
import Link from 'next/link'
import { getPayload } from 'payload'
import config from '@payload-config'
import { Navbar } from '../../components/Navbar'
import { FaqSection } from '../../components/FaqSection'
import { Footer } from '../../components/Footer'

export const dynamic = 'force-dynamic'

function getMediaUrl(media: any, fallback: string) {
  if (media && typeof media === 'object' && media.url) {
    return media.url
  }
  return fallback
}

export default async function HomePage() {
  const payload = await getPayload({ config })
  const [home, locationsRes, toursRes] = await Promise.all([
    payload.findGlobal({ slug: 'home' }),
    payload.find({ collection: 'locations', limit: 50 }),
    payload.find({ collection: 'tours', limit: 50, depth: 2 }),
  ])

  const locations = locationsRes.docs || []
  const tours = toursRes.docs || []
  const heroBg = getMediaUrl(
    home.heroImage,
    'https://images.unsplash.com/photo-1508739773434-c26b3d09e071?auto=format&fit=crop&w=1920&q=80'
  )

  return (
    <>
      <Navbar locations={locations.map((l) => ({ id: l.id, title: l.title, slug: l.slug }))} />

      {/* First Section */}
      <section
        id="first-section"
        className="w-full h-screen flex flex-col justify-end gap-8 px-6 md:px-12 pb-10 bg-cover bg-center"
        style={{ backgroundImage: `url('${heroBg}')` }}
      >
        <div className="w-full flex flex-col gap-6">
          <h1 className="text-white text-4xl md:text-6xl font-bold leading-tight max-w-3xl">
            {home.heroTitle || 'Fly Above Costa Rica.'}
          </h1>
          <div className="flex flex-wrap items-center gap-4">
            <a
              href="#locations"
              className="bg-[#f6a623] hover:bg-[#ffac4c] text-[#0f2a4d] font-bold text-base px-7 py-4 rounded-full transition"
            >
              Book a Flight
            </a>
            <a
              href="#contact"
              className="bg-white/25 backdrop-blur-md text-white font-bold text-base px-7 py-4 rounded-full transition flex items-center gap-2"
            >
              <svg className="w-5 h-5 text-white shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M21 11.5a8.38 8.38 0 01-.9 3.8 8.5 8.5 0 01-7.6 4.7 8.38 8.38 0 01-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 01-.9-3.8 8.5 8.5 0 014.7-7.6 8.38 8.38 0 013.8-.9h.5a8.48 8.48 0 018 8v.5z"
                />
              </svg>
              <span>WhatsApp Us</span>
            </a>
          </div>
        </div>

        {/* Bottom Booking Bar */}
        <div className="w-full flex flex-col md:flex-row items-stretch gap-3">
          <div className="flex-1 min-w-0 flex flex-col md:flex-row items-stretch gap-3">
            <div className="relative flex-1">
              <div className="w-full flex items-center gap-3 px-4 py-3 bg-[#0f2a4d]/25 backdrop-blur-md rounded-2xl text-left">
                <div className="w-auto shrink-0 text-[#f6a623]">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 21s-6-5.686-6-10a6 6 0 1112 0c0 4.314-6 10-6 10z" />
                    <circle cx="12" cy="11" r="2" />
                  </svg>
                </div>
                <span className="flex-1 text-white font-medium text-sm">
                  {locations[0]?.title || 'La Fortuna / Arenal'}
                </span>
                <span className="text-white/70 text-xs">▾</span>
              </div>
            </div>
            <div className="relative flex-1">
              <div className="w-full flex items-center gap-3 px-4 py-3 bg-[#0f2a4d]/25 backdrop-blur-md rounded-2xl text-left">
                <div className="w-auto shrink-0 text-[#f6a623]">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <circle cx="12" cy="12" r="9" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 7v5l3 3" />
                  </svg>
                </div>
                <span className="flex-1 text-white font-medium text-sm">
                  {tours[0] ? `${tours[0].duration} — ${tours[0].title}` : '15 min — Intro Flight'}
                </span>
                <span className="text-white/70 text-xs">▾</span>
              </div>
            </div>
          </div>

          <div className="w-auto shrink-0 flex">
            <Link
              href={tours[0] ? `/tours/${tours[0].slug}` : '#locations'}
              className="w-full md:w-auto flex items-center justify-center gap-3 bg-white hover:bg-[#f0ece2] text-[#0f2a4d] font-bold text-sm px-8 py-3 rounded-full transition"
            >
              <div className="w-auto shrink-0 flex items-center">
                <svg className="w-5 h-5 text-[#f6a623]" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </div>
              <span>Book Tour</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Second Section: Choose Your Location */}
      <section id="locations" className="w-full h-auto px-6 md:px-12 py-12 flex flex-col gap-8">
        <div className="w-full h-auto flex items-center gap-6">
          <div className="flex flex-col shrink-0">
            <span className="text-sm font-bold uppercase">Scenic Flights</span>
            <h2 className="text-2xl md:text-4xl font-bold">Choose Your Location</h2>
          </div>
          <div className="flex-1 h-px bg-[#0f2a4d]"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full">
          {locations.map((loc) => {
            const imgUrl = getMediaUrl(
              loc.heroImage,
              'https://images.unsplash.com/photo-1518182170546-07661fd94144?auto=format&fit=crop&w=900&q=80'
            )
            return (
              <Link
                key={loc.id}
                href={`/locations/${loc.slug}`}
                className="aspect-[9/16] md:aspect-[3/2] px-6 py-6 flex flex-col justify-between bg-cover bg-center text-white rounded-2xl relative overflow-hidden group"
                style={{ backgroundImage: `url('${imgUrl}')` }}
              >
                <div className="w-full flex justify-end relative z-10">
                  <span className="text-xs font-bold uppercase">BOOK A FLIGHT</span>
                </div>
                <div className="w-full flex flex-col items-start gap-1 relative z-10">
                  <span className="text-xs uppercase">{loc.durationRange || '15–45 min'}</span>
                  <h3 className="text-2xl font-bold">{loc.title}</h3>
                  <span className="text-sm font-bold">VIEW</span>
                </div>
              </Link>
            )
          })}
        </div>

        <div className="w-full h-px bg-[#0f2a4d]"></div>
      </section>

      {/* Third Section: More Than a Flight */}
      <section
        className="w-full px-6 md:px-12 py-12 flex flex-col gap-8 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1920&q=80')",
        }}
      >
        <div className="w-full flex flex-col gap-3 text-white max-w-2xl">
          <span className="text-sm font-bold uppercase">THE SKY RIDERS EXPERIENCE</span>
          <h2 className="text-3xl md:text-5xl font-bold text-[#f6a623]">More Than a Flight.</h2>
          <p className="text-base">Open-cockpit ultralight flights over Costa Rica&apos;s most iconic landscapes.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full">
          {tours.slice(0, 3).map((tour) => (
            <Link
              key={tour.id}
              href={`/tours/${tour.slug}`}
              className="aspect-video px-6 py-6 flex flex-col justify-between bg-white text-[#0f2a4d] rounded-2xl hover:bg-[#f0ece2] transition"
            >
              <div className="flex-1 min-h-0 w-full flex flex-col items-start gap-2">
                <h3 className="text-xl font-bold">{tour.title}</h3>
                <p className="text-sm">{tour.tagline || `${tour.duration} · $${tour.price}`}</p>
              </div>
              <div className="w-full h-auto shrink-0 flex justify-end">
                <svg className="w-6 h-6 text-[#f6a623]" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Fourth Section: Stats */}
      <section className="w-full h-auto px-6 md:px-12 py-12 flex flex-col gap-8">
        <div className="w-full">
          <h2 className="text-2xl md:text-4xl font-bold">Sky Riders in Numbers</h2>
        </div>
        <div className="w-full flex flex-col md:flex-row justify-between gap-6">
          <div className="flex-1 flex flex-col gap-1">
            <div className="text-4xl md:text-6xl font-bold">20+</div>
            <div className="text-sm">Years in Aviation</div>
          </div>
          <div className="flex-1 flex flex-col gap-1">
            <div className="text-4xl md:text-6xl font-bold">DGAC</div>
            <div className="text-sm">Authorized Operator</div>
          </div>
          <div className="flex-1 flex flex-col gap-1">
            <div className="text-4xl md:text-6xl font-bold">Certified</div>
            <div className="text-sm">Licensed Pilots</div>
          </div>
          <div className="flex-1 flex flex-col gap-1">
            <div className="text-4xl md:text-6xl font-bold">Insured</div>
            <div className="text-sm">Every Aircraft</div>
          </div>
        </div>
      </section>

      {/* Fifth Section: Reviews */}
      <section id="reviews" className="w-full h-auto px-6 md:px-12 py-12 flex flex-col gap-8 bg-[#102538] text-white">
        <div className="w-full flex flex-col gap-3">
          <span className="text-sm font-bold uppercase text-white">REAL PEOPLE. REAL EXPERIENCES.</span>
          <div className="w-full flex flex-col md:flex-row md:items-center gap-4">
            <h2 className="flex-1 text-2xl md:text-4xl font-bold text-[#f6a623]">
              Don’t Just Take Our Word for It.
            </h2>
          </div>
        </div>

        <div className="w-full flex flex-col md:flex-row gap-6">
          <div className="flex-1 aspect-[5/4] px-6 py-6 flex flex-col justify-between bg-[#0f2a4d] text-white rounded-2xl">
            <div>
              <p className="text-base">“Unforgettable flight over Arenal Volcano! Smooth, safe, and breathtaking views.”</p>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-auto shrink-0">
                <img
                  src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80"
                  alt="Profile"
                  className="w-12 h-12 rounded-full object-cover"
                />
              </div>
              <div className="flex flex-col">
                <strong className="text-sm font-bold">Sarah M.</strong>
                <span className="text-xs">La Fortuna Flight</span>
              </div>
            </div>
          </div>

          <div
            className="flex-1 aspect-[5/4] px-6 py-6 flex flex-col justify-end bg-cover bg-center rounded-2xl"
            style={{
              backgroundImage:
                "url('https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=900&q=80')",
            }}
          >
            <button type="button" className="w-full bg-[#f6a623] text-[#0f2a4d] font-bold text-sm py-3 rounded-full">
              Real Guests, Real Views
            </button>
          </div>

          <div className="flex-1 aspect-[5/4] px-6 py-6 flex flex-col justify-between bg-white text-[#0f2a4d] rounded-2xl">
            <div className="flex flex-col gap-1">
              <h3 className="text-3xl font-bold">4.9 ★</h3>
              <span className="text-sm font-bold">Google Reviews</span>
            </div>
            <div>
              <p className="text-sm">
                Rated 5 stars by travelers from around the world flying over Arenal &amp; Manuel Antonio.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Sixth Section: Gallery */}
      <section className="w-full h-auto px-6 md:px-12 py-12 flex flex-col gap-8">
        <div className="w-full flex flex-col items-center text-center gap-2">
          <span className="text-sm font-bold uppercase">A GLIMPSE FROM ABOVE</span>
          <h2 className="text-2xl md:text-4xl font-bold text-[#f6a623]">This Could Be Your View.</h2>
          <p className="text-base">No windows. No crowds. Just you, the open sky and Costa Rica below.</p>
        </div>

        <div className="w-full flex gap-6 overflow-x-auto scroll-smooth">
          <div
            className="w-[46%] md:w-[calc((100%-6rem)/5)] shrink-0 aspect-square rounded-2xl bg-cover bg-center"
            style={{
              backgroundImage:
                "url('https://images.unsplash.com/photo-1508739773434-c26b3d09e071?auto=format&fit=crop&w=600&q=80')",
            }}
          ></div>
          <div
            className="w-[46%] md:w-[calc((100%-6rem)/5)] shrink-0 aspect-square rounded-2xl bg-cover bg-center"
            style={{
              backgroundImage:
                "url('https://images.unsplash.com/photo-1518182170546-07661fd94144?auto=format&fit=crop&w=600&q=80')",
            }}
          ></div>
          <div
            className="w-[46%] md:w-[calc((100%-6rem)/5)] shrink-0 aspect-square rounded-2xl bg-cover bg-center"
            style={{
              backgroundImage:
                "url('https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=80')",
            }}
          ></div>
          <div
            className="w-[46%] md:w-[calc((100%-6rem)/5)] shrink-0 aspect-square rounded-2xl bg-cover bg-center"
            style={{
              backgroundImage:
                "url('https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=600&q=80')",
            }}
          ></div>
          <div
            className="w-[46%] md:w-[calc((100%-6rem)/5)] shrink-0 aspect-square rounded-2xl bg-cover bg-center"
            style={{
              backgroundImage:
                "url('https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=600&q=80')",
            }}
          ></div>
        </div>
      </section>

      {/* Seventh Section: Our Story */}
      <section id="about" className="w-full h-auto px-6 md:px-12 py-12 flex flex-col gap-8">
        <div className="w-full h-px bg-[#0f2a4d]"></div>
        <div className="w-full flex flex-col gap-2">
          <span className="text-sm font-bold uppercase">OUR STORY</span>
          <h2 className="text-3xl md:text-5xl font-bold text-[#f6a623]">
            {home.storyHeading || 'Flying Is in Our Nature.'}
          </h2>
        </div>
        <div className="w-full flex flex-col md:flex-row gap-8">
          <p className="flex-1 text-base">
            {home.storyLeft ||
              "For over two decades, SkyRiders has been sharing the freedom of open-cockpit flight across Costa Rica's volcanoes, rainforests, and Pacific coastline."}
          </p>
          <p className="flex-1 text-base">
            {home.storyRight ||
              'Every flight is operated by DGAC-certified pilots with a passion for safety, precision, and unforgettable aerial views.'}
          </p>
        </div>
        <div className="w-full flex flex-col gap-1">
          <div className="text-4xl md:text-6xl font-bold text-[#f6a623]">Since 2001</div>
          <span className="text-sm">Sharing our passion for flight.</span>
        </div>
        <div className="w-full h-px bg-[#0f2a4d]"></div>
      </section>

      {/* Eighth Section: Meet The Team */}
      <section className="w-full h-auto px-6 md:px-12 py-12 flex flex-col gap-8 bg-[#102538] text-white">
        <div className="w-full flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
          <div className="flex-1 flex flex-col gap-2">
            <span className="text-sm font-bold uppercase text-[#f6a623]">MEET THE TEAM</span>
            <h2 className="text-3xl md:text-5xl font-bold">The People Behind Sky Riders.</h2>
          </div>
          <div className="w-auto shrink-0 max-w-sm">
            <p className="text-sm">Licensed pilots and dedicated ground crew committed to your safety and experience.</p>
          </div>
        </div>

        <div id="team-carousel" className="w-full flex gap-6 overflow-x-auto scroll-smooth">
          <div className="w-full md:w-[calc((100%-4.5rem)/4)] shrink-0 aspect-[9/16] md:aspect-[2/3] px-5 py-6 flex flex-col items-center justify-between bg-white text-[#0f2a4d] rounded-2xl">
            <div className="p-1.5 border-2 border-[#f6a623] bg-white rounded-full">
              <div className="w-36 h-36 rounded-full bg-cover bg-center" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80')" }}></div>
            </div>
            <div className="flex flex-col items-center text-center gap-1">
              <h3 className="text-xl font-bold">Carlos M.</h3>
              <span className="text-sm">Fly Crew</span>
            </div>
          </div>
          <div className="w-full md:w-[calc((100%-4.5rem)/4)] shrink-0 aspect-[9/16] md:aspect-[2/3] px-5 py-6 flex flex-col items-center justify-between bg-white text-[#0f2a4d] rounded-2xl">
            <div className="p-1.5 border-2 border-[#f6a623] bg-white rounded-full">
              <div className="w-36 h-36 rounded-full bg-cover bg-center" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=80')" }}></div>
            </div>
            <div className="flex flex-col items-center text-center gap-1">
              <h3 className="text-xl font-bold">Daniel R.</h3>
              <span className="text-sm">Fly Crew</span>
            </div>
          </div>
          <div className="w-full md:w-[calc((100%-4.5rem)/4)] shrink-0 aspect-[9/16] md:aspect-[2/3] px-5 py-6 flex flex-col items-center justify-between bg-white text-[#0f2a4d] rounded-2xl">
            <div className="p-1.5 border-2 border-[#f6a623] bg-white rounded-full">
              <div className="w-36 h-36 rounded-full bg-cover bg-center" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=600&q=80')" }}></div>
            </div>
            <div className="flex flex-col items-center text-center gap-1">
              <h3 className="text-xl font-bold">Elena V.</h3>
              <span className="text-sm">Ground Staff</span>
            </div>
          </div>
          <div className="w-full md:w-[calc((100%-4.5rem)/4)] shrink-0 aspect-[9/16] md:aspect-[2/3] px-5 py-6 flex flex-col items-center justify-between bg-white text-[#0f2a4d] rounded-2xl">
            <div className="p-1.5 border-2 border-[#f6a623] bg-white rounded-full">
              <div className="w-36 h-36 rounded-full bg-cover bg-center" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=600&q=80')" }}></div>
            </div>
            <div className="flex flex-col items-center text-center gap-1">
              <h3 className="text-xl font-bold">Mateo G.</h3>
              <span className="text-sm">Ground Staff</span>
            </div>
          </div>
        </div>
      </section>

      {/* Ninth Section: Our Fleet */}
      <section id="fleet-section" className="w-full h-auto px-6 md:px-12 py-12 flex flex-col gap-12">
        <div className="w-full flex flex-col md:flex-row items-stretch gap-8">
          <div className="flex-1 flex flex-col justify-center gap-8">
            <div className="flex flex-col gap-2">
              <span className="text-sm font-bold uppercase text-[#f6a623]">ABOUT THE AIRCRAFT</span>
              <h2 className="text-3xl md:text-5xl font-bold">Our Fleet.</h2>
              <p className="text-base">Maintained to strict aviation standards for open-cockpit scenic flights.</p>
            </div>
            <div className="flex flex-col gap-2">
              <h3 className="text-2xl font-bold">Quicksilver MXL-II</h3>
              <span className="text-sm font-bold text-[#f6a623]">2 aircraft · Land</span>
              <p className="text-sm">
                Open-cockpit tandem ultralight built for smooth, panoramic volcano and rainforest flights.
              </p>
            </div>
          </div>
          <div className="flex-1">
            <div
              className="w-full aspect-video rounded-2xl bg-cover bg-center"
              style={{
                backgroundImage:
                  "url('https://images.unsplash.com/photo-1508739773434-c26b3d09e071?auto=format&fit=crop&w=900&q=80')",
              }}
            ></div>
          </div>
        </div>

        <div className="w-full flex flex-col md:flex-row items-stretch gap-8">
          <div className="flex-1 flex flex-col justify-center">
            <div className="flex flex-col gap-2">
              <h3 className="text-2xl font-bold">Quicksilver MXL-II Sport</h3>
              <span className="text-sm font-bold text-[#f6a623]">1 aircraft · Seaplane (floats)</span>
              <p className="text-sm">Equipped with floats for scenic lake and coastal takeoffs.</p>
            </div>
          </div>
          <div className="flex-1">
            <div
              className="w-full aspect-video rounded-2xl bg-cover bg-center"
              style={{
                backgroundImage:
                  "url('https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=80')",
              }}
            ></div>
          </div>
        </div>
      </section>

      {/* Tenth Section: FAQ */}
      <FaqSection faqs={home.faqs || []} />

      {/* Eleventh Section: Final CTA Banner */}
      <section className="w-full h-auto px-6 md:px-12 py-12">
        <div
          className="w-full aspect-video px-8 py-16 rounded-2xl bg-cover bg-center text-white flex flex-col items-center justify-center text-center gap-6"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1920&q=80')",
          }}
        >
          <div id="final-cta-content" className="flex flex-col items-center text-center gap-6">
            <h2 className="text-3xl md:text-5xl font-bold">Ready to Take Flight?</h2>
            <p className="text-base max-w-xl">Your next Costa Rican adventure starts in the sky.</p>
            <div className="flex flex-wrap justify-center items-center gap-4">
              <a href="#locations" className="bg-[#f6a623] text-[#0f2a4d] font-bold text-base px-7 py-4 rounded-full">
                Book a Flight
              </a>
              <a
                href="#contact"
                className="bg-white/25 backdrop-blur-md text-white font-bold text-base px-7 py-4 rounded-full flex items-center gap-2"
              >
                <span>WhatsApp Us</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <Footer
        locations={locations.map((l) => ({ id: l.id, title: l.title, slug: l.slug }))}
        tours={tours.map((t) => ({ id: t.id, title: t.title, slug: t.slug }))}
      />
    </>
  )
}
