'use client'

import React, { useEffect } from 'react'
import Link from 'next/link'
import Swiper from 'swiper'
import { Navigation } from 'swiper/modules'
import 'swiper/css'
import { useLivePreview } from '@payloadcms/live-preview-react'
import { Navbar } from './Navbar'
import { HeroBookingBar } from './HeroBookingBar'
import { FaqSection } from './FaqSection'
import { Footer } from './Footer'

function getMediaUrl(media: any): string {
  if (media && typeof media === 'object' && media.url) {
    return media.url
  }
  return ''
}

export function HomeClient({
  initialHome,
  site,
  locations,
  tours,
  locale,
}: {
  initialHome: any
  site: any
  locations: any[]
  tours: any[]
  locale: 'en' | 'es'
}) {
  const { data: home } = useLivePreview({
    initialData: initialHome,
    serverURL: typeof window !== 'undefined' ? window.location.origin : '',
    depth: 2,
  })

  useEffect(() => {
    const swipers: Swiper[] = []
    const init = (sel: string, prevEl: string, nextEl: string, desktopSlides: number) => {
      const el = document.querySelector(sel)
      if (!el) return
      swipers.push(
        new Swiper(sel, {
          modules: [Navigation],
          slidesPerView: 1,
          spaceBetween: 24,
          breakpoints: { 768: { slidesPerView: desktopSlides } },
          navigation: { prevEl, nextEl },
        })
      )
    }
    init('#loc-home-swiper', '#loc-home-prev', '#loc-home-next', 2)
    init('#mtf-swiper', '#mtf-prev', '#mtf-next', 3)
    init('#team-swiper', '#team-prev', '#team-next', 4)
    return () => swipers.forEach((s) => s.destroy(true, true))
  }, [])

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
        lang={locale}
      />

      {/* First Section: Hero */}
      <section
        id="first-section"
        data-section="Hero"
        className="w-full h-screen flex flex-col justify-end gap-8 px-6 md:px-12 pb-10 bg-cover bg-center"
        style={heroBg ? { backgroundImage: `url('${heroBg}')` } : undefined}
      >
        <div className="w-full flex flex-col gap-6">
          <h1 data-cms-field="heroTitle" className="text-white text-4xl md:text-6xl font-bold leading-tight max-w-3xl">
            {home.heroTitle}
          </h1>
          <div className="flex flex-wrap items-center gap-4">
            <a
              href="#locations"
              data-cms-field="heroPrimaryBtnText"
              className="bg-[#f6a623] hover:bg-[#ffac4c] text-[#0f2a4d] font-bold text-base px-7 py-4 rounded-full transition"
            >
              {home.heroPrimaryBtnText}
            </a>
            <a
              href={site.whatsappUrl || '#contact'}
              data-cms-field="heroWhatsappBtnText"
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
      <section id="locations" data-section="Locations" className="w-full h-screen py-12 flex flex-col gap-8">
        <div className="w-full h-auto px-6 md:px-12 flex items-center gap-6">
          <div className="flex flex-col shrink-0">
            <span data-cms-field="locationsEyebrow" className="text-sm font-bold uppercase">{home.locationsEyebrow}</span>
            <h2 data-cms-field="locationsHeading" className="text-2xl md:text-4xl font-bold">{home.locationsHeading}</h2>
          </div>
          <div className="flex-1 h-px bg-[#0f2a4d]"></div>
        </div>

        <div id="loc-home-swiper" className="swiper w-full px-6 md:px-12">
          <div className="swiper-wrapper">
            {locations.map((loc) => {
              const imgUrl = getMediaUrl(loc.heroImage)
              return (
                <Link
                  key={loc.id}
                  href={`/locations/${loc.slug}`}
                  className="swiper-slide aspect-[9/16] md:aspect-[3/2] px-6 py-6 flex flex-col justify-between bg-cover bg-center text-white rounded-2xl relative overflow-hidden group bg-[#102538]"
                  style={imgUrl ? { backgroundImage: `url('${imgUrl}')` } : undefined}
                >
                  <div className="w-full flex justify-end relative z-10">
                    <span data-cms-field="locationCardTopBadge" className="text-xs font-bold uppercase">{home.locationCardTopBadge}</span>
                  </div>
                  <div className="w-full flex flex-col items-start gap-1 relative z-10">
                    <span className="text-xs uppercase">{loc.durationRange}</span>
                    <h3 className="text-2xl font-bold">{loc.title}</h3>
                    <span data-cms-field="locationCardCtaText" className="text-sm font-bold">{home.locationCardCtaText}</span>
                  </div>
                </Link>
              )
            })}
          </div>
        </div>

        <div className="w-full px-6 md:px-12 flex justify-end items-center gap-3">
          <button id="loc-home-prev" type="button" aria-label="Previous" className="w-10 h-10 rounded-full border border-[#0f2a4d] text-[#0f2a4d] flex items-center justify-center transition">←</button>
          <button id="loc-home-next" type="button" aria-label="Next" className="w-10 h-10 rounded-full border border-[#f6a623] bg-[#f6a623] text-[#0f2a4d] flex items-center justify-center transition">→</button>
        </div>

        <div className="w-full px-6 md:px-12"><div className="w-full h-px bg-[#0f2a4d]"></div></div>
      </section>

      {/* Third Section: More Than a Flight */}
      <section
        data-section="Experience"
        className="w-full py-12 flex flex-col gap-8 bg-cover bg-center bg-[#102538]"
        style={expBg ? { backgroundImage: `url('${expBg}')` } : undefined}
      >
        <div className="w-full px-6 md:px-12 flex flex-col gap-3 text-white">
          <span data-cms-field="experienceEyebrow" className="text-sm font-bold uppercase">{home.experienceEyebrow}</span>
          <h2 data-cms-field="experienceHeading" className="text-3xl md:text-5xl font-bold text-[#f6a623]">{home.experienceHeading}</h2>
          <p data-cms-field="experienceSubtitle" className="text-base">{home.experienceSubtitle}</p>
        </div>

        <div id="mtf-swiper" data-cms-field="experienceCards" className="swiper w-full px-6 md:px-12">
          <div className="swiper-wrapper">
            {(Array.isArray(home.experienceCards) ? home.experienceCards : []).map((card: any, idx: number) => (
              <div
                key={card.id || idx}
                className="swiper-slide aspect-video px-6 py-6 flex flex-col justify-between bg-white text-[#0f2a4d] rounded-2xl"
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
        </div>

        <div className="w-full px-6 md:px-12 flex justify-end items-center gap-3">
          <button id="mtf-prev" type="button" aria-label="Previous" className="w-10 h-10 rounded-full border border-white text-white flex items-center justify-center transition">←</button>
          <button id="mtf-next" type="button" aria-label="Next" className="w-10 h-10 rounded-full border border-[#f6a623] bg-[#f6a623] text-[#0f2a4d] flex items-center justify-center transition">→</button>
        </div>
      </section>

      {/* Fourth Section: Stats */}
      <section data-section="Stats" className="w-full h-auto px-6 md:px-12 py-12 flex flex-col gap-8">
        <div className="w-full">
          <h2 data-cms-field="statsHeading" className="text-2xl md:text-4xl font-bold">{home.statsHeading}</h2>
        </div>
        <div data-cms-field="stats" className="w-full flex flex-col md:flex-row justify-between gap-6">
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
          <span data-cms-field="reviewsEyebrow" className="text-sm font-bold uppercase text-white">{home.reviewsEyebrow}</span>
          <div className="w-full flex flex-col md:flex-row md:items-center gap-4">
            <h2 data-cms-field="reviewsHeading" className="flex-1 text-2xl md:text-4xl font-bold text-[#f6a623]">
              {home.reviewsHeading}
            </h2>
          </div>
        </div>

        <div className="w-full flex flex-col md:flex-row gap-6">
          <div className="flex-1 aspect-[5/4] px-6 py-6 flex flex-col justify-between bg-[#0f2a4d] text-white rounded-2xl">
            <div>
              <p data-cms-field="reviewQuote" className="text-base">{home.reviewQuote}</p>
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
                <strong data-cms-field="reviewAuthor" className="text-sm font-bold">{home.reviewAuthor}</strong>
                <span data-cms-field="reviewFlightLabel" className="text-xs">{home.reviewFlightLabel}</span>
              </div>
            </div>
          </div>

          <div
            className="flex-1 aspect-[5/4] px-6 py-6 flex flex-col justify-end bg-cover bg-center rounded-2xl bg-[#0f2a4d]"
            style={reviewPhotoCardUrl ? { backgroundImage: `url('${reviewPhotoCardUrl}')` } : undefined}
          >
            <button data-cms-field="reviewPhotoCardBtnText" type="button" className="w-full bg-[#f6a623] text-[#0f2a4d] font-bold text-sm py-3 rounded-full">
              {home.reviewPhotoCardBtnText}
            </button>
          </div>

          <div className="flex-1 aspect-[5/4] px-6 py-6 flex flex-col justify-between bg-white text-[#0f2a4d] rounded-2xl">
            <div className="flex flex-col gap-1">
              <h3 data-cms-field="reviewScoreTitle" className="text-3xl font-bold">{home.reviewScoreTitle}</h3>
              <span data-cms-field="reviewScoreSubtitle" className="text-sm font-bold">{home.reviewScoreSubtitle}</span>
            </div>
            <div>
              <p data-cms-field="reviewScoreDescription" className="text-sm">{home.reviewScoreDescription}</p>
            </div>
          </div>
        </div>

        <div className="w-full flex">
          <a href="#reviews" data-cms-field="reviewsBottomBtnText" className="w-full text-center bg-white text-[#0f2a4d] font-bold text-sm px-6 py-3 rounded-full">
            {home.reviewsBottomBtnText}
          </a>
        </div>
      </section>

      {/* Sixth Section: Gallery */}
      <section className="w-full h-auto px-6 md:px-12 py-12 flex flex-col gap-8">
        <div className="w-full flex flex-col items-center text-center gap-2">
          <span data-cms-field="galleryEyebrow" className="text-sm font-bold uppercase">{home.galleryEyebrow}</span>
          <h2 data-cms-field="galleryHeading" className="text-2xl md:text-4xl font-bold text-[#f6a623]">{home.galleryHeading}</h2>
          <p data-cms-field="gallerySubtitle" className="text-base">{home.gallerySubtitle}</p>
        </div>

        <div data-cms-field="galleryImages" className="w-full px-6 md:px-12 flex flex-wrap justify-center md:flex-nowrap gap-6 md:overflow-x-auto md:scroll-smooth">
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
          <span data-cms-field="storyEyebrow" className="text-sm font-bold uppercase">{home.storyEyebrow}</span>
          <h2 data-cms-field="storyHeading" className="text-3xl md:text-5xl font-bold text-[#f6a623]">{home.storyHeading}</h2>
        </div>
        <div className="w-full flex flex-col md:flex-row gap-8">
          <p data-cms-field="storyLeft" className="flex-1 text-base">{home.storyLeft}</p>
          <p data-cms-field="storyRight" className="flex-1 text-base">{home.storyRight}</p>
        </div>
        <div className="w-full flex flex-col gap-1">
          <div data-cms-field="storyStatHeading" className="text-4xl md:text-6xl font-bold text-[#f6a623]">{home.storyStatHeading}</div>
          <span data-cms-field="storyStatLabel" className="text-sm">{home.storyStatLabel}</span>
        </div>
        <div className="w-full h-px bg-[#0f2a4d]"></div>
      </section>

      {/* Eighth Section: Meet The Team */}
      <section data-section="Meet The Team" className="w-full h-auto py-12 flex flex-col gap-8 bg-[#102538] text-white">
        <div className="w-full px-6 md:px-12 flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
          <div className="flex-1 flex flex-col gap-2">
            <span data-cms-field="teamEyebrow" className="text-sm font-bold uppercase text-[#f6a623]">{home.teamEyebrow}</span>
            <h2 data-cms-field="teamHeading" className="text-3xl md:text-5xl font-bold">{home.teamHeading}</h2>
          </div>
          <div className="w-auto shrink-0 max-w-sm">
            <p data-cms-field="teamSubtitle" className="text-sm">{home.teamSubtitle}</p>
          </div>
        </div>

        <div id="team-swiper" data-cms-field="teamMembers" className="swiper w-full px-6 md:px-12">
          <div className="swiper-wrapper">
            {(Array.isArray(home.teamMembers) ? home.teamMembers : []).map((member: any, idx: number) => {
              const photoUrl = getMediaUrl(member.photo)
              return (
                <div
                  key={member.id || idx}
                  className="swiper-slide aspect-[4/5] md:aspect-[2/3] px-5 py-6 flex flex-col items-center justify-center gap-6 bg-white text-[#0f2a4d] rounded-2xl"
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
        </div>

        <div className="w-full px-6 md:px-12 flex justify-end items-center gap-3">
          <button id="team-prev" type="button" aria-label="Previous" className="w-10 h-10 rounded-full border border-white text-white flex items-center justify-center transition">←</button>
          <button id="team-next" type="button" aria-label="Next" className="w-10 h-10 rounded-full border border-[#f6a623] bg-[#f6a623] text-[#0f2a4d] flex items-center justify-center transition">→</button>
        </div>
      </section>

      {/* Ninth Section: Our Fleet */}
      <section id="fleet-section" className="w-full h-auto px-6 md:px-12 py-12 flex flex-col gap-12">
        {firstFleet && (
          <div className="w-full flex flex-col md:flex-row items-stretch gap-8">
            <div className="flex-1 flex flex-col justify-center gap-8">
              <div className="flex flex-col gap-2">
                <span data-cms-field="fleetEyebrow" className="text-sm font-bold uppercase text-[#f6a623]">{home.fleetEyebrow}</span>
                <h2 data-cms-field="fleetHeading" className="text-3xl md:text-5xl font-bold">{home.fleetHeading}</h2>
                <p data-cms-field="fleetSubtitle" className="text-base">{home.fleetSubtitle}</p>
              </div>
              <div data-cms-field="fleetAircraft" className="flex flex-col gap-2">
                <h3 className="text-2xl font-bold">{firstFleet.name}</h3>
                <span className="text-sm font-bold text-[#f6a623]">{firstFleet.badge}</span>
                <p className="text-sm">{firstFleet.description}</p>
              </div>
            </div>
            <div className="flex-1">
              <div
                className="w-full aspect-[4/5] md:aspect-video rounded-2xl bg-cover bg-center bg-[#f0ece2]"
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
                  className="w-full aspect-[4/5] md:aspect-video rounded-2xl bg-cover bg-center bg-[#f0ece2]"
                  style={acImg ? { backgroundImage: `url('${acImg}')` } : undefined}
                ></div>
              </div>
            </div>
          )
        })}
      </section>

      {/* Tenth Section: FAQ */}
      <FaqSection faqs={home.faqs || []} chrome={siteProps} />

      {/* Eleventh Section: Final CTA Banner (100vh) */}
      <section data-section="Final CTA Banner" className="w-full h-screen px-6 md:px-12 py-12 flex">
        <div
          className="w-full h-full px-8 py-16 rounded-2xl bg-cover bg-center text-white flex flex-col items-center justify-center text-center gap-6 bg-[#102538]"
          style={ctaBg ? { backgroundImage: `url('${ctaBg}')` } : undefined}
        >
          <div id="final-cta-content" className="flex flex-col items-center text-center gap-6">
            <h2 data-cms-field="ctaHeading" className="text-3xl md:text-5xl font-bold">{home.ctaHeading}</h2>
            <p data-cms-field="ctaSubtitle" className="text-base max-w-xl">{home.ctaSubtitle}</p>
            <div className="flex flex-wrap justify-center items-center gap-4">
              <a href="#locations" data-cms-field="ctaPrimaryBtnText" className="bg-[#f6a623] text-[#0f2a4d] font-bold text-base px-7 py-4 rounded-full">
                {home.ctaPrimaryBtnText}
              </a>
              <a
                href={site.whatsappUrl || '#contact'}
                data-cms-field="ctaWhatsappBtnText"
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
