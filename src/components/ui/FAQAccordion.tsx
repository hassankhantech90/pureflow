'use client'

import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { FAQ } from '@/types'

interface FAQAccordionProps {
  faqs: FAQ[]
  light?: boolean
}

export default function FAQAccordion({ faqs, light = false }: FAQAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <div className="space-y-2">
      {faqs.map((faq, idx) => {
        const isOpen = openIndex === idx
        return (
          <div
            key={idx}
            className={`rounded-lg border transition-colors ${
              light
                ? isOpen
                  ? 'bg-white/15 border-white/20'
                  : 'bg-white/8 border-white/10 hover:bg-white/12'
                : isOpen
                ? 'bg-white border-[#168BD2]/30'
                : 'bg-white border-slate-200 hover:border-[#168BD2]/20'
            }`}
          >
            <button
              className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left"
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              aria-expanded={isOpen}
            >
              <span className={`font-medium text-sm leading-snug ${light ? 'text-white' : 'text-[#0B2942]'}`}>
                {faq.question}
              </span>
              <ChevronDown
                className={`w-4 h-4 shrink-0 transition-transform duration-200 ${
                  isOpen ? 'rotate-180' : ''
                } ${light ? 'text-white/70' : 'text-slate-400'}`}
              />
            </button>
            {isOpen && (
              <div className={`px-5 pb-4 text-sm leading-relaxed ${light ? 'text-blue-100' : 'text-slate-600'}`}>
                {faq.answer}
              </div>
            )}
          </div>
        )
      })}
    </div>
  )
}
