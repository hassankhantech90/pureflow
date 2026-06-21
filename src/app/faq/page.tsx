import type { Metadata } from 'next'
import SectionHeading from '@/components/ui/SectionHeading'
import FAQAccordion from '@/components/ui/FAQAccordion'
import FinalCTA from '@/components/sections/FinalCTA'
import { faqs } from '@/data/faqs'

export const metadata: Metadata = {
  title: 'Frequently Asked Questions',
  description: 'Get answers to common questions about duct cleaning, scheduling, equipment, pricing, and more. PureFlow Duct Care — serving Canada & USA.',
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((f) => ({
    '@type': 'Question',
    name: f.question,
    acceptedAnswer: { '@type': 'Answer', text: f.answer },
  })),
}

export default function FAQPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <div className="bg-[#0B2942] pt-32 pb-14">
        <div className="max-w-6xl mx-auto px-4">
          <span className="text-xs font-semibold tracking-widest uppercase text-[#27C5C3] mb-3 block">Help</span>
          <h1 className="text-white text-4xl font-bold">Frequently Asked Questions</h1>
        </div>
      </div>

      <section className="bg-white py-16">
        <div className="max-w-3xl mx-auto px-4">
          <SectionHeading label="Common Questions" title="Everything You Need to Know" centered />
          <div className="mt-10">
            <FAQAccordion faqs={faqs} />
          </div>
        </div>
      </section>

      <section className="bg-[#F3F9FC] py-12">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <p className="text-[#0B2942] font-semibold text-base mb-1">Still have questions?</p>
          <p className="text-slate-500 text-sm mb-5">Our team is happy to answer anything before you book.</p>
          <div className="flex gap-3 justify-center">
            <a href="/contact" className="px-6 py-3 bg-[#168BD2] hover:bg-[#1279b8] text-white text-sm font-medium rounded-lg transition-colors">
              Contact Us
            </a>
            <a href="tel:+18005555555" className="px-6 py-3 border border-slate-200 hover:border-[#168BD2] text-[#0B2942] hover:text-[#168BD2] text-sm font-medium rounded-lg transition-colors">
              Call 1-800-555-5555
            </a>
          </div>
        </div>
      </section>

      <FinalCTA />
    </>
  )
}
