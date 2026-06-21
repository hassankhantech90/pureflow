import type { Metadata } from 'next'
import SectionHeading from '@/components/ui/SectionHeading'
import FinalCTA from '@/components/sections/FinalCTA'
import { CheckCircle2, Users, Target, Heart } from 'lucide-react'

export const metadata: Metadata = {
  title: 'About PureFlow Duct Care',
  description: 'Learn about PureFlow Duct Care — our mission, values, and commitment to cleaner indoor air for homeowners and businesses across Canada and the USA.',
}

const values = [
  { icon: Target, title: 'Precision', desc: 'Every duct, every vent, every time. We do not cut corners or skip hard-to-reach areas.' },
  { icon: Heart, title: 'Care', desc: 'We treat your home with the same respect we would our own. Drop cloths, clean equipment, zero mess.' },
  { icon: Users, title: 'Transparency', desc: 'No surprise fees. We explain exactly what we find and what we do before we start any work.' },
]

export default function AboutPage() {
  return (
    <>
      {/* Page header */}
      <div className="bg-[#0B2942] pt-32 pb-14">
        <div className="max-w-6xl mx-auto px-4">
          <span className="text-xs font-semibold tracking-widest uppercase text-[#27C5C3] mb-3 block">Our Story</span>
          <h1 className="text-white text-4xl font-bold max-w-xl">About PureFlow Duct Care</h1>
        </div>
      </div>

      <section className="bg-white py-16">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <div>
              <SectionHeading label="Who We Are" title="Built on a Simple Belief: Clean Air Is Non-Negotiable" />
              <div className="mt-5 space-y-4 text-slate-600 text-sm leading-relaxed">
                <p>
                  PureFlow Duct Care was founded on the belief that every family deserves to breathe clean, healthy air in their home. What started as a local operation has grown into a trusted name serving residential and commercial clients across Canada and the United States.
                </p>
                <p>
                  Our technicians are trained extensively in NADCA-aligned cleaning methods and bring the same level of care to every job, whether it is a single-family home or a large commercial building. We invest in professional-grade equipment and keep our processes transparent from start to finish.
                </p>
                <p>
                  We do not offer fake certifications or inflate statistics. What we offer is honest, thorough work and a guarantee that you will see the difference.
                </p>
              </div>
              <ul className="mt-7 space-y-2.5">
                {['Licensed & insured in every province and state we operate in', 'HEPA-filtered equipment on every job', 'Written service report provided after every cleaning', 'No-obligation free quotes'].map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
                    <CheckCircle2 className="w-4 h-4 text-[#168BD2] shrink-0 mt-0.5" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* Image placeholder */}
            <div className="bg-slate-100 rounded-lg h-80 flex items-center justify-center border border-slate-200">
              <div className="text-center">
                <div className="w-20 h-20 rounded-full bg-slate-200 mx-auto mb-3 flex items-center justify-center">
                  <span className="text-slate-400 text-xs">TEAM PHOTO</span>
                </div>
                <p className="text-slate-400 text-sm">Replace with team photo</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-[#F3F9FC] py-16">
        <div className="max-w-6xl mx-auto px-4">
          <SectionHeading label="Our Values" title="What Guides Every Job" centered />
          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-5">
            {values.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="bg-white rounded-lg p-6 border border-slate-100 shadow-card text-center">
                <div className="w-11 h-11 rounded-lg bg-[#F3F9FC] flex items-center justify-center mx-auto mb-4">
                  <Icon className="w-5 h-5 text-[#168BD2]" />
                </div>
                <h3 className="text-[#0B2942] font-semibold text-base mb-2">{title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FinalCTA />
    </>
  )
}
