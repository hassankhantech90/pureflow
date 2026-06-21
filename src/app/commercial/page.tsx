import type { Metadata } from 'next'
import SectionHeading from '@/components/ui/SectionHeading'
import FinalCTA from '@/components/sections/FinalCTA'
import { CheckCircle2, Building2 } from 'lucide-react'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Commercial Duct Cleaning',
  description: 'Commercial HVAC and air duct cleaning for offices, retail, schools, and multi-unit buildings across Canada and the USA. Scheduled service, written reports.',
}

const included = [
  'Full ductwork cleaning — supply, return, and exhaust',
  'Air handling unit cleaning',
  'Fan coil unit cleaning',
  'Grille and diffuser cleaning',
  'Pre and post vacuum pressure readings',
  'Written compliance report available on request',
  'After-hours and weekend scheduling available',
]

const buildingTypes = [
  'Office Buildings', 'Retail Stores', 'Restaurants', 'Schools & Daycares',
  'Medical Clinics', 'Warehouses', 'Multi-Unit Residential', 'Hotels & Hospitality',
]

export default function CommercialPage() {
  return (
    <>
      <div className="bg-[#0B2942] pt-32 pb-14">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex items-center gap-2 mb-3">
            <Building2 className="w-4 h-4 text-[#27C5C3]" />
            <span className="text-xs font-semibold tracking-widest uppercase text-[#27C5C3]">Commercial</span>
          </div>
          <h1 className="text-white text-4xl font-bold max-w-xl">Commercial Duct Cleaning</h1>
          <p className="text-blue-200 mt-3 max-w-lg text-base">
            Scheduled HVAC duct cleaning for any size commercial property, with minimal disruption to your operations.
          </p>
        </div>
      </div>

      <section className="bg-white py-16">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <SectionHeading label="Service Details" title="Commercial HVAC Cleaning" />
              <p className="text-slate-600 text-sm leading-relaxed mt-4 mb-6">
                Dirty commercial ductwork affects the health of your employees, the comfort of your customers, and the efficiency of your HVAC system. PureFlow provides systematic cleaning of commercial air distribution systems using equipment calibrated for larger installations.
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
                  Request a Quote
                </Link>
                <a href="tel:+18005555555" className="px-6 py-3 border border-slate-200 hover:border-[#168BD2] text-[#0B2942] hover:text-[#168BD2] text-sm font-medium rounded-lg transition-colors">
                  Call Us
                </a>
              </div>
            </div>
            <div className="bg-slate-100 rounded-lg h-72 flex items-center justify-center border border-slate-200">
              <p className="text-slate-400 text-sm">Commercial service photo</p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#F3F9FC] py-14">
        <div className="max-w-6xl mx-auto px-4">
          <SectionHeading label="Building Types" title="We Clean All Property Types" centered />
          <div className="mt-8 flex flex-wrap gap-3 justify-center">
            {buildingTypes.map((type) => (
              <span key={type} className="px-4 py-2 bg-white rounded-full text-sm text-[#0B2942] border border-slate-200 font-medium">
                {type}
              </span>
            ))}
          </div>
        </div>
      </section>

      <FinalCTA />
    </>
  )
}
