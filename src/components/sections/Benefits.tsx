import SectionHeading from '@/components/ui/SectionHeading'
import { Leaf, Zap, Shield, ThumbsUp } from 'lucide-react'

const benefits = [
  {
    icon: Leaf,
    title: 'Better Indoor Air Quality',
    desc: 'Removing accumulated dust, allergens, and mould spores from your ductwork means every breath of air circulated through your home is noticeably cleaner.',
  },
  {
    icon: Zap,
    title: 'Lower Energy Bills',
    desc: 'Blocked ducts make your HVAC system work harder. Clean ducts allow air to flow freely, reducing energy consumption and lowering your monthly utility bill.',
  },
  {
    icon: Shield,
    title: 'Reduce Fire Risk',
    desc: 'Lint-clogged dryer vents are one of the leading causes of residential fires. Regular cleaning removes this hazard before it becomes a problem.',
  },
  {
    icon: ThumbsUp,
    title: 'Extend System Life',
    desc: 'A clean HVAC system runs under less strain. Routine maintenance helps you avoid costly breakdowns and extends the usable life of your equipment.',
  },
]

export default function Benefits() {
  return (
    <section className="bg-white py-16">
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          <SectionHeading
            label="Why It Matters"
            title="The Benefits of Clean Ducts"
            subtitle="Regular duct cleaning is not just about tidiness — it directly affects your family's health, your energy costs, and the longevity of your HVAC investment."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {benefits.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="p-5 rounded-lg border border-slate-100 bg-[#F3F9FC]">
                <div className="w-9 h-9 rounded-md bg-white flex items-center justify-center mb-3 shadow-sm">
                  <Icon className="w-4 h-4 text-[#168BD2]" />
                </div>
                <h3 className="text-[#0B2942] font-semibold text-sm mb-1.5">{title}</h3>
                <p className="text-slate-500 text-xs leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
