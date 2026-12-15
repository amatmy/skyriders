'use client'

import React, { useState } from 'react'

export interface FaqItem {
  id?: string | null
  question: string
  answer: string
}

export interface FaqChromeProps {
  faqEyebrow?: string
  faqHeading?: string
  faqSubtitle?: string
  faqCardHeading?: string
  faqCardText?: string
  faqCardBtnText?: string
  whatsappUrl?: string
  [key: string]: any
}

export function FaqSection({
  faqs,
  chrome = {},
}: {
  faqs: FaqItem[]
  chrome?: FaqChromeProps
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  const toggleFaq = (idx: number) => {
    const next = openIndex === idx ? null : idx
    const gsap = (window as any).gsap
    const items = document.querySelectorAll('#faq-list .faq-item')
    if (gsap && items.length > 0) {
      gsap.to(items, {
        opacity: 0,
        duration: 0.18,
        onComplete: () => {
          setOpenIndex(next)
          setTimeout(() => {
            items.forEach((el, i) => {
              const dist = next !== null ? Math.abs(i - next) : i
              const delay = next !== null ? (i === next ? 0 : 0.12 + dist * 0.08) : dist * 0.06
              gsap.to(el, {
                opacity: 1,
                duration: 0.25,
                delay,
              })
            })
          }, 20)
        },
      })
    } else {
      setOpenIndex(next)
    }
  }

  return (
    <section id="faq" className="w-full h-auto px-6 md:px-12 py-12 flex flex-col gap-8">
      <div className="w-full h-px bg-[#0f2a4d]"></div>

      <div className="w-full flex flex-col md:flex-row gap-8">
        <div className="w-full md:w-[35%] shrink-0 flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            <span className="text-sm font-bold uppercase text-[#f6a623]">{chrome.faqEyebrow}</span>
            <h2 className="text-3xl md:text-4xl font-bold">{chrome.faqHeading}</h2>
            <p className="text-sm">{chrome.faqSubtitle}</p>
          </div>

          <div className="bg-[#102538] text-white p-6 rounded-2xl flex flex-col gap-4">
            <h3 className="text-xl font-bold">{chrome.faqCardHeading}</h3>
            <p className="text-sm">{chrome.faqCardText}</p>
            <a
              href={chrome.whatsappUrl || '#contact'}
              className="w-fit bg-[#25d366] text-white font-bold text-sm px-5 py-3 rounded-full"
            >
              {chrome.faqCardBtnText}
            </a>
          </div>
        </div>

        <div id="faq-list" className="flex-1 flex flex-col">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx
            const isLast = idx === faqs.length - 1
            return (
              <div
                key={faq.id || idx}
                className={
                  isOpen
                    ? 'faq-item bg-white rounded-2xl border border-[#ded8cc] p-5 flex flex-col gap-2'
                    : `faq-item p-5 ${isLast ? '' : 'border-b border-[#ded8cc]'} flex flex-col gap-2`
                }
              >
                <button
                  type="button"
                  onClick={() => toggleFaq(idx)}
                  className="w-full flex justify-between items-center text-left font-bold text-base gap-4"
                >
                  <span>{faq.question}</span>
                  <span
                    className={
                      isOpen
                        ? 'faq-icon w-8 h-8 rounded-full border border-[#f6a623] bg-[#f6a623] text-[#0f2a4d] flex items-center justify-center shrink-0'
                        : 'faq-icon w-8 h-8 rounded-full border border-[#ded8cc] flex items-center justify-center shrink-0'
                    }
                  >
                    {isOpen ? '−' : '+'}
                  </span>
                </button>
                {isOpen && <p className="text-sm text-[#4a5e79]">{faq.answer}</p>}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
