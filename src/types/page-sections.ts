// ============================================================================
// Shared Types & Interfaces
// ============================================================================

export type Locale = 'en' | 'es'

export type MediaRef = number | string | { id: number | string; url?: string; alt?: string }

export interface FaqItem {
  id?: string
  question: string
  answer: string
}

export interface InfoItem {
  id?: string
  icon?: string
  label: string
  description: string
}

export interface FormFieldItem {
  id?: string
  name: string
  label: string
  type?: 'text' | 'email' | 'tel' | 'number' | 'date' | 'textarea' | 'select'
  placeholder?: string
  required?: boolean
}

export interface SeoSection {
  seoTitle?: string
  seoDescription?: string
  seoKeywords?: string
  seoOgImage?: MediaRef
}

// ============================================================================
// Home Page Sections
// ============================================================================

export interface HomeHeroSection {
  heroTitle?: string
  heroPrimaryBtnText?: string
  heroBookTourBtnText?: string
  heroWhatsappBtnText?: string
  heroImage?: MediaRef
}

export interface HomeLocationsSection {
  locationsEyebrow?: string
  locationsHeading?: string
  locationCardTopBadge?: string
  locationCardCtaText?: string
}

export interface ExperienceCard {
  id?: string
  title: string
  description: string
  ctaText?: string
  ctaUrl?: string
}

export interface HomeExperienceSection {
  experienceEyebrow?: string
  experienceHeading?: string
  experienceSubtitle?: string
  experienceBgImage?: MediaRef
  experienceCards?: ExperienceCard[]
}

export interface StatItem {
  id?: string
  value: string
  label: string
}

export interface HomeStatsSection {
  statsHeading?: string
  stats?: StatItem[]
}

export interface HomeReviewsSection {
  reviewsEyebrow?: string
  reviewsHeading?: string
  reviewQuote?: string
  reviewAuthor?: string
  reviewFlightLabel?: string
  reviewAvatar?: MediaRef
  reviewPhotoCardImage?: MediaRef
  reviewPhotoCardBtnText?: string
  reviewScoreTitle?: string
  reviewScoreSubtitle?: string
  reviewScoreDescription?: string
  reviewsBottomBtnText?: string
}

export interface GalleryImageItem {
  id?: string
  image: MediaRef
  caption?: string
}

export interface HomeGallerySection {
  galleryEyebrow?: string
  galleryHeading?: string
  gallerySubtitle?: string
  galleryImages?: GalleryImageItem[]
}

export interface HomeStorySection {
  storyEyebrow?: string
  storyHeading?: string
  storyLeft?: string
  storyRight?: string
  storyStatHeading?: string
  storyStatLabel?: string
}

export interface TeamMember {
  id?: string
  name: string
  role: string
  photo?: MediaRef
}

export interface HomeTeamSection {
  teamEyebrow?: string
  teamHeading?: string
  teamSubtitle?: string
  teamMembers?: TeamMember[]
}

export interface FleetAircraft {
  id?: string
  name: string
  engine?: string
  type?: string
  description?: string
  image?: MediaRef
}

export interface HomeFleetSection {
  fleetEyebrow?: string
  fleetHeading?: string
  fleetSubtitle?: string
  fleetAircraft?: FleetAircraft[]
}

export interface HomeFaqSection {
  faqs?: FaqItem[]
}

export interface HomeCtaSection {
  ctaBgImage?: MediaRef
  ctaHeading?: string
  ctaSubtitle?: string
  ctaPrimaryBtnText?: string
  ctaWhatsappBtnText?: string
}

export type HomeSeoSection = SeoSection

export interface HomeSections {
  hero: HomeHeroSection
  locations: HomeLocationsSection
  experience: HomeExperienceSection
  stats: HomeStatsSection
  reviews: HomeReviewsSection
  gallery: HomeGallerySection
  story: HomeStorySection
  team: HomeTeamSection
  fleet: HomeFleetSection
  faq: HomeFaqSection
  cta: HomeCtaSection
  seo: HomeSeoSection
}

// ============================================================================
// Location Page Sections
// ============================================================================

export interface LocationHeroSection {
  title: string
  slug: string
  subtitle?: string
  durationRange?: string
  airport?: string
  description?: string
  heroImage?: MediaRef
  breadcrumbPrefix?: string
  allFlightsBtnText?: string
  locationBtnText?: string
  exploreBtnText?: string
  whatsappBtnText?: string
}

export interface LocationAvailableFlightsSection {
  availableFlightsHeading?: string
  availableFlightsSubtitle?: string
  availableFlightsCta?: string
  tourCardViewText?: string
  tourCardBookText?: string
}

export interface DayStep {
  id?: string
  stepNumber?: string
  title: string
  description: string
}

export interface LocationDayStepsSection {
  dayHeading?: string
  daySubtitle?: string
  daySteps?: DayStep[]
}

export interface LocationFaqSection {
  faqs?: FaqItem[]
}

export interface LocationCtaSection {
  ctaBgImage?: MediaRef
  ctaHeading?: string
  ctaSubtitle?: string
  ctaPrimaryBtnText?: string
  ctaWhatsappBtnText?: string
}

export type LocationSeoSection = SeoSection

export interface LocationSections {
  hero: LocationHeroSection
  availableFlights: LocationAvailableFlightsSection
  daySteps: LocationDayStepsSection
  faq: LocationFaqSection
  cta: LocationCtaSection
  seo: LocationSeoSection
}

// ============================================================================
// Tour Page Sections
// ============================================================================

export interface TourGalleryItem {
  id?: string
  image: MediaRef
}

export interface TourOverviewSection {
  title: string
  slug: string
  location?: number | string
  price?: number
  priceDisplay?: string
  duration?: string
  durationLabel?: string
  airport?: string
  departurePrefix?: string
  departureLabel?: string
  requestBtnText?: string
  whatsappBtnText?: string
  tagline?: string
  description?: string
  includesNote?: string
  gallery?: TourGalleryItem[]
}

export interface TourHighlightItem {
  id?: string
  text: string
}

export interface TourHighlightsSection {
  highlightsHeading?: string
  highlights?: TourHighlightItem[]
}

export interface TourInfoCardsSection {
  infoItems?: InfoItem[]
}

export interface TourFormSection {
  formHeading?: string
  formSubtitle?: string
  formFields?: FormFieldItem[]
  formSubmitText?: string
}

export interface TourPackingItem {
  id?: string
  text: string
}

export interface TourPackingAndWhatsappSection {
  whatToBringHeading?: string
  whatToBringItems?: TourPackingItem[]
  sameDayHeading?: string
  sameDayText?: string
  sameDayBtnText?: string
}

export interface TourFaqSection {
  faqs?: FaqItem[]
}

export interface TourRelatedSection {
  relatedHeading?: string
}

export type TourSeoSection = SeoSection

export interface TourSections {
  overview: TourOverviewSection
  highlights: TourHighlightsSection
  infoCards: TourInfoCardsSection
  form: TourFormSection
  packingAndWhatsapp: TourPackingAndWhatsappSection
  faq: TourFaqSection
  related: TourRelatedSection
  seo: TourSeoSection
}
