import SectionHeading from '@/components/ui/SectionHeading'
import { processSteps } from '@/data/services'

export default function Process() {
  return (
    <section className="bg-[#F3F9FC] py-16">
      <div className="max-w-6xl mx-auto px-4">
        <SectionHeading
          label="How It Works"
          title="Our Cleaning Process"
          subtitle="A straightforward 4-step process designed to be thorough, respectful of your home, and completely transparent."
          centered
        />
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 relative">
          {processSteps.map((step, idx) => (
            <div key={step.step} className="relative">
              <div className="bg-white rounded-lg p-6 h-full border border-slate-100 shadow-card">
                <span className="text-3xl font-bold text-[#168BD2]/15 leading-none block mb-3">{step.step}</span>
                <h3 className="text-[#0B2942] font-semibold text-sm mb-2">{step.title}</h3>
                <p className="text-slate-500 text-xs leading-relaxed">{step.desc}</p>
              </div>
              {idx < processSteps.length - 1 && (
                <div className="hidden lg:block absolute top-8 left-full w-5 h-0.5 bg-[#168BD2]/20 z-10" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
