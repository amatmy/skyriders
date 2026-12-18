'use client'

import React, { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import gsap from 'gsap'

export interface NavLocation {
  id: string | number
  title: string
  slug: string
}

export interface SiteNavProps {
  logoUrl?: string
  brandName?: string
  navHomeLabel?: string
  navLocationsLabel?: string
  navAboutLabel?: string
  navFaqLabel?: string
  navContactLabel?: string
  mobileCancelLabel?: string
}

export function Navbar({
  locations,
  site = {},
  lang = 'en',
}: {
  locations: NavLocation[]
  site?: SiteNavProps
  lang?: 'en' | 'es'
}) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [dropdownOpen, setDropdownOpen] = useState(false)
  const router = useRouter()
  const pathname = usePathname()

  const switchLang = (nextLang: 'en' | 'es') => {
    router.push(`${pathname}?lang=${nextLang}`)
  }

  useEffect(() => {
    const syncNavSpacer = () => {
      const nav = document.getElementById('nav-wrap')
      const spacer = document.getElementById('nav-spacer')
      if (nav && spacer) {
        const h = nav.offsetHeight
        spacer.style.height = h + 'px'
        const firstSection = document.getElementById('first-section')
        if (firstSection) {
          firstSection.style.height = `calc(100vh - ${h}px)`
        }
      }
    }
    syncNavSpacer()
    window.addEventListener('resize', syncNavSpacer)

    let lastY = window.scrollY
    const onScroll = () => {
      const nav = document.getElementById('nav-wrap')
      if (!nav) return
      const y = window.scrollY
      if (y > lastY && y > 80) {
        nav.style.transform = 'translateY(-100%)'
      } else {
        nav.style.transform = 'translateY(0)'
      }
      lastY = y
    }
    window.addEventListener('scroll', onScroll, { passive: true })

    const onDocClick = (e: MouseEvent) => {
      const dd = document.getElementById('locations-dropdown')
      const btn = document.getElementById('nav-locations-btn')
      if (
        dd &&
        !dd.classList.contains('hidden') &&
        !dd.contains(e.target as Node) &&
        (!btn || !btn.contains(e.target as Node))
      ) {
        setDropdownOpen(false)
      }
    }
    document.addEventListener('click', onDocClick)

    useEffect(() => {
    if (!mobileOpen) return
    const menu = document.getElementById('mobile-menu')
    const card = document.getElementById('mobile-menu-card')
    if (menu) gsap.fromTo(menu, { opacity: 0 }, { opacity: 1, duration: 0.25, ease: 'power2.out' })
    if (card) gsap.fromTo(card, { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.3, ease: 'power3.out' })
  }, [mobileOpen])

  return () => {
      window.removeEventListener('resize', syncNavSpacer)
      window.removeEventListener('scroll', onScroll)
      document.removeEventListener('click', onDocClick)
    }
  }, [])

  useEffect(() => {
    const dd = document.getElementById('locations-dropdown')
    if (!dd || typeof (window as any).gsap === 'undefined') return
    const gsap = (window as any).gsap
    if (dropdownOpen) {
      dd.classList.remove('hidden')
      gsap.fromTo(dd, { opacity: 0, y: -12 }, { opacity: 1, y: 0, duration: 0.25, ease: 'power2.out' })
    } else if (!dd.classList.contains('hidden')) {
      gsap.to(dd, {
        opacity: 0,
        y: -12,
        duration: 0.2,
        ease: 'power2.in',
        onComplete: () => dd.classList.add('hidden'),
      })
    }
  }, [dropdownOpen])

  const logoSrc = site.logoUrl || '/sky-riders-native.svg'
  const brand = site.brandName || 'SkyRiders'

  const isHome = pathname === '/'
  const [showSticky, setShowSticky] = useState(false)

  useEffect(() => {
    if (!isHome) return
    let lastY = window.scrollY
    const onScroll = () => {
      const y = window.scrollY
      const placed = document.getElementById('nav-wrap')
      const threshold = placed?.offsetHeight || 80
      if (y <= threshold) {
        setShowSticky(false)
      } else if (y < lastY) {
        setShowSticky(true)
      } else {
        setShowSticky(false)
      }
      lastY = y
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    useEffect(() => {
    if (!mobileOpen) return
    const menu = document.getElementById('mobile-menu')
    const card = document.getElementById('mobile-menu-card')
    if (menu) gsap.fromTo(menu, { opacity: 0 }, { opacity: 1, duration: 0.25, ease: 'power2.out' })
    if (card) gsap.fromTo(card, { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.3, ease: 'power3.out' })
  }, [mobileOpen])

  return () => window.removeEventListener('scroll', onScroll)
  }, [isHome])

  useEffect(() => {
    if (!mobileOpen) return
    const menu = document.getElementById('mobile-menu')
    const card = document.getElementById('mobile-menu-card')
    if (menu) gsap.fromTo(menu, { opacity: 0 }, { opacity: 1, duration: 0.25, ease: 'power2.out' })
    if (card) gsap.fromTo(card, { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.3, ease: 'power3.out' })
  }, [mobileOpen])

  return (
    <>
      <div
        id="nav-wrap"
        className={`${isHome ? 'absolute top-0 left-0 w-full z-40' : 'fixed top-0 left-0 w-full z-50'} transition-transform duration-300`}
      >
        <nav
          id="main-nav"
          className={`w-full h-auto px-4 md:px-12 py-5 md:py-4 flex justify-between items-center ${isHome ? 'bg-transparent' : 'bg-[#fbf8f1]'} transition-colors duration-300`}
        >
          <div className="flex items-center gap-8">
            <Link href="/" className="flex items-center shrink-0">
              <img src={logoSrc} alt={brand} className="h-10 w-auto" />
            </Link>
            <div className="hidden md:flex items-center gap-7 text-[#0f2a4d] text-base font-medium">
              <Link href="/" className="hover:text-[#f6a623] transition">
                {site.navHomeLabel}
              </Link>
              <button
                id="nav-locations-btn"
                type="button"
                onClick={() => setDropdownOpen((v) => !v)}
                className="hover:text-[#f6a623] transition"
              >
                {site.navLocationsLabel} ▾
              </button>
              <a href="/#about" className="hover:text-[#f6a623] transition">
                {site.navAboutLabel}
              </a>
              <a href="/#faq" className="hover:text-[#f6a623] transition">
                {site.navFaqLabel}
              </a>
            </div>
          </div>

          <div className="flex items-center gap-5">
            <div className="hidden md:flex items-center gap-2 text-[#0f2a4d] text-sm font-medium">
              <button
                type="button"
                onClick={() => switchLang('en')}
                className={lang === 'en' ? 'font-bold text-[#f6a623]' : 'hover:text-[#f6a623] transition'}
              >
                EN
              </button>
              <span className="opacity-60">|</span>
              <button
                type="button"
                onClick={() => switchLang('es')}
                className={lang === 'es' ? 'font-bold text-[#f6a623]' : 'hover:text-[#f6a623] transition'}
              >
                ES
              </button>
            </div>
            <a
              id="nav-contact-btn"
              href="/#contact"
              className="bg-[#0f2a4d] hover:bg-[#143a66] text-white font-bold text-sm px-4 md:px-5 py-2 md:py-2.5 rounded-full transition shrink-0"
            >
              {site.navContactLabel}
            </a>
            <button
              type="button"
              aria-label="Menu"
              onClick={() => setMobileOpen(true)}
              className="md:hidden flex flex-col gap-1.5 p-1"
            >
              <span className="w-6 h-0.5 bg-[#0f2a4d] block"></span>
              <span className="w-6 h-0.5 bg-[#0f2a4d] block"></span>
              <span className="w-6 h-0.5 bg-[#0f2a4d] block"></span>
            </button>
          </div>
        </nav>
      </div>

      {mobileOpen && (
        <div
          id="mobile-menu"
          onClick={(e) => {
            if (e.target === e.currentTarget) setMobileOpen(false)
          }}
          className="fixed inset-0 z-50 bg-[#0f2a4d]/25 backdrop-blur-md flex items-end justify-center p-4 md:hidden"
        >
          <div id="mobile-menu-sheet" className="w-full max-w-sm flex flex-col gap-3">
            <div
              id="mobile-menu-card"
              className="w-full bg-[#fbf8f1] border border-[#ded8cc] text-[#0f2a4d] rounded-[28px] p-4 flex flex-col gap-3"
            >
              <div className="w-10 h-1 rounded-full bg-[#0f2a4d]/20 mx-auto"></div>
              <div className="flex flex-col divide-y divide-[#0f2a4d]/10 text-center">
                <Link href="/" onClick={() => setMobileOpen(false)} className="py-3.5 font-semibold text-base">
                  {site.navHomeLabel}
                </Link>
                {locations.map((loc) => (
                  <Link
                    key={loc.id}
                    href={`/locations/${loc.slug}`}
                    onClick={() => setMobileOpen(false)}
                    className="py-3.5 font-semibold text-base"
                  >
                    {loc.title}
                  </Link>
                ))}
                <a href="/#about" onClick={() => setMobileOpen(false)} className="py-3.5 font-semibold text-base">
                  {site.navAboutLabel}
                </a>
                <a href="/#faq" onClick={() => setMobileOpen(false)} className="py-3.5 font-semibold text-base">
                  {site.navFaqLabel}
                </a>
              </div>
              <div className="flex justify-between items-center px-2 pt-1">
                <div className="flex items-center gap-2 text-sm font-semibold">
                  <button
                    type="button"
                    onClick={() => { switchLang('en'); setMobileOpen(false) }}
                    className={lang === 'en' ? 'font-bold text-[#f6a623]' : ''}
                  >
                    EN
                  </button>
                  <span className="opacity-30">|</span>
                  <button
                    type="button"
                    onClick={() => { switchLang('es'); setMobileOpen(false) }}
                    className={lang === 'es' ? 'font-bold text-[#f6a623]' : ''}
                  >
                    ES
                  </button>
                </div>
                <a
                  href="/#contact"
                  onClick={() => setMobileOpen(false)}
                  className="bg-[#0f2a4d] text-white font-bold text-sm px-5 py-2.5 rounded-full"
                >
                  {site.navContactLabel}
                </a>
              </div>
            </div>
            <button
              id="mobile-menu-cancel"
              type="button"
              onClick={() => setMobileOpen(false)}
              className="w-full py-3.5 rounded-2xl bg-[#fbf8f1] text-[#0f2a4d] font-bold text-base"
            >
              {site.mobileCancelLabel}
            </button>
          </div>
        </div>
      )}

      <div
        id="locations-dropdown"
        className="hidden fixed top-20 left-6 md:left-12 z-40 bg-[#fbf8f1] border border-[#ded8cc] text-[#0f2a4d] rounded-2xl p-4 flex flex-col gap-2 min-w-[240px]"
      >
        {locations.map((loc) => (
          <Link
            key={loc.id}
            href={`/locations/${loc.slug}`}
            onClick={() => setDropdownOpen(false)}
            className="px-3 py-2 rounded-xl hover:bg-[#f0ece2] font-medium text-sm"
          >
            {loc.title}
          </Link>
        ))}
      </div>

      {!isHome && <div id="nav-spacer" className="w-full shrink-0"></div>}
      {isHome && (
        <div
          id="nav-wrap-sticky"
          className="fixed top-0 left-0 w-full z-50 transition-transform duration-300"
          style={{ transform: showSticky ? 'translateY(0)' : 'translateY(-100%)' }}
        >
          <nav className="w-full h-auto px-4 md:px-12 py-5 md:py-4 flex justify-between items-center bg-[#fbf8f1] transition-colors duration-300">
            <div className="flex items-center gap-8">
              <Link href="/" className="flex items-center shrink-0">
                <img src={logoSrc} alt={brand} className="h-10 w-auto" />
              </Link>
              <div className="hidden md:flex items-center gap-7 text-[#0f2a4d] text-base font-medium">
                <Link href="/" className="hover:text-[#f6a623] transition">{site.navHomeLabel}</Link>
                <button type="button" onClick={() => setDropdownOpen((v) => !v)} className="hover:text-[#f6a623] transition">{site.navLocationsLabel} ▾</button>
                <Link href="/#about" className="hover:text-[#f6a623] transition">{site.navAboutLabel}</Link>
                <Link href="/#faq" className="hover:text-[#f6a623] transition">{site.navFaqLabel}</Link>
              </div>
            </div>
            <div className="flex items-center gap-5">
              <Link href="/#contact" className="bg-[#0f2a4d] hover:bg-[#143a66] text-white font-semibold text-sm px-5 py-2.5 rounded-full transition">{site.navContactLabel}</Link>
              <button type="button" onClick={() => setMobileOpen(true)} className="md:hidden text-[#0f2a4d] p-2" aria-label="Menu">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16"/></svg>
              </button>
            </div>
          </nav>
        </div>
      )}
    </>
  )
}
