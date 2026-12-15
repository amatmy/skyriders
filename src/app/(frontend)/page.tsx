import React from 'react'
import Link from 'next/link'
import { getPayload } from 'payload'
import config from '@payload-config'
import { Navbar } from '../../components/Navbar'
import { HeroBookingBar } from '../../components/HeroBookingBar'
import { FaqSection } from '../../components/FaqSection'
import { Footer } from '../../components/Footer'

export const dynamic = 'force-dynamic'

function getMediaUrl(media: any): string {
  if (media && typeof media === 'object' && media.url) {
    return media.url
  }
  return ''
}

export default async function HomePage() {
  const payload = await getPayload({ config })
  const [site, home, locationsRes, toursRes] = await Promise.all([
    payload.findGlobal({ slug: 'site', depth: 2 }),
    payload.findGlobal({ slug: 'home', depth: 2 }),
    payload.find({ collection: 'locations', limit: 50, depth: 2 }),
    payload.find({ collection: 'tours', limit: 50, depth: 2 }),
  ])

  const locations = locationsRes.docs || []
  const tours = toursRes.docs || []

  const heroBg = getMediaUrl(home.heroImage)
  const expBg = getMediaUrl(home.experienceBgImage)
  const reviewAvatarUrl = getMediaUrl(home.reviewAvatar)
  const reviewPhotoCardUrl = getMediaUrl(home.reviewPhotoCardImage)
  const ctaBg = getMediaUrl(home.ctaBgImage)
  const siteLogoUrl = getMediaUrl(site.logo) || '/sky-riders-native.svg'

  const siteProps = { ...site, logoUrl: siteLogoUrl }
  const fleetList = Array.isArray(home.fleetAircraft) ? home.fleetAircraft : []
  const firstFleet = fleetList[0]
  const restFleet = fleetList.slice(1)

  return (
    <>
      <Navbar
        locations={locations.map((l) => ({ id: l.id, title: l.title, slug: l.slug }))}
        site={siteProps}
      />

      {/* First Section: Hero */}
      <section
        id="first-section"
        className="w-full h-screen flex flex-col justify-end gap-8 px-6 md:px-12 pb-10 bg-cover bg-center"
        style={heroBg ? { backgroundImage: `url('${heroBg}')` } : undefined}
      >
        <div className="w-full flex flex-col gap-6">
          <h1 className="text-white text-4xl md:text-6xl font-bold leading-tight max-w-3xl">
            {home.heroTitle}
          </h1>
          <div className="flex flex-wrap items-center gap-4">
            <a
              href="#locations"
              className="bg-[#f6a623] hover:bg-[#ffac4c] text-[#0f2a4d] font-bold text-base px-7 py-4 rounded-full transition"
            >
              {home.heroPrimaryBtnText}
            </a>
            <a
              href={site.whatsappUrl || '#contact'}
              className="bg-white/25 backdrop-blur-md text-white font-bold text-base px-7 py-4 rounded-full transition flex items-center gap-2"
            >
              <svg className="w-5 h-5 text-white shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M21 11.5a8.38 8.38 0 01-.9 3.8 8.5 8.5 0 01-7.6 4.7 8.38 8.38 0 01-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 01-.9-3.8 8.5 8.5 0 014.7-7.6 8.38 8.38 0 013.8-.9h.5a8.48 8.48 0 018 8v.5z"
                />
              </svg>
              <span>{home.heroWhatsappBtnText}</span>
            </a>
          </div>
        </div>

        <HeroBookingBar
          locations={locations.map((l) => ({ id: l.id, title: l.title, slug: l.slug }))}
          tours={tours.map((t) => ({
            id: t.id,
            title: t.title,
            slug: t.slug,
            duration: t.duration,
            locationId: typeof t.location === 'object' && t.location ? t.location.id : t.location,
          }))}
          bookTourLabel={home.heroBookTourBtnText || 'Book Tour'}
        />
      </section>

      {/* Second Section: Choose Your Location */}
      <section id="locations" className="w-full h-auto px-6 md:px-12 py-12 flex flex-col gap-8">
        <div className="w-full h-auto flex items-center gap-6">
          <div className="flex flex-col shrink-0">
            <span className="text-sm font-bold uppercase">{home.locationsEyebrow}</span>
            <h2 className="text-2xl md:text-4xl font-bold">{home.locationsHeading}</h2>
          </div>
          <div className="flex-1 h-px bg-[#0f2a4d]"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full">
          {locations.map((loc) => {
            const imgUrl = getMediaUrl(loc.heroImage)
            return (
              <Link
                key={loc.id}
                href={`/locations/${loc.slug}`}
                className="aspect-[9/16] md:aspect-[3/2] px-6 py-6 flex flex-col justify-between bg-cover bg-center text-white rounded-2xl relative overflow-hidden group bg-[#102538]"
                style={imgUrl ? { backgroundImage: `url('${imgUrl}')` } : undefined}
              >
                <div className="w-full flex justify-end relative z-10">
                  <span className="text-xs font-bold uppercase">{home.locationCardTopBadge}</span>
                </div>
                <div className="w-full flex flex-col items-start gap-1 relative z-10">
                  <span className="text-xs uppercase">{loc.durationRange}</span>
                  <h3 className="text-2xl font-bold">{loc.title}</h3>
                  <span className="text-sm font-bold">{home.locationCardCtaText}</span>
                </div>
              </Link>
            )
          })}
        </div>

        <div className="w-full h-px bg-[#0f2a4d]"></div>
      </section>

      {/* Third Section: More Than a Flight */}
      <section
        className="w-full px-6 md:px-12 py-12 flex flex-col gap-8 bg-cover bg-center bg-[#102538]"
        style={expBg ? { backgroundImage: `url('${expBg}')` } : undefined}
      >
        <div className="w-full flex flex-col gap-3 text-white max-w-2xl">
          <span className="text-sm font-bold uppercase">{home.experienceEyebrow}</span>
          <h2 className="text-3xl md:text-5xl font-bold text-[#f6a623]">{home.experienceHeading}</h2>
          <p className="text-base">{home.experienceSubtitle}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full">
          {(Array.isArray(home.experienceCards) ? home.experienceCards : []).map((card: any, idx: number) => (
            <div
              key={card.id || idx}
              className="aspect-video px-6 py-6 flex flex-col justify-between bg-white text-[#0f2a4d] rounded-2xl"
            >
              <div className="flex-1 min-h-0 w-full flex flex-col items-start gap-2">
                <h3 className="text-xl font-bold">{card.title}</h3>
                <p className="text-sm">{card.description}</p>
              </div>
              <div className="w-full h-auto shrink-0 flex justify-end">
                <svg className="w-6 h-6 text-[#f6a623]" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Fourth Section: Stats */}
      <section className="w-full h-auto px-6 md:px-12 py-12 flex flex-col gap-8">
        <div className="w-full">
          <h2 className="text-2xl md:text-4xl font-bold">{home.statsHeading}</h2>
        </div>
        <div className="w-full flex flex-col md:flex-row justify-between gap-6">
          {(Array.isArray(home.stats) ? home.stats : []).map((st: any, idx: number) => (
            <div key={st.id || idx} className="flex-1 flex flex-col gap-1">
              <div className="text-4xl md:text-6xl font-bold">{st.value}</div>
              <div className="text-sm">{st.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Fifth Section: Reviews */}
      <section id="reviews" className="w-full h-auto px-6 md:px-12 py-12 flex flex-col gap-8 bg-[#102538] text-white">
        <div className="w-full flex flex-col gap-3">
          <span className="text-sm font-bold uppercase text-white">{home.reviewsEyebrow}</span>
          <div className="w-full flex flex-col md:flex-row md:items-center gap-4">
            <h2 className="flex-1 text-2xl md:text-4xl font-bold text-[#f6a623]">
              {home.reviewsHeading}
            </h2>
          </div>
        </div>

        <div className="w-full flex flex-col md:flex-row gap-6">
          <div className="flex-1 aspect-[5/4] px-6 py-6 flex flex-col justify-between bg-[#0f2a4d] text-white rounded-2xl">
            <div>
              <p className="text-base">{home.reviewQuote}</p>
            </div>
            <div className="flex items-center gap-3">
              {reviewAvatarUrl && (
                <div className="w-auto shrink-0">
                  <img
                    src={reviewAvatarUrl}
                    alt={home.reviewAuthor || 'Reviewer'}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                </div>
              )}
              <div className="flex flex-col">
                <strong className="text-sm font-bold">{home.reviewAuthor}</strong>
                <span className="text-xs">{home.reviewFlightLabel}</span>
              </div>
            </div>
          </div>

          <div
            className="flex-1 aspect-[5/4] px-6 py-6 flex flex-col justify-end bg-cover bg-center rounded-2xl bg-[#0f2a4d]"
            style={reviewPhotoCardUrl ? { backgroundImage: `url('${reviewPhotoCardUrl}')` } : undefined}
          >
            <button type="button" className="w-full bg-[#f6a623] text-[#0f2a4d] font-bold text-sm py-3 rounded-full">
              {home.reviewPhotoCardBtnText}
            </button>
          </div>

          <div className="flex-1 aspect-[5/4] px-6 py-6 flex flex-col justify-between bg-white text-[#0f2a4d] rounded-2xl">
            <div className="flex flex-col gap-1">
              <h3 className="text-3xl font-bold">{home.reviewScoreTitle}</h3>
              <span className="text-sm font-bold">{home.reviewScoreSubtitle}</span>
            </div>
            <div>
              <p className="text-sm">{home.reviewScoreDescription}</p>
            </div>
          </div>
        </div>

        <div className="w-full flex">
          <a href="#reviews" className="w-full text-center bg-white text-[#0f2a4d] font-bold text-sm px-6 py-3 rounded-full">
            {home.reviewsBottomBtnText}
          </a>
        </div>
      </section>

      {/* Sixth Section: Gallery */}
      <section className="w-full h-auto px-6 md:px-12 py-12 flex flex-col gap-8">
        <div className="w-full flex flex-col items-center text-center gap-2">
          <span className="text-sm font-bold uppercase">{home.galleryEyebrow}</span>
          <h2 className="text-2xl md:text-4xl font-bold text-[#f6a623]">{home.galleryHeading}</h2>
          <p className="text-base">{home.gallerySubtitle}</p>
        </div>

        <div className="w-full flex gap-6 overflow-x-auto scroll-smooth">
          {(Array.isArray(home.galleryImages) ? home.galleryImages : []).map((g: any, idx: number) => {
            const url = getMediaUrl(g.image)
            return (
              <div
                key={g.id || idx}
                className="w-[46%] md:w-[calc((100%-6rem)/5)] shrink-0 aspect-square rounded-2xl bg-cover bg-center bg-[#f0ece2]"
                style={url ? { backgroundImage: `url('${url}')` } : undefined}
              ></div>
            )
          })}
        </div>
      </section>

      {/* Seventh Section: Our Story */}
      <section id="about" className="w-full h-auto px-6 md:px-12 py-12 flex flex-col gap-8">
        <div className="w-full h-px bg-[#0f2a4d]"></div>
        <div className="w-full flex flex-col gap-2">
          <span className="text-sm font-bold uppercase">{home.storyEyebrow}</span>
          <h2 className="text-3xl md:text-5xl font-bold text-[#f6a623]">{home.storyHeading}</h2>
        </div>
        <div className="w-full flex flex-col md:flex-row gap-8">
          <p className="flex-1 text-base">{home.storyLeft}</p>
          <p className="flex-1 text-base">{home.storyRight}</p>
        </div>
        <div className="w-full flex flex-col gap-1">
          <div className="text-4xl md:text-6xl font-bold text-[#f6a623]">{home.storyStatHeading}</div>
          <span className="text-sm">{home.storyStatLabel}</span>
        </div>
        <div className="w-full h-px bg-[#0f2a4d]"></div>
      </section>

      {/* Eighth Section: Meet The Team */}
      <section className="w-full h-auto px-6 md:px-12 py-12 flex flex-col gap-8 bg-[#102538] text-white">
        <div className="w-full flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
          <div className="flex-1 flex flex-col gap-2">
            <span className="text-sm font-bold uppercase text-[#f6a623]">{home.teamEyebrow}</span>
            <h2 className="text-3xl md:text-5xl font-bold">{home.teamHeading}</h2>
          </div>
          <div className="w-auto shrink-0 max-w-sm">
            <p className="text-sm">{home.teamSubtitle}</p>
          </div>
        </div>

        <div id="team-carousel" className="w-full flex gap-6 overflow-x-auto scroll-smooth">
          {(Array.isArray(home.teamMembers) ? home.teamMembers : []).map((member: any, idx: number) => {
            const photoUrl = getMediaUrl(member.photo)
            return (
              <div
                key={member.id || idx}
                className="w-full md:w-[calc((100%-4.5rem)/4)] shrink-0 aspect-[9/16] md:aspect-[2/3] px-5 py-6 flex flex-col items-center justify-between bg-white text-[#0f2a4d] rounded-2xl"
              >
                <div className="p-1.5 border-2 border-[#f6a623] bg-white rounded-full">
                  <div
                    className="w-36 h-36 rounded-full bg-cover bg-center bg-[#f0ece2]"
                    style={photoUrl ? { backgroundImage: `url('${photoUrl}')` } : undefined}
                  ></div>
                </div>
                <div className="flex flex-col items-center text-center gap-1">
                  <h3 className="text-xl font-bold">{member.name}</h3>
                  <span className="text-sm">{member.role}</span>
                </div>
              </div>
            )
          })}
        </div>
      </section>

      {/* Ninth Section: Our Fleet */}
      <section id="fleet-section" className="w-full h-auto px-6 md:px-12 py-12 flex flex-col gap-12">
        {firstFleet && (
          <div className="w-full flex flex-col md:flex-row items-stretch gap-8">
            <div className="flex-1 flex flex-col justify-center gap-8">
              <div className="flex flex-col gap-2">
                <span className="text-sm font-bold uppercase text-[#f6a623]">{home.fleetEyebrow}</span>
                <h2 className="text-3xl md:text-5xl font-bold">{home.fleetHeading}</h2>
                <p className="text-base">{home.fleetSubtitle}</p>
              </div>
              <div className="flex flex-col gap-2">
                <h3 className="text-2xl font-bold">{firstFleet.name}</h3>
                <span className="text-sm font-bold text-[#f6a623]">{firstFleet.badge}</span>
                <p className="text-sm">{firstFleet.description}</p>
              </div>
            </div>
            <div className="flex-1">
              <div
                className="w-full aspect-video rounded-2xl bg-cover bg-center bg-[#f0ece2]"
                style={
                  getMediaUrl(firstFleet.image)
                    ? { backgroundImage: `url('${getMediaUrl(firstFleet.image)}')` }
                    : undefined
                }
              ></div>
            </div>
          </div>
        )}

        {restFleet.map((ac: any, idx: number) => {
          const acImg = getMediaUrl(ac.image)
          return (
            <div key={ac.id || idx} className="w-full flex flex-col md:flex-row items-stretch gap-8">
              <div className="flex-1 flex flex-col justify-center">
                <div className="flex flex-col gap-2">
                  <h3 className="text-2xl font-bold">{ac.name}</h3>
                  <span className="text-sm font-bold text-[#f6a623]">{ac.badge}</span>
                  <p className="text-sm">{ac.description}</p>
                </div>
              </div>
              <div className="flex-1">
                <div
                  className="w-full aspect-video rounded-2xl bg-cover bg-center bg-[#f0ece2]"
                  style={acImg ? { backgroundImage: `url('${acImg}')` } : undefined}
                ></div>
              </div>
            </div>
          )
        })}
      </section>

      {/* Tenth Section: FAQ */}
      <FaqSection faqs={home.faqs || []} chrome={siteProps} />

      {/* Eleventh Section: Final CTA Banner */}
      <section className="w-full h-auto px-6 md:px-12 py-12">
        <div
          className="w-full aspect-video px-8 py-16 rounded-2xl bg-cover bg-center text-white flex flex-col items-center justify-center text-center gap-6 bg-[#102538]"
          style={ctaBg ? { backgroundImage: `url('${ctaBg}')` } : undefined}
        >
          <div id="final-cta-content" className="flex flex-col items-center text-center gap-6">
            <h2 className="text-3xl md:text-5xl font-bold">{home.ctaHeading}</h2>
            <p className="text-base max-w-xl">{home.ctaSubtitle}</p>
            <div className="flex flex-wrap justify-center items-center gap-4">
              <a href="#locations" className="bg-[#f6a623] text-[#0f2a4d] font-bold text-base px-7 py-4 rounded-full">
                {home.ctaPrimaryBtnText}
              </a>
              <a
                href={site.whatsappUrl || '#contact'}
                className="bg-white/25 backdrop-blur-md text-white font-bold text-base px-7 py-4 rounded-full flex items-center gap-2"
              >
                <span>{home.ctaWhatsappBtnText}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <Footer
        locations={locations.map((l) => ({ id: l.id, title: l.title, slug: l.slug }))}
        tours={tours.map((t) => ({ id: t.id, title: t.title, slug: t.slug }))}
        site={siteProps}
      />
    </>
  )
}
