import React from 'react'
import { HeroSection } from '../../components/home/HeroSection'
import {
  LocationsSection,
  ExperienceSection,
  StatsSection,
  ReviewsSection,
  GallerySection,
  StorySection,
  TeamSection,
  FleetSection,
  FaqSection,
  CtaSection,
} from '../../components/home/HomeSections'

export default function HomePage() {
  return (
    <main>
      <HeroSection
        heading="Fly Above Costa Rica."
        subheading="Soar above volcanoes, rainforest, and coastline in an open-cockpit ultralight with DGAC-certified pilots."
        primaryCta={{ label: 'View Flights', href: '#locations' }}
        secondaryCta={{ label: 'WhatsApp Us', href: '#whatsapp' }}
      />
      <LocationsSection />
      <ExperienceSection />
      <StatsSection />
      <ReviewsSection />
      <GallerySection />
      <StorySection />
      <TeamSection />
      <FleetSection />
      <FaqSection />
      <CtaSection />
    </main>
  )
}
