'use client'

import React, { useEffect, useRef, useState } from 'react'
import Link from 'next/link'

export interface HeroLocationOption {
  id: string | number
  title: string
  slug: string
}

export interface HeroTourOption {
  id: string | number
  title: string
  slug: string
  duration: string
  locationId?: string | number | null
}

export function HeroBookingBar({
  locations,
  tours,
  bookTourLabel = 'Book Tour',
}: {
  locations: HeroLocationOption[]
  tours: HeroTourOption[]
  bookTourLabel?: string
}) {
  const [selectedLocId, setSelectedLocId] = useState<string | number>(locations[0]?.id ?? '')
  const filteredTours = tours.filter(
    (t) => !selectedLocId || !t.locationId || String(t.locationId) === String(selectedLocId)
  )
  const activeTours = filteredTours.length > 0 ? filteredTours : tours

  const [selectedTourId, setSelectedTourId] = useState<string | number>(activeTours[0]?.id ?? '')

  const locMenuRef = useRef<HTMLDivElement>(null)
  const durMenuRef = useRef<HTMLDivElement>(null)
  const barRef = useRef<HTMLDivElement>(null)

  const selectedLoc = locations.find((l) => String(l.id) === String(selectedLocId)) || locations[0]
  const selectedTour =
    activeTours.find((t) => String(t.id) === String(selectedTourId)) || activeTours[0]

  const closeMenu = (menu: HTMLDivElement | null) => {
    if (!menu || menu.classList.contains('hidden')) return
    const gsap = (window as any).gsap
    if (gsap) {
      gsap.killTweensOf(menu)
      gsap.to(menu, {
        y: 16,
        opacity: 0,
        duration: 0.18,
        ease: 'power2.in',
        onComplete: () => {
          menu.classList.add('hidden')
          gsap.set(menu, { clearProps: 'all' })
        },
      })
    } else {
      menu.classList.add('hidden')
    }
  }

  const toggleMenu = (which: 'loc' | 'dur') => {
    const target = which === 'loc' ? locMenuRef.current : durMenuRef.current
    const other = which === 'loc' ? durMenuRef.current : locMenuRef.current
    if (!target) return

    if (other && !other.classList.contains('hidden')) {
      other.classList.add('hidden')
    }

    const gsap = (window as any).gsap
    if (target.classList.contains('hidden')) {
      target.classList.remove('hidden')
      if (gsap) {
        gsap.killTweensOf(target)
        gsap.fromTo(
          target,
          { y: 16, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.25, ease: 'power3.out' }
        )
      }
    } else {
      closeMenu(target)
    }
  }

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (barRef.current && !barRef.current.contains(e.target as Node)) {
        closeMenu(locMenuRef.current)
        closeMenu(durMenuRef.current)
      }
    }
    document.addEventListener('click', onDocClick)
    return () => document.removeEventListener('click', onDocClick)
  }, [])

  const targetHref = selectedTour
    ? `/tours/${selectedTour.slug}`
    : selectedLoc
      ? `/locations/${selectedLoc.slug}`
      : '#locations'

  return (
    <div ref={barRef} className="w-full flex flex-col md:flex-row items-stretch gap-3">
      <div className="flex-1 min-w-0 flex flex-col md:flex-row items-stretch gap-3">
        {/* Dropdown 1: Location */}
        <div className="relative flex-1">
          <button
            type="button"
            onClick={() => toggleMenu('loc')}
            className="w-full h-full flex items-center gap-3 px-4 py-3 bg-[#0f2a4d]/25 backdrop-blur-md rounded-2xl text-left"
          >
            <div className="w-auto shrink-0 text-[#f6a623]">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 21s-6-5.686-6-10a6 6 0 1112 0c0 4.314-6 10-6 10z" />
                <circle cx="12" cy="11" r="2" />
              </svg>
            </div>
            <span id="loc-select-label" className="flex-1 text-white font-medium text-sm">
              {selectedLoc?.title || 'La Fortuna / Arenal'}
            </span>
            <span className="text-white/70 text-xs">▾</span>
          </button>

          <div
            id="loc-select-menu"
            ref={locMenuRef}
            className="hidden absolute bottom-full left-0 mb-2 w-full bg-[#0f2a4d]/25 backdrop-blur-md rounded-2xl p-2 flex flex-col gap-1 z-30"
          >
            {locations.map((loc) => (
              <button
                key={loc.id}
                type="button"
                onClick={() => {
                  setSelectedLocId(loc.id)
                  const nextTours = tours.filter(
                    (t) => !t.locationId || String(t.locationId) === String(loc.id)
                  )
                  if (nextTours[0]) {
                    setSelectedTourId(nextTours[0].id)
                  }
                  closeMenu(locMenuRef.current)
                }}
                className="w-full text-left px-3 py-2 rounded-xl text-white text-sm font-medium hover:bg-white/15"
              >
                {loc.title}
              </button>
            ))}
          </div>
        </div>

        {/* Dropdown 2: Duration / Tour */}
        <div className="relative flex-1">
          <button
            type="button"
            onClick={() => toggleMenu('dur')}
            className="w-full h-full flex items-center gap-3 px-4 py-3 bg-[#0f2a4d]/25 backdrop-blur-md rounded-2xl text-left"
          >
            <div className="w-auto shrink-0 text-[#f6a623]">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="9" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 7v5l3 3" />
              </svg>
            </div>
            <span id="dur-select-label" className="flex-1 text-white font-medium text-sm">
              {selectedTour ? `${selectedTour.duration} — ${selectedTour.title}` : '15 min — Intro Flight'}
            </span>
            <span className="text-white/70 text-xs">▾</span>
          </button>

          <div
            id="dur-select-menu"
            ref={durMenuRef}
            className="hidden absolute bottom-full left-0 mb-2 w-full bg-[#0f2a4d]/25 backdrop-blur-md rounded-2xl p-2 flex flex-col gap-1 z-30"
          >
            {activeTours.map((tour) => (
              <button
                key={tour.id}
                type="button"
                onClick={() => {
                  setSelectedTourId(tour.id)
                  closeMenu(durMenuRef.current)
                }}
                className="w-full text-left px-3 py-2 rounded-xl text-white text-sm font-medium hover:bg-white/15"
              >
                {tour.duration} — {tour.title}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Book Tour Button (same height as inputs via items-stretch) */}
      <div className="w-auto shrink-0 flex">
        <Link
          href={targetHref}
          className="w-full md:w-auto flex items-center justify-center gap-3 bg-white hover:bg-[#f0ece2] text-[#0f2a4d] font-bold text-sm px-8 py-3 rounded-full transition"
        >
          <div className="w-auto shrink-0 flex items-center">
            <svg className="w-5 h-5 text-[#f6a623]" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </div>
          <span>{bookTourLabel}</span>
        </Link>
      </div>
    </div>
  )
}
