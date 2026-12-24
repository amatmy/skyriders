export type Locale = 'en' | 'es'

export interface FaqItem {
  question: string
  answer: string
}

export interface InfoItem {
  icon?: string
  label: string
  description: string
}

export interface FormFieldItem {
  name: string
  label: string
  type?: 'text' | 'email' | 'tel' | 'number' | 'date' | 'textarea' | 'select'
  placeholder?: string
  required?: boolean
}

export interface SeoFields {
  seoTitle?: string
  seoDescription?: string
  seoKeywords?: string
  seoOgImage?: number | string
}

export interface HomeImport extends SeoFields {
  heroHeading?: string
  heroPrimaryBtnText?: string
  heroWhatsappBtnText?: string
  heroImage?: number | string
  locationsEyebrow?: string
  locationsHeading?: string
  locationCardTopBadge?: string
  locationCardCtaText?: string
  experienceEyebrow?: string
  experienceHeading?: string
  experienceSubtitle?: string
  experienceBgImage?: number | string
  experienceCards?: Array<{
    title: string
    description: string
    ctaText?: string
    ctaUrl?: string
  }>
  statsHeading?: string
  stats?: Array<{
    value: string
    label: string
  }>
  teamEyebrow?: string
  teamHeading?: string
  teamSubtitle?: string
  teamMembers?: Array<{
    name: string
    role: string
    photo?: number | string
  }>
  faqs?: FaqItem[]
  ctaHeading?: string
  ctaSubtitle?: string
  ctaPrimaryBtnText?: string
  ctaWhatsappBtnText?: string
  ctaBgImage?: number | string
}

export interface LocationImport extends SeoFields {
  title: string
  slug: string
  subtitle?: string
  durationRange?: string
  airport?: string
  description?: string
  heroImage?: number | string
  breadcrumbPrefix?: string
  allFlightsBtnText?: string
  locationBtnText?: string
  availableFlightsHeading?: string
  tourCardViewText?: string
  tourCardBookText?: string
  dayHeading?: string
  daySteps?: Array<{
    stepNumber?: string
    title: string
    description: string
  }>
  faqs?: FaqItem[]
  ctaHeading?: string
  ctaSubtitle?: string
  ctaPrimaryBtnText?: string
  ctaWhatsappBtnText?: string
  ctaBgImage?: number | string
}

export interface TourImport extends SeoFields {
  title: string
  slug: string
  location?: number | string
  duration?: string
  price?: number
  priceDisplay?: string
  airport?: string
  departurePrefix?: string
  requestBtnText?: string
  whatsappBtnText?: string
  tagline?: string
  description?: string
  includesNote?: string
  highlightsHeading?: string
  highlights?: Array<{ text: string }>
  infoItems?: InfoItem[]
  formHeading?: string
  formSubtitle?: string
  formFields?: FormFieldItem[]
  formSubmitText?: string
  whatToBringHeading?: string
  whatToBringItems?: Array<{ text: string }>
  sameDayHeading?: string
  sameDayText?: string
  sameDayBtnText?: string
  faqs?: FaqItem[]
  relatedHeading?: string
}

export interface CmsImportPayload {
  locale: Locale
  home?: HomeImport
  locations?: LocationImport[]
  tours?: TourImport[]
}
