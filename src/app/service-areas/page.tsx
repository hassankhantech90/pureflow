import type { Metadata } from 'next'
import SectionHeading from '@/components/ui/SectionHeading'
import FinalCTA from '@/components/sections/FinalCTA'
import { serviceAreas } from '@/data/service-areas'
import { MapPin } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Service Areas — Canada & United States',
  description: 'PureFlow Duct Care serves Ontario, Alberta, British Columbia in Canada and Michigan, New York, Ohio in the USA. Check your city for availability.',
}

const serviceSchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'Duct Cleaning',
  provider: { '@type': 'LocalBusiness', name: 'PureFlow Duct Care' },
  areaServed: serviceAreas.flatMap((area) =>
    area.cities.map((city) => ({
      '@type': 'City',
      name: city,
      containedInPlace: {
        '@type': area.country === 'CA' ? 'AdministrativeArea' : 'State',
        name: area.province ?? area.state,
      },
    }))
  ),
}

export default function ServiceAreasPage() {
  const canada = serviceAreas.filter((a) => a.country === 'CA')
  const us = serviceAreas.filter((a) => a.country === 'US')

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />

      <div className="bg-[#0B2942] pt-32 pb-14">
        <div className="max-w-6xl mx-auto px-4">
          <span className="text-xs font-semibold tracking-widest uppercase text-[#27C5C3] mb-3 block">Coverage</span>
          <h1 className="text-white text-4xl font-bold">Service Areas</h1>
          <p className="text-blue-200 mt-3 max-w-lg text-base">
            PureFlow operates across major Canadian provinces and key metropolitan areas in the United States.
          </p>
        </div>
      </div>

      <section className="bg-white py-16">
        <div className="max-w-6xl mx-auto px-4">
          {/* Map placeholder */}
          <div className="bg-slate-100 rounded-lg h-64 flex items-center justify-center border border-slate-200 mb-12">
            <div className="text-center">
              <MapPin className="w-10 h-10 text-slate-400 mx-auto mb-2" />
              <p className="text-slate-500 text-sm">Static service area map</p>
              <p className="text-slate-400 text-xs">Replace with a styled map image or embed</p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <SectionHeading label="Canada" title="Canadian Provinces We Serve" />
              <div className="mt-6 space-y-6">
                {canada.map((area) => (
                  <div key={area.province}>
                    <h3 className="text-[#0B2942] font-semibold text-sm mb-2">{area.province}</h3>
                    <div className="flex flex-wrap gap-2">
                      {area.cities.map((city) => (
                        <span key={city} className="px-3 py-1 bg-[#F3F9FC] rounded-full text-xs text-slate-700 border border-slate-200">
                          {city}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <SectionHeading label="United States" title="US States We Serve" />
              <div className="mt-6 space-y-6">
                {us.map((area) => (
                  <div key={area.state}>
                    <h3 className="text-[#0B2942] font-semibold text-sm mb-2">{area.state}</h3>
                    <div className="flex flex-wrap gap-2">
                      {area.cities.map((city) => (
                        <span key={city} className="px-3 py-1 bg-[#F3F9FC] rounded-full text-xs text-slate-700 border border-slate-200">
                          {city}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-12 p-6 bg-[#F3F9FC] rounded-lg border border-slate-200">
            <p className="text-[#0B2942] font-semibold text-sm mb-1">Not seeing your city?</p>
            <p className="text-slate-600 text-sm">
              We expand our coverage regularly. Contact us and we will confirm whether we currently serve your area.
            </p>
          </div>
        </div>
      </section>

      <FinalCTA />
    </>
  )
}
