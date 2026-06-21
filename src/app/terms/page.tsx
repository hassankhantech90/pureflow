import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Terms of Service',
  description: 'PureFlow Duct Care terms of service governing use of our website and services.',
  robots: { index: true, follow: true },
}

export default function TermsPage() {
  return (
    <>
      <div className="bg-[#0B2942] pt-32 pb-14">
        <div className="max-w-6xl mx-auto px-4">
          <h1 className="text-white text-4xl font-bold">Terms of Service</h1>
          <p className="text-blue-200 mt-2 text-sm">Last updated: October 2024</p>
        </div>
      </div>
      <section className="bg-white py-14">
        <div className="max-w-3xl mx-auto px-4 space-y-5">
          <p className="text-slate-500 text-sm border border-amber-200 bg-amber-50 rounded-lg p-4">
            <strong>Placeholder:</strong> Replace this section with your actual terms of service before launching.
          </p>
          <h2 className="text-[#0B2942] font-semibold text-base">Use of Website</h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            By accessing and using this website, you agree to be bound by these Terms of Service. PureFlow Duct Care reserves the right to modify these terms at any time.
          </p>
          <h2 className="text-[#0B2942] font-semibold text-base">Services</h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            All services are subject to availability in your area. Quote requests submitted through this website are non-binding estimates. Final pricing is confirmed by our team prior to service delivery.
          </p>
          <h2 className="text-[#0B2942] font-semibold text-base">Contact</h2>
          <p className="text-sm text-slate-600">
            Questions? Contact us at <a href="mailto:hello@pureflowductcare.com" className="text-[#168BD2]">hello@pureflowductcare.com</a>.
          </p>
        </div>
      </section>
    </>
  )
}
