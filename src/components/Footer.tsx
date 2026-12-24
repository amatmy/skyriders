import React from 'react'
import Link from 'next/link'

export interface SiteFooterProps {
  logoUrl?: string
  brandName?: string
  footerHeading?: string
  footerDescription?: string
  footerToursHeading?: string
  footerLocationsHeading?: string
  footerCompanyHeading?: string
  footerContactHeading?: string
  navHomeLabel?: string
  navAboutLabel?: string
  footerReviewsLabel?: string
  navFaqLabel?: string
  contactPhone?: string
  contactEmail?: string
  contactAddress?: string
  copyrightText?: string
  privacyLabel?: string
  termsLabel?: string
  safetyLabel?: string
  whatsappUrl?: string
}

export function Footer({
  locations = [],
  tours = [],
  site = {},
}: {
  locations?: { id: string | number; title: string; slug: string }[]
  tours?: {
    id: string | number
    title: string
    slug: string
    duration?: string
    location?: string | number | { id?: string | number; slug?: string }
  }[]
  site?: SiteFooterProps
}) {
  const logoSrc = site.logoUrl || '/sky-riders-native.svg'

  const getTourLocId = (t: (typeof tours)[number]) => {
    if (!t.location) return null
    return typeof t.location === 'object' ? t.location.id : t.location
  }

  return (
    <footer
      id="contact"
      data-version="v2"
      className="w-full h-auto px-6 md:px-12 py-12 bg-[#102538] text-white flex flex-col gap-10"
    >
      {/* Tier 1: Brand + Locations + Company + Contact */}
      <div data-footer-tier="top" className="w-full flex flex-col md:flex-row justify-between gap-10">
        <div className="flex flex-col gap-3 max-w-sm shrink-0">
          <img src={logoSrc} alt={site.brandName || 'SkyRiders'} className="h-20 w-auto self-start" />
          <h3 className="text-lg font-bold text-white">{site.footerHeading}</h3>
          <p className="text-sm text-[#a9b8c4]">{site.footerDescription}</p>
        </div>

        <div className="flex flex-col sm:flex-row gap-12 md:gap-16 text-sm">
          <div className="flex flex-col gap-2.5">
            <strong className="font-bold text-white mb-1">{site.footerLocationsHeading}</strong>
            {locations.map((l) => (
              <Link key={l.id} href={`/locations/${l.slug}`} className="text-[#a9b8c4] hover:text-white">
                {l.title}
              </Link>
            ))}
          </div>
          <div className="flex flex-col gap-2.5">
            <strong className="font-bold text-white mb-1">{site.footerCompanyHeading}</strong>
            <Link href="/" className="text-[#a9b8c4] hover:text-white">
              {site.navHomeLabel}
            </Link>
            <a href="/#about" className="text-[#a9b8c4] hover:text-white">
              {site.navAboutLabel}
            </a>
            <a href="/#reviews" className="text-[#a9b8c4] hover:text-white">
              {site.footerReviewsLabel}
            </a>
            <a href="/#faq" className="text-[#a9b8c4] hover:text-white">
              {site.navFaqLabel}
            </a>
          </div>
          <div className="flex flex-col gap-2.5">
            <strong className="font-bold text-white mb-1">{site.footerContactHeading}</strong>
            <a href={site.whatsappUrl || '#contact'} className="flex items-center gap-2 text-[#a9b8c4] hover:text-white">
              <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                />
              </svg>
              <span>{site.contactPhone}</span>
            </a>
            <a href={`mailto:${site.contactEmail || ''}`} className="flex items-center gap-2 text-[#a9b8c4] hover:text-white">
              <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                />
              </svg>
              <span>{site.contactEmail}</span>
            </a>
            <div className="flex items-center gap-2 text-[#a9b8c4]">
              <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 21s-6-5.686-6-10a6 6 0 1112 0c0 4.314-6 10-6 10z" />
                <circle cx="12" cy="11" r="2" />
              </svg>
              <span>{site.contactAddress}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="w-full h-px bg-[#4a5e79]/60"></div>

      {/* Tier 2: Full-width Tours Directory grouped by Location */}
      <div data-footer-tier="tours" className="w-full grid grid-cols-1 lg:grid-cols-2 gap-10 text-sm">
        {locations.map((loc) => {
          const locTours = tours.filter((t) => String(getTourLocId(t)) === String(loc.id))
          if (locTours.length === 0) return null
          return (
            <div key={loc.id} className="flex flex-col gap-3">
              <strong className="font-bold text-white text-base">{loc.title}</strong>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2.5">
                {locTours.map((t) => (
                  <Link
                    key={t.id}
                    href={`/tours/${t.slug}`}
                    className="text-[#a9b8c4] hover:text-white flex items-center justify-between gap-3"
                  >
                    <span>{t.title}</span>
                    {t.duration && <span className="text-xs text-[#6f869c] whitespace-nowrap">{t.duration}</span>}
                  </Link>
                ))}
              </div>
            </div>
          )
        })}
      </div>

      <div className="w-full h-px bg-[#4a5e79]"></div>

      <div className="w-full flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 text-xs text-[#a9b8c4]">
        <div>{site.copyrightText}</div>
        <div className="flex flex-wrap gap-6">
          <a href="#privacy" className="hover:text-white">
            {site.privacyLabel}
          </a>
          <a href="#terms" className="hover:text-white">
            {site.termsLabel}
          </a>
          <a href="#safety" className="hover:text-white">
            {site.safetyLabel}
          </a>
        </div>
      </div>
    </footer>
  )
}
