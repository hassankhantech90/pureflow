import Link from 'next/link'
import { Home, Building2, Wind, Flame, ArrowRight } from 'lucide-react'

const icons: Record<string, React.ComponentType<{ className?: string }>> = {
  Home,
  Building2,
  Wind,
  Flame,
}

interface ServiceCardProps {
  title: string
  desc: string
  icon: string
  slug: string
}

export default function ServiceCard({ title, desc, icon, slug }: ServiceCardProps) {
  const Icon = icons[icon] ?? Home

  return (
    <Link
      href={slug}
      className="group block bg-white rounded-lg p-6 shadow-card hover:shadow-card-hover border border-slate-100 hover:border-[#168BD2]/20 transition-all duration-200"
    >
      <div className="w-11 h-11 rounded-lg bg-[#F3F9FC] flex items-center justify-center mb-4 group-hover:bg-[#168BD2]/10 transition-colors">
        <Icon className="w-5 h-5 text-[#168BD2]" />
      </div>
      <h3 className="text-[#0B2942] font-semibold text-base mb-2">{title}</h3>
      <p className="text-slate-500 text-sm leading-relaxed mb-4">{desc}</p>
      <span className="inline-flex items-center gap-1 text-[#168BD2] text-sm font-medium group-hover:gap-2 transition-all">
        Learn more <ArrowRight className="w-4 h-4" />
      </span>
    </Link>
  )
}
