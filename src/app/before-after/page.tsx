import type { Metadata } from 'next'
import SectionHeading from '@/components/ui/SectionHeading'
import BeforeAfterSlider from '@/components/ui/BeforeAfterSlider'
import FinalCTA from '@/components/sections/FinalCTA'

export const metadata: Metadata = {
  title: 'Before & After Gallery',
  description: 'See the difference professional duct cleaning makes. Drag the slider on each image to compare before and after results from real PureFlow jobs.',
}

const gallery = [
  { label: 'Main Supply Trunk', location: 'Toronto, ON' },
  { label: 'Return Air Duct', location: 'Calgary, AB' },
  { label: 'Branch Duct Line', location: 'Mississauga, ON' },
  { label: 'Flex Duct Section', location: 'Vancouver, BC' },
  { label: 'Dryer Vent Interior', location: 'Detroit, MI' },
  { label: 'Furnace Interior', location: 'Edmonton, AB' },
]

export default function BeforeAfterPage() {
  return (
    <>
      <div className="bg-[#0B2942] pt-32 pb-14">
        <div className="max-w-6xl mx-auto px-4">
          <span className="text-xs font-semibold tracking-widest uppercase text-[#27C5C3] mb-3 block">Results</span>
          <h1 className="text-white text-4xl font-bold">Before & After Gallery</h1>
          <p className="text-blue-200 mt-3 max-w-lg text-base">
            Drag the handle on each image to compare duct conditions before and after our cleaning service.
          </p>
        </div>
      </div>

      <section className="bg-white py-16">
        <div className="max-w-6xl mx-auto px-4">
          <SectionHeading
            label="Real Results"
            title="See the Difference"
            subtitle="Every job is documented with before and after photography. Replace these placeholders with actual job photos to showcase your work."
            centered
          />
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {gallery.map((item) => (
              <BeforeAfterSlider key={`${item.label}-${item.location}`} label={item.label} location={item.location} />
            ))}
          </div>
          <p className="text-center text-slate-400 text-xs mt-6">
            Placeholder images — replace with actual before/after photos from completed jobs.
          </p>
        </div>
      </section>

      <FinalCTA />
    </>
  )
}
