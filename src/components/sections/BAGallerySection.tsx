import Link from 'next/link'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { BASlider } from '@/components/ui/BASlider'

const pairs = [
  {
    label: 'Main Return Duct',
    before: '/images/before-after/main-return-before.jpg',
    after: '/images/before-after/main-return-after.jpg',
  },
  {
    label: 'Supply Vent Register',
    before: '/images/before-after/supply-vent-before.jpg',
    after: '/images/before-after/supply-vent-after.jpg',
  },
  {
    label: 'Dryer Vent Interior',
    before: '/images/before-after/dryer-vent-before.jpg',
    after: '/images/before-after/dryer-vent-after.jpg',
  },
]

export function BAGallerySection() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <SectionHeading
          eyebrow="The Difference We Make"
          title="Before & After Results"
          subtitle="Drag the slider to see how our cleaning transforms duct interiors and vents."
          className="mb-10"
        />
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          {pairs.map((pair) => (
            <BASlider
              key={pair.label}
              label={pair.label}
              beforeSrc={pair.before}
              afterSrc={pair.after}
              beforeAlt={`${pair.label} before cleaning`}
              afterAlt={`${pair.label} after cleaning`}
            />
          ))}
        </div>
        <div className="mt-8 text-center">
          <Link
            href="/before-after"
            className="text-sm font-semibold text-[#168BD2] hover:underline"
          >
            View full gallery →
          </Link>
        </div>
      </div>
    </section>
  )
}
