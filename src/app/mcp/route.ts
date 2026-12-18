import { NextRequest, NextResponse } from 'next/server'
import { getPayload } from 'payload'
import config from '@payload-config'

const TOOLS = [
  {
    name: 'get_import_template',
    description:
      'Returns the exact section-by-section JSON template and field map for home, location, or tour so AI can edit specific sections while preserving structure.',
    inputSchema: {
      type: 'object',
      properties: {
        target: { type: 'string', enum: ['home', 'location', 'tour'] },
        slug: { type: 'string', description: 'Optional slug for location or tour to include current values' },
        locale: { type: 'string', enum: ['en', 'es'], default: 'en' },
      },
      required: ['target'],
    },
  },
  {
    name: 'list_locations',
    description: 'List all Locations in Payload CMS.',
    inputSchema: {
      type: 'object',
      properties: { locale: { type: 'string', enum: ['en', 'es'], default: 'en' } },
    },
  },
  {
    name: 'list_tours',
    description: 'List all Tours in Payload CMS.',
    inputSchema: {
      type: 'object',
      properties: { locale: { type: 'string', enum: ['en', 'es'], default: 'en' } },
    },
  },
  {
    name: 'create_location',
    description: 'Create a new Location in Payload CMS.',
    inputSchema: {
      type: 'object',
      properties: {
        locale: { type: 'string', enum: ['en', 'es'], default: 'en' },
        data: { type: 'object', description: 'Location fields (title, slug, subtitle, durationRange, airport, description, etc.)' },
      },
      required: ['data'],
    },
  },
  {
    name: 'create_tour',
    description: 'Create a new Tour linked to a Location in Payload CMS.',
    inputSchema: {
      type: 'object',
      properties: {
        locale: { type: 'string', enum: ['en', 'es'], default: 'en' },
        data: { type: 'object', description: 'Tour fields (title, slug, location, price, duration, airport, tagline, description, etc.)' },
      },
      required: ['data'],
    },
  },
  {
    name: 'update_home_section',
    description: 'Update a specific section of the Homepage while preserving all other sections.',
    inputSchema: {
      type: 'object',
      properties: {
        section: {
          type: 'string',
          enum: ['hero', 'locations', 'experience', 'stats', 'reviews', 'gallery', 'story', 'team', 'fleet', 'faqs', 'cta'],
        },
        locale: { type: 'string', enum: ['en', 'es'], default: 'en' },
        data: { type: 'object', description: 'Fields belonging to the selected section' },
      },
      required: ['section', 'data'],
    },
  },
  {
    name: 'update_location_section',
    description: 'Update a specific section of a Location by slug while preserving all other sections.',
    inputSchema: {
      type: 'object',
      properties: {
        slug: { type: 'string' },
        section: { type: 'string', enum: ['hero', 'flights', 'day_steps', 'faqs', 'cta'] },
        locale: { type: 'string', enum: ['en', 'es'], default: 'en' },
        data: { type: 'object' },
      },
      required: ['slug', 'section', 'data'],
    },
  },
  {
    name: 'update_tour_section',
    description: 'Update a specific section of a Tour by slug while preserving all other sections.',
    inputSchema: {
      type: 'object',
      properties: {
        slug: { type: 'string' },
        section: { type: 'string', enum: ['overview', 'highlights', 'info_cards', 'form', 'packing_whatsapp', 'faqs', 'related'] },
        locale: { type: 'string', enum: ['en', 'es'], default: 'en' },
        data: { type: 'object' },
      },
      required: ['slug', 'section', 'data'],
    },
  },
]

