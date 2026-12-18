'use client'

import { useEffect } from 'react'
import gsap from 'gsap'

export function AdminHoverBridge() {
  useEffect(() => {
    if (typeof window === 'undefined') return

    const sendToIframe = (field: string | null) => {
      const iframe = document.querySelector('iframe')
      if (iframe && iframe.contentWindow) {
        iframe.contentWindow.postMessage({ type: 'admin-hover', field }, '*')
      }
    }

    const onMouseOver = (e: MouseEvent) => {
      const fieldWrap = (e.target as HTMLElement)?.closest('.field-type') as HTMLElement | null
      if (!fieldWrap) return
      const input = fieldWrap.querySelector('input, textarea, select') as HTMLElement | null
      const name = input?.getAttribute('name') || input?.id?.replace(/^field-/, '') || ''
      if (name) {
        sendToIframe(name)
      }
    }

    const onMouseOut = (e: MouseEvent) => {
      const fieldWrap = (e.target as HTMLElement)?.closest('.field-type')
      if (fieldWrap) sendToIframe(null)
    }

    const onMessage = (e: MessageEvent) => {
      if (e.data?.type !== 'cms-hover') return
      document.querySelectorAll('.cms-admin-highlight').forEach((el) => {
        el.classList.remove('cms-admin-highlight')
      })
      const field = e.data.field
      if (field) {
        const el =
          document.querySelector(`#field-${field}`)?.closest('.field-type') ||
          document.querySelector(`[name="${field}"]`)?.closest('.field-type')
        if (el) el.classList.add('cms-admin-highlight')
      }
    }

    const onTabClick = (e: MouseEvent) => {
      const tabBtn = (e.target as HTMLElement)?.closest('.tabs-field__tab-button, [role="tab"]') as HTMLElement | null
      if (!tabBtn) return
      const tabsEl = tabBtn.closest('.tabs-field__tabs') as HTMLElement | null
      if (tabsEl) {
        const targetLeft = Math.max(0, tabBtn.offsetLeft - 16)
        gsap.to(tabsEl, { scrollLeft: targetLeft, duration: 0.45, ease: 'power3.out', overwrite: true })
      }
      setTimeout(() => {
        const tabsContainer = tabBtn.closest('.tabs-field') || document
        const firstInput = tabsContainer.querySelector(
          '.tabs-field__content-wrap input, .tabs-field__content-wrap textarea, .tabs-field__content-wrap select, .field-type input, .field-type textarea, .field-type select'
        ) as HTMLElement | null
        const field = firstInput?.getAttribute('name') || firstInput?.id?.replace(/^field-/, '') || ''
        if (field) {
          const iframe = document.querySelector('iframe')
          if (iframe && iframe.contentWindow) {
            iframe.contentWindow.postMessage({ type: 'admin-section-scroll', field }, '*')
          }
        }
      }, 60)
    }

    const setupTabScrollButtons = () => {
      document.querySelectorAll('.tabs-field__tabs-wrap').forEach((wrap) => {
        if (wrap.querySelector('.cms-tabs-scroll-btn')) return
        const tabsEl = wrap.querySelector('.tabs-field__tabs') as HTMLElement | null
        if (!tabsEl) return
        const buttons = Array.from(tabsEl.querySelectorAll('.tabs-field__tab-button, [role="tab"]')) as HTMLElement[]
        if (!buttons.length) return

        const picker = document.createElement('div')
        picker.className = 'cms-section-picker'

        const trigger = document.createElement('button')
        trigger.type = 'button'
        trigger.className = 'cms-section-picker__trigger'

        const labelSpan = document.createElement('span')
        let currentIdx = Math.max(
          0,
          buttons.findIndex(
            (b) => b.classList.contains('tabs-field__tab-button--active') || b.getAttribute('aria-selected') === 'true'
          )
        )
        labelSpan.textContent = buttons[currentIdx]?.textContent?.trim() || 'Section 1'

        const chevron = document.createElement('span')
        chevron.className = 'cms-section-picker__chevron'
        chevron.innerHTML =
          '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M6 9l6 6 6-6"/></svg>'

        trigger.appendChild(labelSpan)
        trigger.appendChild(chevron)

        const menu = document.createElement('div')
        menu.className = 'cms-section-picker__menu'

        const selectIdx = (idx: number) => {
          currentIdx = (idx + buttons.length) % buttons.length
          labelSpan.textContent = buttons[currentIdx]?.textContent?.trim() || `Section ${currentIdx + 1}`
          menu.querySelectorAll('.cms-section-picker__option').forEach((o, i) => {
            o.classList.toggle('is-active', i === currentIdx)
          })
          picker.classList.remove('is-open')
          buttons[currentIdx]?.click()
        }

        buttons.forEach((btn, idx) => {
          const item = document.createElement('button')
          item.type = 'button'
          item.className = 'cms-section-picker__option'
          if (idx === currentIdx) item.classList.add('is-active')
          item.textContent = btn.textContent?.trim() || `Section ${idx + 1}`
          item.addEventListener('click', () => selectIdx(idx))
          menu.appendChild(item)
        })

        trigger.addEventListener('click', (ev) => {
          ev.stopPropagation()
          picker.classList.toggle('is-open')
        })

        document.addEventListener('click', (ev) => {
          if (!picker.contains(ev.target as Node)) {
            picker.classList.remove('is-open')
          }
        })

        picker.appendChild(trigger)
        picker.appendChild(menu)

        const prev = document.createElement('button')
        prev.type = 'button'
        prev.className = 'cms-tabs-scroll-btn cms-tabs-scroll-btn--prev'
        prev.innerHTML =
          '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path stroke-linecap="round" stroke-linejoin="round" d="M15 18l-6-6 6-6"/></svg>'
        prev.title = 'Previous section'
        prev.addEventListener('click', () => selectIdx(currentIdx - 1))

        const next = document.createElement('button')
        next.type = 'button'
        next.className = 'cms-tabs-scroll-btn cms-tabs-scroll-btn--next'
        next.innerHTML =
          '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path stroke-linecap="round" stroke-linejoin="round" d="M9 18l6-6-6-6"/></svg>'
        next.title = 'Next section'
        next.addEventListener('click', () => selectIdx(currentIdx + 1))

        tabsEl.style.display = 'none'
        wrap.prepend(prev)
        wrap.append(picker)
        wrap.append(next)
      })
    }

    const collapseOpenSections = () => {
      document.querySelectorAll('.collapsible__toggle[aria-expanded="true"]').forEach((btn) => {
        ;(btn as HTMLElement).click()
      })
      setupTabScrollButtons()
    }
    const collapseTimer = setTimeout(collapseOpenSections, 250)

    const observer = new MutationObserver(() => {
      setupTabScrollButtons()
    })
    observer.observe(document.body, { childList: true, subtree: true })

    document.addEventListener('mouseover', onMouseOver)
    document.addEventListener('mouseout', onMouseOut)
    document.addEventListener('click', onTabClick)
    window.addEventListener('message', onMessage)

    return () => {
      clearTimeout(collapseTimer)
      observer.disconnect()
      document.removeEventListener('mouseover', onMouseOver)
      document.removeEventListener('mouseout', onMouseOut)
      document.removeEventListener('click', onTabClick)
      window.removeEventListener('message', onMessage)
    }
  }, [])

  return null
}
