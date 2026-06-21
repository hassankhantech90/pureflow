import { ShieldCheck, Clock, Award, Headphones } from 'lucide-react'

const items = [
  { icon: ShieldCheck, label: 'Licensed & Insured', desc: 'Fully covered for your peace of mind' },
  { icon: Clock, label: 'Same-Week Service', desc: 'Flexible scheduling, including weekends' },
  { icon: Award, label: 'Equipment', desc: 'HEPA-filtered, truck-mounted vacuums' },
  { icon: Headphones, label: '24/7 Support', desc: 'Always reachable before & after service' },
]

export default function TrustBar() {
  return (
    <section className="bg-white border-b border-slate-100">
      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {items.map(({ icon: Icon, label, desc }) => (
            <div key={label} className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-lg bg-[#F3F9FC] flex items-center justify-center shrink-0">
                <Icon className="w-5 h-5 text-[#168BD2]" />
              </div>
              <div>
                <p className="text-[#0B2942] text-sm font-semibold leading-snug">{label}</p>
                <p className="text-slate-500 text-xs mt-0.5">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
