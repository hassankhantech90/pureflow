import type { Metadata } from 'next'
import SectionHeading from '@/components/ui/SectionHeading'
import FinalCTA from '@/components/sections/FinalCTA'
import { CheckCircle2, Wind, AlertTriangle } from 'lucide-react'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Dryer Vent Cleaning',
  description: 'Professional dryer vent cleaning to reduce fire risk, improve dryer efficiency, and extend appliance life. Serving Canada and the United States.',
}

const warningSigns = [
  'Clothes take more than one cycle to dry fully',
  'Dryer exterior feels unusually hot during operation',
  'Burning smell during or after a cycle',
  'Vent flap outside does not open fully during operation',
  'More than 12 months since the last cleaning',
  'Excessive lint collecting around the dryer',
]

export default function DryerVentPage() {
  return (
    <>
      <div className="bg-[#0B2942] pt-32 pb-14">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex items-center gap-2 mb-3">
            <Wind className="w-4 h-4 text-[#27C5C3]" />
            <span className="text-xs font-semibold tracking-widest uppercase text-[#27C5C3]">Dryer Vent</span>
          </div>
          <h1 className="text-white text-4xl font-bold max-w-xl">Dryer Vent Cleaning</h1>
          <p className="text-blue-200 mt-3 max-w-lg text-base">
            Remove dangerous lint build-up from your dryer vent line before it becomes a fire hazard.
          </p>
        </div>
      </div>

      {/* Warning banner */}
      <div className="bg-amber-50 border-b border-amber-100">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center gap-3">
          <AlertTriangle className="w-5 h-5 text-amber-500 shrink-0" />
          <p className="text-amber-800 text-sm">
            Clogged dryer vents are a leading cause of residential fires in North America. Annual cleaning is recommended for all households.
          </p>
        </div>
      </div>

      <section className="bg-white py-16">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <SectionHeading label="Warning Signs" title="Does Your Dryer Vent Need Cleaning?" />
              <p className="text-slate-600 text-sm leading-relaxed mt-4 mb-6">
                Most homeowners are unaware of how quickly lint accumulates inside dryer vent lines. A blocked vent forces your dryer to work harder, increases drying times, raises your energy bill, and creates a genuine fire risk.
              </p>
              <ul className="space-y-2.5">
                {warningSigns.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
                    <CheckCircle2 className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                    {item}
                  </li>
                ))}
              </ul>
              <div className="mt-8">
                <Link href="/free-quote" className="inline-flex px-6 py-3 bg-[#168BD2] hover:bg-[#1279b8] text-white text-sm font-medium rounded-lg transition-colors">
                  Book Dryer Vent Cleaning
                </Link>
              </div>
            </div>
            <div className="bg-slate-100 rounded-lg h-72 flex items-center justify-center border border-slate-200">
              <p className="text-slate-400 text-sm">Dryer vent service photo</p>
            </div>
          </div>
        </div>
      </section>

      <FinalCTA />
    </>
  )
}
