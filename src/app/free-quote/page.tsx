import type { Metadata } from 'next'
import QuoteForm from './QuoteForm'
import { CheckCircle2 } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Get a Free Quote',
  description: 'Request a free, no-obligation duct cleaning quote from PureFlow Duct Care. Enter your ZIP or postal code and we will confirm availability in your area.',
}

const perks = [
  'No-obligation — free quotes always',
  'Same-week appointments available',
  'Upfront pricing, no hidden fees',
  'Written service report included',
]

export default function FreeQuotePage() {
  return (
    <>
      <div className="bg-[#0B2942] pt-32 pb-14">
        <div className="max-w-6xl mx-auto px-4">
          <span className="text-xs font-semibold tracking-widest uppercase text-[#27C5C3] mb-3 block">No Obligation</span>
          <h1 className="text-white text-4xl font-bold">Get a Free Quote</h1>
          <p className="text-blue-200 mt-3 max-w-lg text-base">
            Fill in the form below and we will get back to you with a quote, usually within a few hours during business hours.
          </p>
        </div>
      </div>

      <section className="bg-white py-16">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            <div>
              <h2 className="text-[#0B2942] font-semibold text-base mb-4">What to Expect</h2>
              <ul className="space-y-3">
                {perks.map((p) => (
                  <li key={p} className="flex items-start gap-2.5 text-sm text-slate-700">
                    <CheckCircle2 className="w-4 h-4 text-[#168BD2] shrink-0 mt-0.5" />
                    {p}
                  </li>
                ))}
              </ul>
              <div className="mt-8 p-4 bg-[#F3F9FC] rounded-lg border border-slate-200">
                <p className="text-xs text-slate-500 leading-relaxed">
                  After submitting, a confirmation email will be sent to your address. Our team will follow up with pricing specific to your property and location.
                </p>
              </div>
            </div>
            <div className="lg:col-span-2">
              <QuoteForm />
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
