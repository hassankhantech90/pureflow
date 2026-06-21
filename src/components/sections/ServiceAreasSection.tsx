import SectionHeading from '@/components/ui/SectionHeading'
import Link from 'next/link'
import { MapPin } from 'lucide-react'

const highlights = [
  { label: 'Ontario', country: 'CA' },
  { label: 'Alberta', country: 'CA' },
  { label: 'British Columbia', country: 'CA' },
  { label: 'Michigan', country: 'US' },
  { label: 'New York', country: 'US' },
  { label: 'Ohio', country: 'US' },
]

export default function ServiceAreasSection() {
  return (
    <section className="bg-[#F3F9FC] py-16">
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          <div>
            <SectionHeading
              label="Coverage"
              title="Areas We Serve"
              subtitle="PureFlow operates across major provinces in Canada and key metropolitan areas in the United States. Enter your ZIP or postal code to confirm availability."
            />
            <div className="mt-6 flex flex-wrap gap-2">
              {highlights.map((h) => (
                <span
                  key={h.label}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white rounded-full text-xs font-medium text-[#0B2942] border border-slate-200"
                >
                  <MapPin className="w-3 h-3 text-[#168BD2]" />
                  {h.label}
                  <span className="text-slate-400">{h.country}</span>
                </span>
              ))}
            </div>
            <Link
              href="/service-areas"
              className="inline-flex items-center gap-2 mt-6 px-5 py-2.5 bg-[#168BD2] hover:bg-[#1279b8] text-white text-sm font-medium rounded-lg transition-colors"
            >
              View All Service Areas
            </Link>
          </div>

          {/* Map placeholder */}
          <div className="bg-slate-200 rounded-lg h-64 flex items-center justify-center border border-slate-200">
            <div className="text-center">
              <MapPin className="w-10 h-10 text-slate-400 mx-auto mb-2" />
              <p className="text-slate-500 text-sm">Service area map</p>
              <p className="text-slate-400 text-xs">Replace with Google Maps embed</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
