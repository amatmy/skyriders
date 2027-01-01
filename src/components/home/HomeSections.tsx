import React from 'react'

export function LocationsSection() {
  const locs = [
    { eyebrow: 'La Fortuna', title: 'Arenal Volcano', image: 'https://images.unsplash.com/photo-1518182170546-07661fd94144?auto=format&fit=crop&w=900&q=80' },
    { eyebrow: 'Quepos', title: 'Manuel Antonio', image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=80' },
  ]
  return (
    <section id="locations" data-section="home-section-02" data-component="section" data-id="home-section-02" data-testid="home-section-02" aria-label="Home Locations" className="sr-section sr-locations">
      <div className="sr-container" style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
        <div>
          <span className="sr-eyebrow" data-field="eyebrow">SCENIC FLIGHTS</span>
          <h2 className="sr-h2 sr-h2--accent sr-h2--sm" data-field="heading">Choose Your Location</h2>
          <button type="button" aria-label="Next location" className="sr-btn-inline sr-btn-inline--glass" style={{ display: 'none' }}>→</button>
        </div>
        <div className="sr-locations__grid">
          {locs.map((l) => (
            <a key={l.title} href="/locations/la-fortuna" className="sr-loc-card" style={{ backgroundImage: `url('${l.image}')` }}>
              <span className="sr-eyebrow sr-eyebrow--light">{l.eyebrow}</span>
              <h3 style={{ margin: 0 }}>{l.title}</h3>
              <span>VIEW</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}

export function ExperienceSection() {
  const cards = [
    { title: 'Open-Cockpit Freedom', description: 'No windows between you and the open sky.' },
    { title: 'DGAC-Certified Pilots', description: 'Experienced local pilots focused on your safety.' },
    { title: 'Iconic Views', description: 'Volcanoes, rainforests, crater lakes, and coastlines.' },
  ]
  return (
    <section id="third-section" data-section="home-section-03" data-component="section" data-id="home-section-03" data-testid="home-section-03" aria-label="Home Experience" className="sr-section sr-experience">
      <div className="sr-container">
        <div className="sr-experience__banner" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1920&q=80')" }}>
          <div>
            <span className="sr-eyebrow sr-eyebrow--light" data-field="eyebrow">THE SKY RIDERS EXPERIENCE</span>
            <h2 className="sr-h2 sr-h2--accent sr-h2--lg" data-field="heading">More Than a Flight.</h2>
            <button type="button" aria-label="Next experience" style={{ display: 'none' }}>→</button>
            <p className="sr-lead sr-lead--light" data-field="description">Open-cockpit ultralight flights over Costa Rica&apos;s most iconic landscapes.</p>
          </div>
          <div className="sr-experience__grid">
            {cards.map((c) => (
              <div key={c.title} className="sr-exp-card">
                <h3 style={{ margin: 0 }}>{c.title}</h3>
                <p className="sr-lead">{c.description}</p>
              </div>
            ))}
          </div>
          <div>
            <a href="#locations" className="sr-btn-inline sr-btn-inline--yellow">Book a Flight</a>
          </div>
        </div>
      </div>
    </section>
  )
}

export function StatsSection() {
  const stats = [
    { value: '20+', label: 'Years Flying' },
    { value: '100%', label: 'Safety Record' },
    { value: 'DGAC', label: 'Certified Pilots' },
    { value: 'Insured', label: 'Every Aircraft' },
  ]
  return (
    <section data-section="home-section-04" data-component="section" data-id="home-section-04" data-testid="home-section-04" aria-label="Home Stats" className="sr-section sr-stats">
      <div className="sr-container" style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
        <h2 className="sr-h2 sr-h2--sm" data-field="heading">Sky Riders in Numbers</h2>
        <div className="sr-stats__grid">
          {stats.map((s) => (
            <div key={s.label}>
              <h3 style={{ margin: 0 }}>
                <span className="sr-stat__value">{s.value}</span>
                <span className="sr-stat__label">{s.label}</span>
              </h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export function ReviewsSection() {
  return (
    <section id="reviews" data-section="home-section-05" data-component="section" data-id="home-section-05" data-testid="home-section-05" aria-label="Home Reviews" className="sr-section sr-reviews">
      <div className="sr-container" style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
        <div>
          <span className="sr-eyebrow sr-eyebrow--light" data-field="eyebrow">REAL PEOPLE. REAL EXPERIENCES.</span>
          <h2 className="sr-h2 sr-h2--accent sr-h2--sm" data-field="heading">Don&apos;t Just Take Our Word for It.</h2>
          <button type="button" aria-label="View reviews" style={{ display: 'none' }}>Reviews</button>
        </div>
        <div className="sr-reviews__grid">
          <div className="sr-review-card">
            <p className="sr-lead sr-lead--light" data-field="description">An unforgettable experience flying right past Arenal Volcano.</p>
            <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&q=80" alt="Reviewer" style={{ width: '40px', height: '40px', borderRadius: '9999px', objectFit: 'cover' }} />
            <strong>Verified Google Reviewer</strong>
          </div>
          <div className="sr-review-card sr-review-card--photo" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=80')" }} />
          <div className="sr-review-card sr-review-card--light">
            <h3 style={{ margin: 0 }}>Google Reviews</h3>
            <p className="sr-lead">Rated 5 stars by travelers flying over Arenal &amp; Manuel Antonio.</p>
            <a href="#reviews" className="sr-btn-inline sr-btn-inline--yellow">Read Reviews</a>
          </div>
        </div>
      </div>
    </section>
  )
}

export function GallerySection() {
  const imgs = [
    'https://images.unsplash.com/photo-1508739773434-c26b3d09e071?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1518182170546-07661fd94144?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=600&q=80',
  ]
  return (
    <section data-section="home-section-06" data-component="section" data-id="home-section-06" data-testid="home-section-06" aria-label="Home Gallery" className="sr-section sr-gallery">
      <div className="sr-container" style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
        <div className="sr-gallery__header">
          <span className="sr-eyebrow" data-field="eyebrow">A GLIMPSE FROM ABOVE</span>
          <h2 className="sr-h2 sr-h2--accent sr-h2--sm" data-field="heading">This Could Be Your View.</h2>
          <p className="sr-lead" data-field="description">No windows. No crowds. Just you, the open sky and Costa Rica below.</p>
          <button type="button" aria-label="Open gallery fullscreen" style={{ display: 'none' }}>fullscreen</button>
        </div>
        <div className="sr-gallery__grid">
          {imgs.map((src, i) => (
            <div key={src} className="sr-gallery__item" style={{ backgroundImage: `url('${src}')` }} aria-label={`Aerial photo ${i + 1}`} />
          ))}
        </div>
      </div>
    </section>
  )
}

export function StorySection() {
  return (
    <section id="about" data-section="home-section-07" data-component="section" data-id="home-section-07" data-testid="home-section-07" aria-label="Home Story" className="sr-section sr-story">
      <div className="sr-container" style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
        <div className="sr-divider" />
        <div>
          <span className="sr-eyebrow" data-field="eyebrow">OUR STORY</span>
          <h2 className="sr-h2 sr-h2--accent sr-h2--lg" data-field="heading">Two Decades Above Costa Rica.</h2>
        </div>
        <div className="sr-story__cols">
          <p className="sr-lead" data-field="description">Founded in 2001 by Costa Rican airline pilot Rodolfo Chinchilla, SkyRiders Flight Tours began in La Fortuna with a simple belief: everyone deserves to experience the pure freedom of open-cockpit flight.</p>
          <p className="sr-lead">Today, our licensed pilots and dedicated ground crew maintain every Quicksilver aircraft to strict aviation standards before each takeoff.</p>
        </div>
        <div className="sr-divider" />
      </div>
    </section>
  )
}

export function TeamSection() {
  const members = [
    { name: 'Rodolfo Chinchilla', role: 'Chief Pilot & GM', photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80' },
    { name: 'César Chinchilla', role: 'Head of Training', photo: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=80' },
    { name: 'Maynor López', role: 'Senior Pilot', photo: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=600&q=80' },
  ]
  return (
    <section data-section="home-section-08" data-component="section" data-id="home-section-08" data-testid="home-section-08" aria-label="Home Team" className="sr-section sr-team">
      <div className="sr-container" style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
        <div>
          <span className="sr-eyebrow sr-eyebrow--light" data-field="eyebrow">MEET THE TEAM</span>
          <h2 className="sr-h2 sr-h2--light sr-h2--lg" data-field="heading">The People Behind Sky Riders.</h2>
          <button type="button" aria-label="Next team member" style={{ display: 'none' }}>→</button>
          <p className="sr-lead sr-lead--light" data-field="description">Licensed pilots and dedicated ground crew committed to your safety and experience.</p>
        </div>
        <div className="sr-team__grid">
          {members.map((m) => (
            <div key={m.name} className="sr-team-card">
              <div className="sr-team-card__avatar" style={{ backgroundImage: `url('${m.photo}')` }} />
              <h3 style={{ margin: 0 }}>{m.name}</h3>
              <span className="sr-lead">{m.role}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export function FleetSection() {
  return (
    <section id="fleet-section" data-section="home-section-09" data-component="section" data-id="home-section-09" data-testid="home-section-09" aria-label="Home Fleet" className="sr-section sr-fleet">
      <div className="sr-container" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        <div>
          <span className="sr-eyebrow" data-field="eyebrow">OUR FLEET</span>
          <h2 className="sr-h2 sr-h2--accent sr-h2--lg" data-field="heading">Quicksilver Ultralights.</h2>
          <p className="sr-lead" data-field="description">Every aircraft in our fleet is maintained to strict aviation standards and inspected before every takeoff.</p>
        </div>
        <h3 style={{ margin: 0 }}>Quicksilver MXL II Sport</h3>
      </div>
    </section>
  )
}

export function FaqSection() {
  const faqs = [
    { q: 'Do I need any previous flying experience?', a: 'No — our DGAC-certified pilots handle everything so you can relax and enjoy the view.' },
    { q: 'How long are the flights?', a: 'Flights range from 10 to 60 minutes depending on the tour you choose.' },
    { q: 'What should I bring?', a: 'Closed-toe shoes, a light jacket or windbreaker, and a phone or camera with a strap.' },
  ]
  return (
    <section id="faq" data-section="home-section-10" data-component="section" data-id="home-section-10" data-testid="home-section-10" aria-label="Home FAQ" className="sr-section sr-faq">
      <div className="sr-container" style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
        <div className="sr-divider" />
        <div className="sr-faq__layout">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <div>
              <span className="sr-eyebrow" data-field="eyebrow">BEFORE YOU FLY</span>
              <h2 className="sr-h2 sr-h2--lg" data-field="heading">Frequently Asked Questions</h2>
              <p className="sr-lead" data-field="description">Everything you need to know before your flight.</p>
            </div>
            <div className="sr-faq__support">
              <h3 style={{ margin: 0 }}>Still have questions?</h3>
              <p className="sr-lead sr-lead--light">Message our flight desk directly on WhatsApp.</p>
              <a href="#whatsapp" className="sr-btn-inline sr-btn-inline--green">WhatsApp Us</a>
            </div>
          </div>
          <div className="sr-faq__list">
            {faqs.map((f) => (
              <div key={f.q} className="sr-faq__item">
                <button type="button" style={{ background: 'none', border: 'none', textAlign: 'left', padding: 0, cursor: 'pointer' }}><h3 style={{ margin: 0 }}>{f.q}</h3></button>
                <p className="sr-lead">{f.a}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export function CtaSection() {
  return (
    <section data-section="home-section-11" data-component="section" data-id="home-section-11" data-testid="home-section-11" aria-label="Home CTA" className="sr-section sr-cta">
      <div className="sr-container">
        <div className="sr-cta__banner" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1920&q=80')" }}>
          <h2 className="sr-h2 sr-h2--light sr-h2--lg" data-field="heading">Ready to Take Flight?</h2>
          <p className="sr-lead sr-lead--light" data-field="description">Your next Costa Rican adventure starts in the sky.</p>
          <div className="sr-cta__actions">
            <a href="#book" className="sr-btn-inline sr-btn-inline--yellow">Book a Flight</a>
            <a href="#whatsapp" className="sr-btn-inline sr-btn-inline--glass">WhatsApp Us</a>
          </div>
        </div>
      </div>
    </section>
  )
}
