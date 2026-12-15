import React from 'react'
import Link from 'next/link'

export function Footer({
  locations = [],
  tours = [],
}: {
  locations?: { id: string | number; title: string; slug: string }[]
  tours?: { id: string | number; title: string; slug: string }[]
}) {
  return (
    <footer className="w-full h-auto px-6 md:px-12 py-12 bg-[#102538] text-white flex flex-col gap-8">
      <div className="w-full flex flex-col md:flex-row justify-between gap-10">
        <div className="flex flex-col gap-3 max-w-xs">
          <img src="/sky-riders-native.svg" alt="SkyRiders" className="h-20 w-auto self-start" />
          <h3 className="text-lg font-bold text-white">Discover Costa Rica from above.</h3>
          <p className="text-sm text-[#a9b8c4]">
            Open-cockpit ultralight flights over Arenal Volcano &amp; Manuel Antonio since 2001.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-10 md:gap-14 text-sm">
          <div className="flex flex-col gap-2">
            <strong className="font-bold text-white">Tours</strong>
            {tours.map((t) => (
              <Link key={t.id} href={`/tours/${t.slug}`} className="text-[#a9b8c4] hover:text-white">
                {t.title}
              </Link>
            ))}
          </div>
          <div className="flex flex-col gap-2">
            <strong className="font-bold text-white">Locations</strong>
            {locations.map((l) => (
              <Link key={l.id} href={`/locations/${l.slug}`} className="text-[#a9b8c4] hover:text-white">
                {l.title}
              </Link>
            ))}
          </div>
          <div className="flex flex-col gap-2">
            <strong className="font-bold text-white">Company</strong>
            <Link href="/" className="text-[#a9b8c4] hover:text-white">
              Home
            </Link>
            <a href="/#about" className="text-[#a9b8c4] hover:text-white">
              About Us
            </a>
            <a href="/#reviews" className="text-[#a9b8c4] hover:text-white">
              Reviews
            </a>
            <a href="/#faq" className="text-[#a9b8c4] hover:text-white">
              FAQs
            </a>
          </div>
          <div className="flex flex-col gap-2">
            <strong className="font-bold text-white">Contact</strong>
            <a href="#whatsapp" className="flex items-center gap-2 text-[#a9b8c4]">
              <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                />
              </svg>
              <span>+506 0000 0000</span>
            </a>
            <a href="mailto:info@skyriders.cr" className="flex items-center gap-2 text-[#a9b8c4]">
              <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                />
              </svg>
              <span>info@skyriders.cr</span>
            </a>
            <div className="flex items-center gap-2 text-[#a9b8c4]">
              <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 21s-6-5.686-6-10a6 6 0 1112 0c0 4.314-6 10-6 10z" />
                <circle cx="12" cy="11" r="2" />
              </svg>
              <span>La Fortuna Airport (MRAN)</span>
            </div>
          </div>
        </div>
      </div>

      <div className="w-full h-px bg-[#4a5e79]"></div>

      <div className="w-full flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 text-xs text-[#a9b8c4]">
        <div>© 2026 SkyRiders Costa Rica. All rights reserved.</div>
        <div className="flex flex-wrap gap-6">
          <a href="#privacy" className="hover:text-white">
            Privacy Policy
          </a>
          <a href="#terms" className="hover:text-white">
            Terms &amp; Conditions
          </a>
          <a href="#safety" className="hover:text-white">
            Safety Policy
          </a>
        </div>
      </div>
    </footer>
  )
}
