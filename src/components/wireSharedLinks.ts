export type CmsLoc = { id: number | string; slug: string; title: string }
export type CmsTour = {
  id: number | string
  slug: string
  title: string
  duration?: string
  location?: number | string | { id: number | string; slug?: string }
}

export function wireSharedLinks(initialData: Record<string, unknown>) {
  const locs = (initialData.cmsLocations as CmsLoc[]) || []
  const tours = (initialData.cmsTours as CmsTour[]) || []
  const siteSettings = initialData.siteSettings as { phone?: string } | undefined
  const phoneDigits = (siteSettings?.phone || '50688880000').replace(/\D/g, '') || '50688880000'
  const waHref = `https://wa.me/${phoneDigits}`

  // 1. Rewrite all WhatsApp links across the entire page to https://wa.me/<digits>
  document.querySelectorAll('a[href="#whatsapp"]').forEach((a) => {
    a.setAttribute('href', waHref)
    a.setAttribute('target', '_blank')
    a.setAttribute('rel', 'noopener noreferrer')
  })

  // 2. Rewrite base .html links
  document.querySelectorAll('a[href="index.html"], a[href="./index.html"]').forEach((a) => {
    a.setAttribute('href', '/')
  })
  if (locs.length) {
    document.querySelectorAll('a[href="location.html"], a[href="./location.html"]').forEach((a, idx) => {
      const loc = locs[idx % locs.length]
      a.setAttribute('href', `/${loc.slug}`)
      a.textContent = loc.title
    })
  }

  // 3. Footer columns (Locations, Company, Tier 2 Tour Directory)
  const footer = document.querySelector('footer')
  if (!footer) return

  const cols = footer.querySelectorAll('div.flex.flex-col.gap-2\\.5')
  // Column 0: Locations
  if (cols[0] && locs.length) {
    const locLinks = cols[0].querySelectorAll('a')
    locLinks.forEach((a, idx) => {
      const loc = locs[idx % locs.length]
      a.setAttribute('href', `/${loc.slug}`)
      a.textContent = loc.title
    })
  }
  // Column 1: Company (Home -> /, About Us -> /#about, Reviews -> /#reviews, FAQ -> /#faq)
  if (cols[1]) {
    const companyTargets = ['/', '/#about', '/#reviews', '/#faq']
    cols[1].querySelectorAll('a').forEach((a, idx) => {
      const txt = (a.textContent || '').trim().toLowerCase()
      if (txt.includes('home')) a.setAttribute('href', '/')
      else if (txt.includes('about')) a.setAttribute('href', '/#about')
      else if (txt.includes('review')) a.setAttribute('href', '/#reviews')
      else if (txt.includes('faq')) a.setAttribute('href', '/#faq')
      else if (companyTargets[idx]) a.setAttribute('href', companyTargets[idx])
    })
  }

  // Tier 2 Tour Directory (2 location columns)
  const dirGrid = footer.querySelector('div.grid.grid-cols-1.lg\\:grid-cols-2')
  if (dirGrid && locs.length) {
    const dirCols = Array.from(dirGrid.children) as HTMLElement[]
    dirCols.forEach((col, cIdx) => {
      const loc = locs[cIdx]
      if (!loc) return
      const strong = col.querySelector('strong')
      if (strong) strong.textContent = loc.title
      const locTours = tours.filter((t) => {
        const tid = typeof t.location === 'object' && t.location ? t.location.id : t.location
        return String(tid) === String(loc.id)
      })
      const innerGrid = col.querySelector('div.grid')
      if (!innerGrid) return
      const links = Array.from(innerGrid.querySelectorAll('a'))
      links.forEach((a, tIdx) => {
        const spans = a.querySelectorAll('span')
        if (spans.length >= 1 && locTours[tIdx]) {
          const t = locTours[tIdx]
          a.setAttribute('href', `/${loc.slug}/${t.slug}`)
          spans[0].textContent = t.title
          if (spans[1]) spans[1].textContent = t.duration || ''
        } else {
          // Last "View all" link points to the location page
          a.setAttribute('href', `/${loc.slug}`)
        }
      })
    })
  }
}
