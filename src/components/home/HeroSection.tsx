import React from 'react'

export interface HeroSectionProps {
  heading: string
  subheading: string
  primaryCta: { label: string; href: string }
  secondaryCta: { label: string; href: string }
}

export function HeroSection({ heading, subheading, primaryCta, secondaryCta }: HeroSectionProps) {
  return (
    <section
      id="first-section"
      data-section="home-section-01"
      data-component="section"
      data-id="home-section-01"
      data-testid="home-section-01"
      aria-label="Home Hero"
      className="sr-hero"
    >
      <video id="hero-vid-desktop" autoPlay muted loop playsInline aria-hidden="true" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', zIndex: 0 }} />
      <div className="sr-hero__overlay" aria-hidden="true" />
      <div className="sr-hero__content sr-container">
        <h1 className="sr-hero__heading" data-field="heading">
          {heading}
        </h1>
        <p className="sr-hero__subheading" data-field="description">
          {subheading}
        </p>
        <div className="sr-hero__actions">
          <a href={primaryCta.href} className="sr-hero__btn sr-hero__btn--primary">
            {primaryCta.label}
          </a>
          <a href={secondaryCta.href} className="sr-hero__btn sr-hero__btn--secondary">
            {secondaryCta.label}
          </a>
          <button type="button" className="sr-hero__btn sr-hero__btn--secondary">
            Book Tour
          </button>
        </div>
      </div>
    </section>
  )
}
