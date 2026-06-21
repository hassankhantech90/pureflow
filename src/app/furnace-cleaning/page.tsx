import type { Metadata } from 'next'
import SectionHeading from '@/components/ui/SectionHeading'
import FinalCTA from '@/components/sections/FinalCTA'
import { CheckCircle2, Flame } from 'lucide-react'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Furnace Cleaning',
  description: 'Professional furnace cleaning and inspection for residential and commercial properties. Burner cleaning, blower assembly, heat exchanger inspection.',
}

const included = [
  'Burner cleaning and inspection',
  'Heat exchanger visual inspection',
  'Blower motor and assembly cleaning',
  'Flame sensor and igniter cleaning',
  'Filter slot cleaning',
  'Flue pipe visual inspection',
  'Post-cleaning operational test',
]

export default function FurnaceCleaningPage() {
  return (
    <>
      <div className="bg-[#0B2942] pt-32 pb-14">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex items-center gap-2 mb-3">
            <Flame className="w-4 h-4 text-[#27C5C3]" />
            <span className="text-xs font-semibold tracking-widest uppercase text-[#27C5C3]">Furnace</span>
          </div>
          <h1 className="text-white text-4xl font-bold max-w-xl">Furnace Cleaning</h1>
          <p className="text-blue-200 mt-3 max-w-lg text-base">
            Annual furnace cleaning keeps your heating system running efficiently and safely all winter long.
          </p>
        </div>
      </div>

      <section className="bg-white py-16">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <SectionHeading label="What Is Covered" title="Complete Furnace Cleaning" />
              <p className="text-slate-600 text-sm leading-relaxed mt-4 mb-6">
                A dirty furnace operates less efficiently, produces more emissions, and is more likely to fail during the coldest days of winter. Our furnace cleaning service covers every major component, and we conclude with a full operational test to confirm everything is running correctly.
              </p>
              <ul className="space-y-2.5">
                {included.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
                    <CheckCircle2 className="w-4 h-4 text-[#168BD2] shrink-0 mt-0.5" />
                    {item}
                  </li>
                ))}
              </ul>
              <div className="mt-8 flex gap-3">
                <Link href="/free-quote" className="px-6 py-3 bg-[#168BD2] hover:bg-[#1279b8] text-white text-sm font-medium rounded-lg transition-colors">
                  Get a Free Quote
                </Link>
              </div>
            </div>
            <div className="bg-slate-100 rounded-lg h-72 flex items-center justify-center border border-slate-200">
              <p className="text-slate-400 text-sm">Furnace service photo</p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#F3F9FC] py-14">
        <div className="max-w-6xl mx-auto px-4">
          <SectionHeading label="Tip" title="Combine Furnace & Duct Cleaning" centered />
          <p className="text-slate-600 text-sm text-center mt-4 max-w-xl mx-auto">
            Booking furnace cleaning together with duct cleaning on the same visit saves time and often reduces the total cost. Ask about our combined service packages when you request your quote.
          </p>
        </div>
      </section>

      <FinalCTA />
    </>
  )
}
