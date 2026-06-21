import SectionHeading from '@/components/ui/SectionHeading'
import FAQAccordion from '@/components/ui/FAQAccordion'
import { faqs } from '@/data/faqs'
import Link from 'next/link'

export default function FAQSection() {
  const preview = faqs.slice(0, 5)

  return (
    <section className="bg-[#0B2942] py-16">
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          <div>
            <SectionHeading
              label="Common Questions"
              title="Frequently Asked Questions"
              subtitle="Everything you need to know before booking your duct cleaning appointment."
              light
            />
            <Link
              href="/faq"
              className="inline-flex items-center gap-2 mt-6 px-5 py-2.5 bg-[#168BD2] hover:bg-[#1279b8] text-white text-sm font-medium rounded-lg transition-colors"
            >
              View All FAQs
            </Link>
          </div>
          <FAQAccordion faqs={preview} light />
        </div>
      </div>
    </section>
  )
}
