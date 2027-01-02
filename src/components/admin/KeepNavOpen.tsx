'use client'
import { useEffect } from 'react'

export function KeepNavOpen() {
  useEffect(() => {
    // 1. Tell Payload preferences that nav is open
    fetch('/api/payload-preferences/nav', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ value: { open: true } }),
      credentials: 'include',
    }).catch(() => {})

    // 2. Find .nav once (with a short retry) and observe only .nav for inert/aria-hidden
    let observer: MutationObserver | null = null
    let timer: ReturnType<typeof setTimeout> | null = null
    let attempts = 0
    let disposed = false

    const unlockNav = (nav: Element) => {
      if (nav.hasAttribute('inert')) nav.removeAttribute('inert')
      if (nav.getAttribute('aria-hidden') === 'true') nav.removeAttribute('aria-hidden')
    }

    const attach = () => {
      if (disposed) return
      const nav = document.querySelector('.nav')
      if (!nav) {
        if (attempts++ < 20) {
          timer = setTimeout(attach, 250)
        }
        return
      }
      unlockNav(nav)
      observer = new MutationObserver(() => unlockNav(nav))
      observer.observe(nav, {
        attributes: true,
        attributeFilter: ['inert', 'aria-hidden'],
      })
    }

    attach()

    return () => {
      disposed = true
      if (timer) clearTimeout(timer)
      if (observer) observer.disconnect()
    }
  }, [])

  return null
}
