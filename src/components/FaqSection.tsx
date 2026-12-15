'use client'

import React, { useState } from 'react'

export interface FaqItem {
  id?: string | null
  question: string
  answer: string
}

export function FaqSection({ faqs }: { faqs: FaqItem[] }) {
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
              const dist = next !== null ? Math.abs(i - next) : 0
              gsap.to(el, {
                opacity: 1,
                duration: 0.25,
                delay: dist * 0.05,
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
            <span className="text-sm font-bold uppercase text-[#f6a623]">BEFORE YOU FLY</span>
            <h2 className="text-3xl md:text-4xl font-bold">Frequently Asked Questions</h2>
            <p className="text-sm">Everything you need to know before your flight.</p>
          </div>

          <div className="bg-[#102538] text-white p-6 rounded-2xl flex flex-col gap-4">
            <h3 className="text-xl font-bold">Still have questions?</h3>
            <p className="text-sm">Message our flight desk directly on WhatsApp.</p>
            <a href="#contact" className="w-fit bg-[#25d366] text-white font-bold text-sm px-5 py-3 rounded-full">
              WhatsApp Us
            </a>
          </div>
        </div>

        <div id="faq-list" className="flex-1 flex flex-col">
          {faqs.length > 0 ? (
            faqs.map((faq, idx) => {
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
            })
          ) : (
            <div className="p-5 text-sm text-[#4a5e79]">No FAQs added for this page yet.</div>
          )}
        </div>
      </div>
    </section>
  )
}
