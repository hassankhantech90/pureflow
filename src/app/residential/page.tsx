import type { Metadata } from 'next'
import SectionHeading from '@/components/ui/SectionHeading'
import FinalCTA from '@/components/sections/FinalCTA'
import { CheckCircle2, Home } from 'lucide-react'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Residential Duct Cleaning',
  description: 'Professional residential air duct cleaning for homes across Canada and the USA. HEPA-filtered equipment, licensed technicians, written service report. Free quotes.',
}

const included = [
  'All supply and return air ducts',
  'Main supply and return air plenums',
  'Air handler / furnace interior',
  'Registers and grilles (cleaned in-place)',
  'Before & after camera inspection',
  'Written service report',
]

export default function ResidentialPage() {
  return (
    <>
      <div className="bg-[#0B2942] pt-32 pb-14">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex items-center gap-2 mb-3">
            <Home className="w-4 h-4 text-[#27C5C3]" />
            <span className="text-xs font-semibold tracking-widest uppercase text-[#27C5C3]">Residential</span>
          </div>
          <h1 className="text-white text-4xl font-bold max-w-xl">Residential Duct Cleaning</h1>
          <p className="text-blue-200 mt-3 max-w-lg text-base">
            Thorough cleaning of every duct in your home using professional-grade negative-pressure equipment.
          </p>
        </div>
      </div>

      <section className="bg-white py-16">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <SectionHeading label="Service Details" title="What Is Included" />
              <p className="text-slate-600 text-sm leading-relaxed mt-4 mb-6">
                Our residential duct cleaning covers the complete air distribution system in your home. We use a high-powered truck-mounted or portable HEPA vacuum in combination with rotary brush agitation to dislodge and remove years of accumulated debris from every section of ductwork.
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
                <a href="tel:+18005555555" className="px-6 py-3 border border-slate-200 hover:border-[#168BD2] text-[#0B2942] hover:text-[#168BD2] text-sm font-medium rounded-lg transition-colors">
                  Call Us
                </a>
              </div>
            </div>

            {/* Image placeholder */}
            <div className="bg-slate-100 rounded-lg h-72 flex items-center justify-center border border-slate-200">
              <div className="text-center">
                <div className="w-16 h-16 rounded-full bg-slate-200 mx-auto mb-2" />
                <p className="text-slate-400 text-sm">Service photo placeholder</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#F3F9FC] py-14">
        <div className="max-w-6xl mx-auto px-4">
          <SectionHeading label="Good to Know" title="When to Book Residential Duct Cleaning" centered />
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
            {[
              { title: 'After Renovation', desc: 'Construction dust and drywall particles settle deep into ductwork during any renovation project.' },
              { title: 'New Home Purchase', desc: 'Existing duct debris from prior occupants is common. Starting clean is the right approach.' },
              { title: 'Allergy or Asthma', desc: 'Removing accumulated allergens from the duct system can make a real difference in air quality.' },
              { title: 'Pet Owners', desc: 'Pet dander and hair build up in ducts faster than in homes without animals.' },
              { title: 'Every 3–5 Years', desc: 'General maintenance for any home, regardless of visible symptoms or concerns.' },
              { title: 'Mould Suspicion', desc: 'Musty odours from vents can indicate moisture or mould growth inside the duct system.' },
            ].map(({ title, desc }) => (
              <div key={title} className="bg-white rounded-lg p-5 border border-slate-100">
                <h3 className="text-[#0B2942] font-semibold text-sm mb-1.5">{title}</h3>
                <p className="text-slate-500 text-xs leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FinalCTA />
    </>
  )
}
