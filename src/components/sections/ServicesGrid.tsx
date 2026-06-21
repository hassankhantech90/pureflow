import ServiceCard from '@/components/ui/ServiceCard'
import SectionHeading from '@/components/ui/SectionHeading'
import { services } from '@/data/services'

export default function ServicesGrid() {
  return (
    <section className="bg-[#F3F9FC] py-16">
      <div className="max-w-6xl mx-auto px-4">
        <SectionHeading
          label="What We Do"
          title="Our Services"
          subtitle="From air ducts to furnaces, we handle every part of your HVAC system with care and precision."
          centered
        />
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {services.map((s) => (
            <ServiceCard key={s.id} title={s.title} desc={s.shortDesc} icon={s.icon} slug={s.slug} />
          ))}
        </div>
      </div>
    </section>
  )
}
