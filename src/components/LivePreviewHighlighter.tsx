'use client'

import { useEffect } from 'react'

export function LivePreviewHighlighter() {
  useEffect(() => {
    if (typeof window === 'undefined' || window.parent === window) return

    const style = document.createElement('style')
    style.textContent = `
      [data-cms-field] { transition: outline 0.15s ease, box-shadow 0.15s ease; }
      .cms-preview-highlight {
        outline: 2px solid #f6a623 !important;
        outline-offset: 4px !important;
        box-shadow: 0 0 0 4px rgba(246, 166, 35, 0.2) !important;
        border-radius: 6px;
      }
    `
    document.head.appendChild(style)

    const onMouseOver = (e: MouseEvent) => {
      const target = (e.target as HTMLElement)?.closest('[data-cms-field]') as HTMLElement | null
      if (!target) return
      target.classList.add('cms-preview-highlight')
      const field = target.getAttribute('data-cms-field')
      if (field && window.parent !== window) {
        window.parent.postMessage({ type: 'cms-hover', field }, '*')
      }
    }

    const onMouseOut = (e: MouseEvent) => {
      const target = (e.target as HTMLElement)?.closest('[data-cms-field]') as HTMLElement | null
      if (!target) return
      target.classList.remove('cms-preview-highlight')
      if (window.parent !== window) {
        window.parent.postMessage({ type: 'cms-hover', field: null }, '*')
      }
    }

    const onMessage = (e: MessageEvent) => {
      if (e.data?.type === 'admin-section-scroll') {
        const field = e.data.field
        if (field) {
          const target = document.querySelector(`[data-cms-field="${field}"]`) as HTMLElement | null
          if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'center' })
            target.classList.add('cms-preview-highlight')
            setTimeout(() => target.classList.remove('cms-preview-highlight'), 1500)
          }
        }
        return
      }
      if (e.data?.type !== 'admin-hover') return
      document.querySelectorAll('.cms-preview-highlight').forEach((el) => {
        el.classList.remove('cms-preview-highlight')
      })
      const field = e.data.field
      if (field) {
        document.querySelectorAll(`[data-cms-field="${field}"]`).forEach((el) => {
          el.classList.add('cms-preview-highlight')
        })
      }
    }

    document.addEventListener('mouseover', onMouseOver)
    document.addEventListener('mouseout', onMouseOut)
    window.addEventListener('message', onMessage)

    return () => {
      document.removeEventListener('mouseover', onMouseOver)
      document.removeEventListener('mouseout', onMouseOut)
      window.removeEventListener('message', onMessage)
      style.remove()
    }
  }, [])

  return null
}
