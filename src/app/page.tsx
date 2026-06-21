import type { Metadata } from 'next'
import Hero from '@/components/sections/Hero'
import TrustBar from '@/components/sections/TrustBar'
import ServicesGrid from '@/components/sections/ServicesGrid'
import Benefits from '@/components/sections/Benefits'
import Process from '@/components/sections/Process'
import ReviewsSection from '@/components/sections/ReviewsSection'
import ServiceAreasSection from '@/components/sections/ServiceAreasSection'
import FAQSection from '@/components/sections/FAQSection'
import FinalCTA from '@/components/sections/FinalCTA'
import BeforeAfterSlider from '@/components/ui/BeforeAfterSlider'
import SectionHeading from '@/components/ui/SectionHeading'

export const metadata: Metadata = {
  title: 'PureFlow Duct Care | Professional Duct Cleaning Canada & USA',
  description:
    'Professional duct cleaning, dryer vent cleaning, and furnace services for homes and businesses across Canada and the United States. Licensed technicians. Free quotes.',
}

const sliders = [
  { label: 'Main Supply Trunk', location: 'Toronto, ON' },
  { label: 'Return Air Duct', location: 'Calgary, AB' },
  { label: 'Branch Duct Line', location: 'Detroit, MI' },
]

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustBar />
      <ServicesGrid />
      <Benefits />
      <Process />

      {/* Before & After preview */}
      <section className="bg-white py-16">
        <div className="max-w-6xl mx-auto px-4">
          <SectionHeading
            label="Results"
            title="Before & After Gallery"
            subtitle="Drag the handle to compare duct conditions before and after our cleaning service."
            centered
          />
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {sliders.map((s) => (
              <BeforeAfterSlider key={s.location} label={s.label} location={s.location} />
            ))}
          </div>
        </div>
      </section>

      <ReviewsSection />
      <ServiceAreasSection />
      <FAQSection />
      <FinalCTA />
    </>
  )
}
