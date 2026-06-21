import { SectionHeading } from '@/components/ui/SectionHeading'

const steps = [
  {
    number: '01',
    title: 'Inspection',
    desc: 'Our technician inspects your HVAC system, access points, and duct condition before any work begins.',
  },
  {
    number: '02',
    title: 'System Protection',
    desc: 'We protect your flooring and furnishings, then seal return air vents to create negative pressure.',
  },
  {
    number: '03',
    title: 'Negative-Pressure Cleaning',
    desc: 'A powerful vacuum creates negative pressure inside the ductwork while we agitate and dislodge debris.',
  },
  {
    number: '04',
    title: 'Vent & Register Cleaning',
    desc: 'All supply and return registers are removed, cleaned, and reinstalled.',
  },
  {
    number: '05',
    title: 'Final Inspection',
    desc: 'We do a post-cleaning walkthrough and restore your system to normal operation.',
  },
  {
    number: '06',
    title: 'Cleanup & Report',
    desc: 'We clean up completely and provide a summary of the work completed and any findings.',
  },
]

export function CleaningProcess() {
  return (
    <section className="py-16 bg-[#F3F9FC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <SectionHeading
          eyebrow="How It Works"
          title="Our Cleaning Process, Step by Step"
          subtitle="A methodical, transparent process — so you know exactly what happens when our team is in your home."
          className="mb-12"
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {steps.map((step) => (
            <div key={step.number} className="bg-white rounded-[8px] border border-slate-100 p-6">
              <p className="text-3xl font-bold text-[#168BD2] opacity-30 mb-3 leading-none">{step.number}</p>
              <h3 className="text-sm font-semibold text-[#0B2942] mb-2">{step.title}</h3>
              <p className="text-sm text-slate-600 leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
