import type { HomeSections, LocationSections, TourSections } from './page-sections'

type SectionFieldMap<T> = {
  [K in keyof T]-?: {
    [F in keyof NonNullable<T[K]>]-?: string
  }
}

export const HOME_SECTIONS_MAP = {
  hero: {
    heroTitle: '[data-section="Hero"] [data-cms-field="heroTitle"]',
    heroPrimaryBtnText: '[data-section="Hero"] [data-cms-field="heroPrimaryBtnText"]',
    heroBookTourBtnText: '[data-section="Hero"] [data-cms-field="heroBookTourBtnText"]',
    heroWhatsappBtnText: '[data-section="Hero"] [data-cms-field="heroWhatsappBtnText"]',
    heroImage: '[data-section="Hero"] [data-cms-field="heroImage"]',
  },
  locations: {
    locationsEyebrow: '[data-section="Locations"] [data-cms-field="locationsEyebrow"]',
    locationsHeading: '[data-section="Locations"] [data-cms-field="locationsHeading"]',
    locationCardTopBadge: '[data-section="Locations"] [data-cms-field="locationCardTopBadge"]',
    locationCardCtaText: '[data-section="Locations"] [data-cms-field="locationCardCtaText"]',
  },
  experience: {
    experienceEyebrow: '[data-section="Experience"] [data-cms-field="experienceEyebrow"]',
    experienceHeading: '[data-section="Experience"] [data-cms-field="experienceHeading"]',
    experienceSubtitle: '[data-section="Experience"] [data-cms-field="experienceSubtitle"]',
    experienceBgImage: '[data-section="Experience"] [data-cms-field="experienceBgImage"]',
    experienceCards: '[data-section="Experience"] [data-cms-field="experienceCards"]',
  },
  stats: {
    statsHeading: '[data-section="Stats"] [data-cms-field="statsHeading"]',
    stats: '[data-section="Stats"] [data-cms-field="stats"]',
  },
  reviews: {
    reviewsEyebrow: '[data-section="Reviews"] [data-cms-field="reviewsEyebrow"]',
    reviewsHeading: '[data-section="Reviews"] [data-cms-field="reviewsHeading"]',
    reviewQuote: '[data-section="Reviews"] [data-cms-field="reviewQuote"]',
    reviewAuthor: '[data-section="Reviews"] [data-cms-field="reviewAuthor"]',
    reviewFlightLabel: '[data-section="Reviews"] [data-cms-field="reviewFlightLabel"]',
    reviewAvatar: '[data-section="Reviews"] [data-cms-field="reviewAvatar"]',
    reviewPhotoCardImage: '[data-section="Reviews"] [data-cms-field="reviewPhotoCardImage"]',
    reviewPhotoCardBtnText: '[data-section="Reviews"] [data-cms-field="reviewPhotoCardBtnText"]',
    reviewScoreTitle: '[data-section="Reviews"] [data-cms-field="reviewScoreTitle"]',
    reviewScoreSubtitle: '[data-section="Reviews"] [data-cms-field="reviewScoreSubtitle"]',
    reviewScoreDescription: '[data-section="Reviews"] [data-cms-field="reviewScoreDescription"]',
    reviewsBottomBtnText: '[data-section="Reviews"] [data-cms-field="reviewsBottomBtnText"]',
  },
  gallery: {
    galleryEyebrow: '[data-section="Gallery"] [data-cms-field="galleryEyebrow"]',
    galleryHeading: '[data-section="Gallery"] [data-cms-field="galleryHeading"]',
    gallerySubtitle: '[data-section="Gallery"] [data-cms-field="gallerySubtitle"]',
    galleryImages: '[data-section="Gallery"] [data-cms-field="galleryImages"]',
  },
  story: {
    storyEyebrow: '[data-section="Our Story"] [data-cms-field="storyEyebrow"]',
    storyHeading: '[data-section="Our Story"] [data-cms-field="storyHeading"]',
    storyLeft: '[data-section="Our Story"] [data-cms-field="storyLeft"]',
    storyRight: '[data-section="Our Story"] [data-cms-field="storyRight"]',
    storyStatHeading: '[data-section="Our Story"] [data-cms-field="storyStatHeading"]',
    storyStatLabel: '[data-section="Our Story"] [data-cms-field="storyStatLabel"]',
  },
  team: {
    teamEyebrow: '[data-section="Meet The Team"] [data-cms-field="teamEyebrow"]',
    teamHeading: '[data-section="Meet The Team"] [data-cms-field="teamHeading"]',
    teamSubtitle: '[data-section="Meet The Team"] [data-cms-field="teamSubtitle"]',
    teamMembers: '[data-section="Meet The Team"] [data-cms-field="teamMembers"]',
  },
  fleet: {
    fleetEyebrow: '[data-section="Our Fleet"] [data-cms-field="fleetEyebrow"]',
    fleetHeading: '[data-section="Our Fleet"] [data-cms-field="fleetHeading"]',
    fleetSubtitle: '[data-section="Our Fleet"] [data-cms-field="fleetSubtitle"]',
    fleetAircraft: '[data-section="Our Fleet"] [data-cms-field="fleetAircraft"]',
  },
  faq: {
    faqs: '#faq #faq-list',
  },
  cta: {
    ctaBgImage: '[data-section="Final CTA Banner"] [data-cms-field="ctaBgImage"]',
    ctaHeading: '[data-section="Final CTA Banner"] [data-cms-field="ctaHeading"]',
    ctaSubtitle: '[data-section="Final CTA Banner"] [data-cms-field="ctaSubtitle"]',
    ctaPrimaryBtnText: '[data-section="Final CTA Banner"] [data-cms-field="ctaPrimaryBtnText"]',
    ctaWhatsappBtnText: '[data-section="Final CTA Banner"] [data-cms-field="ctaWhatsappBtnText"]',
  },
  seo: {
    seoTitle: 'head > title',
    seoDescription: 'head > meta[name="description"]',
    seoKeywords: 'head > meta[name="keywords"]',
    seoOgImage: 'head > meta[property="og:image"]',
  },
} as const satisfies SectionFieldMap<HomeSections>