const TEMPLATES: Record<string, any> = {
  home: {
    sections: {
      hero: ['heroTitle', 'heroPrimaryBtnText', 'heroWhatsappBtnText', 'heroBookTourBtnText'],
      locations: ['locationsEyebrow', 'locationsHeading', 'locationCardTopBadge', 'locationCardCtaText'],
      experience: ['experienceEyebrow', 'experienceHeading', 'experienceSubtitle', 'experienceCards'],
      stats: ['statsHeading', 'stats'],
      reviews: ['reviewsEyebrow', 'reviewsHeading', 'reviewQuote', 'reviewAuthor', 'reviewFlightLabel', 'reviewPhotoCardBtnText', 'reviewScoreTitle', 'reviewScoreSubtitle', 'reviewScoreDescription', 'reviewsBottomBtnText'],
      gallery: ['galleryEyebrow', 'galleryHeading', 'gallerySubtitle'],
      story: ['storyEyebrow', 'storyHeading', 'storyLeft', 'storyRight', 'storyStatHeading', 'storyStatLabel'],
      team: ['teamEyebrow', 'teamHeading', 'teamSubtitle', 'teamMembers'],
      fleet: ['fleetEyebrow', 'fleetHeading', 'fleetSubtitle', 'fleetAircraft'],
      faqs: ['faqs'],
      cta: ['ctaHeading', 'ctaSubtitle', 'ctaPrimaryBtnText', 'ctaWhatsappBtnText'],
    },
  },
  location: {
    sections: {
      hero: ['title', 'breadcrumbPrefix', 'subtitle', 'durationRange', 'airport', 'description', 'exploreBtnText', 'whatsappBtnText', 'allFlightsBtnText', 'locationBtnText'],
      flights: ['availableFlightsHeading', 'availableFlightsSubtitle', 'availableFlightsCta', 'tourCardViewText', 'tourCardBookText'],
      day_steps: ['dayHeading', 'daySubtitle', 'daySteps'],
      faqs: ['faqs'],
      cta: ['ctaHeading', 'ctaSubtitle', 'ctaPrimaryBtnText', 'ctaWhatsappBtnText'],
    },
  },
  tour: {
    sections: {
      overview: ['title', 'price', 'priceDisplay', 'duration', 'airport', 'departurePrefix', 'requestBtnText', 'whatsappBtnText', 'tagline', 'description', 'includesNote'],
      highlights: ['highlightsHeading', 'highlights'],
      info_cards: ['infoItems'],
      form: ['formHeading', 'formSubtitle', 'formFields', 'formSubmitText'],
      packing_whatsapp: ['whatToBringHeading', 'whatToBringItems', 'sameDayHeading', 'sameDayText', 'sameDayBtnText'],
      faqs: ['faqs'],
      related: ['relatedHeading'],
    },
  },
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const { id, method, params } = body

    if (method === 'initialize') {
      return NextResponse.json({
        jsonrpc: '2.0',
        id,
        result: {
          protocolVersion: '2024-11-05',
          capabilities: { tools: {} },
          serverInfo: { name: 'skyriders-cms-mcp', version: '1.0.0' },
        },
      })
    }

    if (method === 'tools/list') {
      return NextResponse.json({ jsonrpc: '2.0', id, result: { tools: TOOLS } })
    }

    if (method === 'tools/call') {
      const payload = await getPayload({ config })
      const name = params?.name
      const args = params?.arguments || {}
      const locale = args.locale === 'es' ? 'es' : 'en'

      let result: any = null

      if (name === 'get_import_template') {
        const tpl = TEMPLATES[args.target] || {}
        let current: any = null
        if (args.target === 'home') {
          current = await payload.findGlobal({ slug: 'home', locale, depth: 0 })
        } else if (args.target === 'location' && args.slug) {
          const r = await payload.find({ collection: 'locations', where: { slug: { equals: args.slug } }, locale, limit: 1 })
          current = r.docs?.[0] || null
        } else if (args.target === 'tour' && args.slug) {
          const r = await payload.find({ collection: 'tours', where: { slug: { equals: args.slug } }, locale, limit: 1 })
          current = r.docs?.[0] || null
        }
        result = { target: args.target, locale, structure: tpl, currentValues: current }
      } else if (name === 'list_locations') {
        const r = await payload.find({ collection: 'locations', locale, limit: 50, depth: 0 })
        result = r.docs.map((l: any) => ({ id: l.id, slug: l.slug, title: l.title, airport: l.airport }))
      } else if (name === 'list_tours') {
        const r = await payload.find({ collection: 'tours', locale, limit: 50, depth: 0 })
        result = r.docs.map((t: any) => ({ id: t.id, slug: t.slug, title: t.title, duration: t.duration, price: t.price }))
      } else if (name === 'create_location') {
        result = await payload.create({ collection: 'locations', locale, data: args.data })
      } else if (name === 'create_tour') {
        result = await payload.create({ collection: 'tours', locale, data: args.data })
      } else if (name === 'update_home_section') {
        result = await payload.updateGlobal({ slug: 'home', locale, data: args.data })
      } else if (name === 'update_location_section') {
        const r = await payload.find({ collection: 'locations', where: { slug: { equals: args.slug } }, limit: 1 })
        if (!r.docs?.[0]) throw new Error(`Location not found: ${args.slug}`)
        result = await payload.update({ collection: 'locations', id: r.docs[0].id, locale, data: args.data })
      } else if (name === 'update_tour_section') {
        const r = await payload.find({ collection: 'tours', where: { slug: { equals: args.slug } }, limit: 1 })
        if (!r.docs?.[0]) throw new Error(`Tour not found: ${args.slug}`)
        result = await payload.update({ collection: 'tours', id: r.docs[0].id, locale, data: args.data })
      } else {
        throw new Error(`Unknown tool: ${name}`)
      }

      return NextResponse.json({
        jsonrpc: '2.0',
        id,
        result: { content: [{ type: 'text', text: JSON.stringify(result, null, 2) }] },
      })
    }

    return NextResponse.json({ jsonrpc: '2.0', id, error: { code: -32601, message: `Method not found: ${method}` } })
  } catch (err: any) {
    return NextResponse.json({
      jsonrpc: '2.0',
      id: null,
      error: { code: -32000, message: err?.message || 'MCP error' },
    })
  }
}

export async function GET() {
  return NextResponse.json({
    name: 'skyriders-cms-mcp',
    status: 'ready',
    endpoint: '/mcp',
    tools: TOOLS.map((t) => t.name),
  })
}
