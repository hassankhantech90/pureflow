import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'PureFlow Duct Care privacy policy — how we collect, use, and protect your personal information.',
  robots: { index: true, follow: true },
}

export default function PrivacyPage() {
  return (
    <>
      <div className="bg-[#0B2942] pt-32 pb-14">
        <div className="max-w-6xl mx-auto px-4">
          <h1 className="text-white text-4xl font-bold">Privacy Policy</h1>
          <p className="text-blue-200 mt-2 text-sm">Last updated: October 2024</p>
        </div>
      </div>
      <section className="bg-white py-14">
        <div className="max-w-3xl mx-auto px-4 prose prose-sm text-slate-700 space-y-5">
          <p className="text-slate-500 text-sm border border-amber-200 bg-amber-50 rounded-lg p-4">
            <strong>Placeholder:</strong> Replace this section with your actual privacy policy before launching. Consult a legal professional familiar with Canadian (PIPEDA) and US privacy law.
          </p>
          <h2 className="text-[#0B2942] font-semibold text-base">Information We Collect</h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            We collect information you provide directly when you submit a quote request or contact form, including your name, email address, phone number, and postal code. We do not sell your personal information to third parties.
          </p>
          <h2 className="text-[#0B2942] font-semibold text-base">How We Use Your Information</h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            Information collected through our forms is used solely to respond to your inquiry, provide you with a service quote, and communicate regarding your appointment.
          </p>
          <h2 className="text-[#0B2942] font-semibold text-base">Contact</h2>
          <p className="text-sm text-slate-600">
            For privacy-related questions, contact us at <a href="mailto:hello@pureflowductcare.com" className="text-[#168BD2]">hello@pureflowductcare.com</a>.
          </p>
        </div>
      </section>
    </>
  )
}
