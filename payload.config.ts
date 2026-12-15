import { sqliteAdapter } from '@payloadcms/db-sqlite'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import path from 'path'
import { buildConfig } from 'payload'
import { fileURLToPath } from 'url'
import sharp from 'sharp'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

const faqField = {
  name: 'faqs',
  type: 'array' as const,
  label: 'Page Q&As',
  fields: [
    { name: 'question', type: 'text' as const, required: true },
    { name: 'answer', type: 'textarea' as const, required: true },
  ],
}

export default buildConfig({
  admin: {
    user: 'users',
  },
  cors: ['http://192.168.100.101:8081', 'http://localhost:8081', 'https://amatmy.github.io'],
  collections: [
    {
      slug: 'users',
      auth: true,
      fields: [],
    },
    {
      slug: 'media',
      upload: {
        staticDir: path.resolve(dirname, 'public/media'),
      },
      access: { read: () => true },
      fields: [{ name: 'alt', type: 'text' }],
    },
    {
      slug: 'locations',
      access: { read: () => true },
      admin: { useAsTitle: 'title' },
      fields: [
        { name: 'title', type: 'text', required: true },
        { name: 'slug', type: 'text', required: true, unique: true },
        { name: 'breadcrumbPrefix', type: 'text', defaultValue: 'Home / Locations' },
        { name: 'subtitle', type: 'textarea' },
        { name: 'durationRange', type: 'text', defaultValue: '10–60 min' },
        { name: 'airport', type: 'text', defaultValue: 'La Fortuna Airport (MRAN)' },
        { name: 'description', type: 'textarea' },
        { name: 'heroImage', type: 'upload', relationTo: 'media' },
        { name: 'exploreBtnText', type: 'text', defaultValue: 'Explore Tours' },
        { name: 'whatsappBtnText', type: 'text', defaultValue: 'WhatsApp Us' },
        { name: 'allFlightsBtnText', type: 'text', defaultValue: 'All Flights' },
        { name: 'locationBtnText', type: 'text', defaultValue: 'Location' },
        { name: 'availableFlightsHeading', type: 'text', defaultValue: 'Available Flights' },
        { name: 'availableFlightsSubtitle', type: 'text' },
        { name: 'availableFlightsCta', type: 'text', defaultValue: 'Book a Flight' },
        { name: 'tourCardViewText', type: 'text', defaultValue: 'View' },
        { name: 'tourCardBookText', type: 'text', defaultValue: 'Book' },
        { name: 'dayHeading', type: 'text', defaultValue: 'What happens on the day' },
        {
          name: 'daySubtitle',
          type: 'textarea',
          defaultValue: 'From booking to takeoff, here is what to expect on your flight day.',
        },
        {
          name: 'daySteps',
          type: 'array',
          label: 'What Happens on the Day Steps',
          fields: [
            { name: 'stepNumber', type: 'text', required: true },
            { name: 'title', type: 'text', required: true },
            { name: 'description', type: 'textarea', required: true },
          ],
        },
        faqField,
        { name: 'ctaBgImage', type: 'upload', relationTo: 'media' },
        { name: 'ctaHeading', type: 'text' },
        { name: 'ctaSubtitle', type: 'textarea' },
        { name: 'ctaPrimaryBtnText', type: 'text', defaultValue: 'Book a Flight' },
        { name: 'ctaWhatsappBtnText', type: 'text', defaultValue: 'WhatsApp Us' },
      ],
    },
    {
      slug: 'tours',
      access: { read: () => true },
      admin: { useAsTitle: 'title' },
      fields: [
        { name: 'title', type: 'text', required: true },
        { name: 'slug', type: 'text', required: true, unique: true },
        { name: 'location', type: 'relationship', relationTo: 'locations', required: true },
        { name: 'price', type: 'number', required: true },
        { name: 'priceDisplay', type: 'text' },
        { name: 'duration', type: 'text', required: true },
        { name: 'durationLabel', type: 'text', defaultValue: 'Duration' },
        { name: 'airport', type: 'text', defaultValue: 'La Fortuna Airport (MRAN)' },
        { name: 'departurePrefix', type: 'text', defaultValue: 'Departs from' },
        { name: 'departureLabel', type: 'text', defaultValue: 'Departure' },
        { name: 'requestBtnText', type: 'text', defaultValue: 'Request This Tour' },
        { name: 'whatsappBtnText', type: 'text', defaultValue: 'WhatsApp Us' },
        { name: 'tagline', type: 'text' },
        { name: 'description', type: 'textarea' },
        { name: 'highlightsHeading', type: 'text', defaultValue: 'Highlights' },
        {
          name: 'highlights',
          type: 'array',
          fields: [{ name: 'label', type: 'text', required: true }],
        },
        {
          name: 'includesNote',
          type: 'text',
          defaultValue: 'Includes safety briefing, intercom headset, and flight gear.',
        },
        {
          name: 'gallery',
          type: 'array',
          fields: [{ name: 'image', type: 'upload', relationTo: 'media', required: true }],
        },
        { name: 'formHeading', type: 'text' },
        {
          name: 'formSubtitle',
          type: 'textarea',
          defaultValue: 'Fill out your details and our team will confirm your flight schedule.',
        },
        { name: 'formNameLabel', type: 'text', defaultValue: 'Full Name' },
        { name: 'formNamePlaceholder', type: 'text', defaultValue: 'Your full name' },
        { name: 'formPhoneLabel', type: 'text', defaultValue: 'Phone Number' },
        { name: 'formPhonePlaceholder', type: 'text', defaultValue: '+506 0000 0000' },
        { name: 'formTourLabel', type: 'text', defaultValue: 'Tour Type' },
        { name: 'formTimeLabel', type: 'text', defaultValue: 'Time Slot' },
        {
          name: 'timeSlots',
          type: 'array',
          fields: [{ name: 'slot', type: 'text', required: true }],
        },
        { name: 'formEmailLabel', type: 'text', defaultValue: 'Email' },
        { name: 'formEmailPlaceholder', type: 'text', defaultValue: 'you@example.com' },
        { name: 'formPassengersLabel', type: 'text', defaultValue: 'Number of Passengers' },
        {
          name: 'passengerOptions',
          type: 'array',
          fields: [{ name: 'label', type: 'text', required: true }],
        },
        { name: 'formDateLabel', type: 'text', defaultValue: 'Date' },
        { name: 'formSubmitText', type: 'text', defaultValue: 'Request Flight' },
        { name: 'whatToBringHeading', type: 'text', defaultValue: 'What to Bring' },
        {
          name: 'whatToBringItems',
          type: 'array',
          fields: [{ name: 'item', type: 'text', required: true }],
        },
        { name: 'sameDayHeading', type: 'text', defaultValue: 'Same-Day Flight?' },
        {
          name: 'sameDayText',
          type: 'textarea',
          defaultValue: 'Message our flight desk directly on WhatsApp for immediate availability.',
        },
        { name: 'sameDayBtnText', type: 'text', defaultValue: 'WhatsApp Us' },
        faqField,
        { name: 'relatedHeading', type: 'text', defaultValue: 'You Might Also Like' },
      ],
    },
  ],
  globals: [
    {
      slug: 'site',
      label: 'Site Chrome (Navbar, FAQ Card & Footer)',
      access: { read: () => true },
      fields: [
        { name: 'logo', type: 'upload', relationTo: 'media' },
        { name: 'brandName', type: 'text', defaultValue: 'SkyRiders' },
        { name: 'navHomeLabel', type: 'text', defaultValue: 'Home' },
        { name: 'navLocationsLabel', type: 'text', defaultValue: 'Locations' },
        { name: 'navAboutLabel', type: 'text', defaultValue: 'About Us' },
        { name: 'navFaqLabel', type: 'text', defaultValue: 'FAQ' },
        { name: 'navContactLabel', type: 'text', defaultValue: 'Contact Us' },
        { name: 'mobileCancelLabel', type: 'text', defaultValue: 'Cancel' },
        { name: 'whatsappUrl', type: 'text', defaultValue: '#contact' },
        // Shared FAQ left column strings
        { name: 'faqEyebrow', type: 'text', defaultValue: 'BEFORE YOU FLY' },
        { name: 'faqHeading', type: 'text', defaultValue: 'Frequently Asked Questions' },
        { name: 'faqSubtitle', type: 'text', defaultValue: 'Everything you need to know before your flight.' },
        { name: 'faqCardHeading', type: 'text', defaultValue: 'Still have questions?' },
        { name: 'faqCardText', type: 'text', defaultValue: 'Message our flight desk directly on WhatsApp.' },
        { name: 'faqCardBtnText', type: 'text', defaultValue: 'WhatsApp Us' },
        // Footer strings
        { name: 'footerHeading', type: 'text', defaultValue: 'Discover Costa Rica from above.' },
        {
          name: 'footerDescription',
          type: 'textarea',
          defaultValue: 'Open-cockpit ultralight flights over Arenal Volcano & Manuel Antonio since 2001.',
        },
        { name: 'footerToursHeading', type: 'text', defaultValue: 'Tours' },
        { name: 'footerLocationsHeading', type: 'text', defaultValue: 'Locations' },
        { name: 'footerCompanyHeading', type: 'text', defaultValue: 'Company' },
        { name: 'footerContactHeading', type: 'text', defaultValue: 'Contact' },
        { name: 'footerReviewsLabel', type: 'text', defaultValue: 'Reviews' },
        { name: 'contactPhone', type: 'text', defaultValue: '+506 0000 0000' },
        { name: 'contactEmail', type: 'text', defaultValue: 'info@skyriders.cr' },
        { name: 'contactAddress', type: 'text', defaultValue: 'La Fortuna Airport (MRAN)' },
        { name: 'copyrightText', type: 'text', defaultValue: '© 2026 SkyRiders Costa Rica. All rights reserved.' },
        { name: 'privacyLabel', type: 'text', defaultValue: 'Privacy Policy' },
        { name: 'termsLabel', type: 'text', defaultValue: 'Terms & Conditions' },
        { name: 'safetyLabel', type: 'text', defaultValue: 'Safety Policy' },
      ],
    },
    {
      slug: 'home',
      label: 'Homepage',
      access: { read: () => true },
      fields: [
        // Section 1: Hero
        { name: 'heroTitle', type: 'text', defaultValue: 'Fly Above Costa Rica.' },
        { name: 'heroImage', type: 'upload', relationTo: 'media' },
        { name: 'heroPrimaryBtnText', type: 'text', defaultValue: 'Book a Flight' },
        { name: 'heroWhatsappBtnText', type: 'text', defaultValue: 'WhatsApp Us' },
        { name: 'heroBookTourBtnText', type: 'text', defaultValue: 'Book Tour' },
        // Section 2: Locations
        { name: 'locationsEyebrow', type: 'text', defaultValue: 'Scenic Flights' },
        { name: 'locationsHeading', type: 'text', defaultValue: 'Choose Your Location' },
        { name: 'locationCardTopBadge', type: 'text', defaultValue: 'BOOK A FLIGHT' },
        { name: 'locationCardCtaText', type: 'text', defaultValue: 'VIEW' },
        // Section 3: More Than a Flight
        { name: 'experienceBgImage', type: 'upload', relationTo: 'media' },
        { name: 'experienceEyebrow', type: 'text', defaultValue: 'THE SKY RIDERS EXPERIENCE' },
        { name: 'experienceHeading', type: 'text', defaultValue: 'More Than a Flight.' },
        {
          name: 'experienceSubtitle',
          type: 'textarea',
          defaultValue: "Open-cockpit ultralight flights over Costa Rica's most iconic landscapes.",
        },
        {
          name: 'experienceCards',
          type: 'array',
          fields: [
            { name: 'title', type: 'text', required: true },
            { name: 'description', type: 'textarea', required: true },
          ],
        },
        // Section 4: Stats
        { name: 'statsHeading', type: 'text', defaultValue: 'Sky Riders in Numbers' },
        {
          name: 'stats',
          type: 'array',
          fields: [
            { name: 'value', type: 'text', required: true },
            { name: 'label', type: 'text', required: true },
          ],
        },
        // Section 5: Reviews
        { name: 'reviewsEyebrow', type: 'text', defaultValue: 'REAL PEOPLE. REAL EXPERIENCES.' },
        { name: 'reviewsHeading', type: 'text', defaultValue: 'Don’t Just Take Our Word for It.' },
        { name: 'reviewQuote', type: 'textarea' },
        { name: 'reviewAuthor', type: 'text' },
        { name: 'reviewFlightLabel', type: 'text' },
        { name: 'reviewAvatar', type: 'upload', relationTo: 'media' },
        { name: 'reviewPhotoCardImage', type: 'upload', relationTo: 'media' },
        { name: 'reviewPhotoCardBtnText', type: 'text', defaultValue: 'Real Guests, Real Views' },
        { name: 'reviewScoreTitle', type: 'text', defaultValue: '4.9 ★' },
        { name: 'reviewScoreSubtitle', type: 'text', defaultValue: 'Google Reviews' },
        { name: 'reviewScoreDescription', type: 'textarea' },
        { name: 'reviewsBottomBtnText', type: 'text', defaultValue: 'Google Reviews' },
        // Section 6: Gallery
        { name: 'galleryEyebrow', type: 'text', defaultValue: 'A GLIMPSE FROM ABOVE' },
        { name: 'galleryHeading', type: 'text', defaultValue: 'This Could Be Your View.' },
        {
          name: 'gallerySubtitle',
          type: 'textarea',
          defaultValue: 'No windows. No crowds. Just you, the open sky and Costa Rica below.',
        },
        {
          name: 'galleryImages',
          type: 'array',
          fields: [{ name: 'image', type: 'upload', relationTo: 'media', required: true }],
        },
        // Section 7: Our Story
        { name: 'storyEyebrow', type: 'text', defaultValue: 'OUR STORY' },
        { name: 'storyHeading', type: 'text', defaultValue: 'Flying Is in Our Nature.' },
        { name: 'storyLeft', type: 'textarea' },
        { name: 'storyRight', type: 'textarea' },
        { name: 'storyStatHeading', type: 'text', defaultValue: 'Since 2001' },
        { name: 'storyStatLabel', type: 'text', defaultValue: 'Sharing our passion for flight.' },
        // Section 8: Meet The Team
        { name: 'teamEyebrow', type: 'text', defaultValue: 'MEET THE TEAM' },
        { name: 'teamHeading', type: 'text', defaultValue: 'The People Behind Sky Riders.' },
        {
          name: 'teamSubtitle',
          type: 'textarea',
          defaultValue: 'Licensed pilots and dedicated ground crew committed to your safety and experience.',
        },
        {
          name: 'teamMembers',
          type: 'array',
          fields: [
            { name: 'name', type: 'text', required: true },
            { name: 'role', type: 'text', required: true },
            { name: 'photo', type: 'upload', relationTo: 'media', required: true },
          ],
        },
        // Section 9: Our Fleet
        { name: 'fleetEyebrow', type: 'text', defaultValue: 'ABOUT THE AIRCRAFT' },
        { name: 'fleetHeading', type: 'text', defaultValue: 'Our Fleet.' },
        {
          name: 'fleetSubtitle',
          type: 'textarea',
          defaultValue: 'Maintained to strict aviation standards for open-cockpit scenic flights.',
        },
        {
          name: 'fleetAircraft',
          type: 'array',
          fields: [
            { name: 'name', type: 'text', required: true },
            { name: 'badge', type: 'text', required: true },
            { name: 'description', type: 'textarea', required: true },
            { name: 'image', type: 'upload', relationTo: 'media', required: true },
          ],
        },
        // Section 10: FAQ
        faqField,
        // Section 11: Final CTA
        { name: 'ctaBgImage', type: 'upload', relationTo: 'media' },
        { name: 'ctaHeading', type: 'text', defaultValue: 'Ready to Take Flight?' },
        {
          name: 'ctaSubtitle',
          type: 'textarea',
          defaultValue: 'Your next Costa Rican adventure starts in the sky.',
        },
        { name: 'ctaPrimaryBtnText', type: 'text', defaultValue: 'Book a Flight' },
        { name: 'ctaWhatsappBtnText', type: 'text', defaultValue: 'WhatsApp Us' },
      ],
    },
  ],
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET || 'skyriders-dev-secret-2026',
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
  db: sqliteAdapter({
    client: {
      url: 'file:./skyriders.db',
    },
  }),
  sharp,
})