export const LOCATION_SECTIONS_MAP = {
  hero: {
    title: '[data-section="Hero"] [data-cms-field="title"]',
    slug: 'meta[property="og:url"]',
    subtitle: '[data-section="Hero"] [data-cms-field="subtitle"]',
    durationRange: '[data-section="Hero"] [data-cms-field="durationRange"]',
    airport: '[data-section="Hero"] [data-cms-field="airport"]',
    description: '[data-section="Hero"] [data-cms-field="description"]',
    heroImage: '[data-section="Hero"] [data-cms-field="heroImage"]',
    breadcrumbPrefix: '[data-section="Hero"] [data-cms-field="breadcrumbPrefix"]',
    allFlightsBtnText: '[data-section="Hero"] [data-cms-field="allFlightsBtnText"]',
    locationBtnText: '[data-section="Hero"] [data-cms-field="locationBtnText"]',
    exploreBtnText: '[data-section="Hero"] [data-cms-field="exploreBtnText"]',
    whatsappBtnText: '[data-section="Hero"] [data-cms-field="whatsappBtnText"]',
  },
  availableFlights: {
    availableFlightsHeading: '[data-section="Available Flights"] [data-cms-field="availableFlightsHeading"]',
    availableFlightsSubtitle: '[data-section="Available Flights"] [data-cms-field="availableFlightsSubtitle"]',
    availableFlightsCta: '[data-section="Available Flights"] [data-cms-field="availableFlightsCta"]',
    tourCardViewText: '[data-section="Available Flights"] a[href^="/tours/"]',
    tourCardBookText: '[data-section="Available Flights"] [data-cms-field="tourCardBookText"]',
  },
  daySteps: {
    dayHeading: '[data-section="What Happens on the Day"] [data-cms-field="dayHeading"]',
    daySubtitle: '[data-section="What Happens on the Day"] [data-cms-field="daySubtitle"]',
    daySteps: '[data-section="What Happens on the Day"] [data-cms-field="daySteps"]',
  },
  faq: {
    faqs: '#faq #faq-list',
  },
  cta: {
    ctaBgImage: '[data-section="Final CTA Banner"] [data-cms-field="ctaBgImage"]',
    ctaHeading: '[data-section="Final CTA Banner"] [data-cms-field="ctaHeading"]',
    ctaSubtitle: '[data-section="Final CTA Banner"] [data-cms-field="ctaSubtitle"]',
    ctaPrimaryBtnText: '[data-section="Final CTA Banner"] [data-cms-field="ctaPrimaryBtnText"]',
    ctaWhatsappBtnText: '[data-section="Final CTA Banner"] [data-cms-field="ctaWhatsappBtnText"]',
  },
  seo: {
    seoTitle: 'head > title',
    seoDescription: 'head > meta[name="description"]',
    seoKeywords: 'head > meta[name="keywords"]',
    seoOgImage: 'head > meta[property="og:image"]',
  },
} as const satisfies SectionFieldMap<LocationSections>

export const TOUR_SECTIONS_MAP = {
  overview: {
    title: '[data-cms-field="title"]',
    slug: 'meta[property="og:url"]',
    location: '[data-cms-field="location"]',
    price: '[data-cms-field="price"]',
    priceDisplay: '[data-cms-field="priceDisplay"]',
    duration: '[data-cms-field="duration"]',
    durationLabel: '[data-cms-field="durationLabel"]',
    airport: '[data-cms-field="airport"]',
    departurePrefix: '[data-cms-field="departurePrefix"]',
    departureLabel: '[data-cms-field="departureLabel"]',
    requestBtnText: '[data-cms-field="requestBtnText"]',
    whatsappBtnText: '[data-cms-field="whatsappBtnText"]',
    tagline: '[data-cms-field="tagline"]',
    description: '[data-cms-field="description"]',
    includesNote: '[data-cms-field="includesNote"]',
    gallery: '[data-cms-field="gallery"]',
  },
  highlights: {
    highlightsHeading: '[data-cms-field="highlightsHeading"]',
    highlights: '[data-cms-field="highlights"]',
  },
  infoCards: {
    infoItems: '[data-cms-field="infoItems"]',
  },
  form: {
    formHeading: '#request-form [data-cms-field="formHeading"]',
    formSubtitle: '#request-form [data-cms-field="formSubtitle"]',
    formFields: '#request-form [data-cms-field="formFields"]',
    formSubmitText: '#request-form [data-cms-field="formSubmitText"]',
  },
  packingAndWhatsapp: {
    whatToBringHeading: '[data-cms-field="whatToBringHeading"]',
    whatToBringItems: '[data-cms-field="whatToBringItems"]',
    sameDayHeading: '[data-cms-field="sameDayHeading"]',
    sameDayText: '[data-cms-field="sameDayText"]',
    sameDayBtnText: '[data-cms-field="sameDayBtnText"]',
  },
  faq: {
    faqs: '#faq #faq-list',
  },
  related: {
    relatedHeading: '[data-cms-field="relatedHeading"]',
  },
  seo: {
    seoTitle: 'head > title',
    seoDescription: 'head > meta[name="description"]',
    seoKeywords: 'head > meta[name="keywords"]',
    seoOgImage: 'head > meta[property="og:image"]',
  },
} as const satisfies SectionFieldMap<TourSections>
