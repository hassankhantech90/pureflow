import Link from 'next/link'
import { Phone, CheckCircle2 } from 'lucide-react'
import { siteConfig } from '@/config/site'

const bullets = [
  'HEPA-filtered vacuum systems',
  'Licensed & insured technicians',
  'Same-week appointments available',
]

export default function Hero() {
  return (
    <section className="bg-[#0B2942] pt-32 pb-20 relative overflow-hidden">
      <div className="absolute inset-0 opacity-5" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)', backgroundSize: '32px 32px' }} />
      <div className="max-w-6xl mx-auto px-4 relative">
        <div className="max-w-2xl">
          <span className="inline-block text-xs font-semibold tracking-widest uppercase text-[#27C5C3] mb-4">
            Serving {siteConfig.coverage}
          </span>
          <h1 className="text-white text-4xl md:text-5xl font-bold leading-tight mb-5">
            {siteConfig.tagline.split(' ').slice(0, 3).join(' ')}<br />
            <span className="text-[#27C5C3]">{siteConfig.tagline.split(' ').slice(3).join(' ')}</span>
          </h1>
          <p className="text-blue-200 text-lg leading-relaxed mb-6 max-w-xl">
            {siteConfig.description}
          </p>
          <ul className="space-y-2.5 mb-8">
            {bullets.map((b) => (
              <li key={b} className="flex items-center gap-2.5 text-sm text-blue-100">
                <CheckCircle2 className="w-4 h-4 text-[#27C5C3] shrink-0" />
                {b}
              </li>
            ))}
          </ul>
          <div className="flex flex-col sm:flex-row gap-3">
            <Link href={siteConfig.ctaHref} className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-[#168BD2] hover:bg-[#1279b8] text-white text-sm font-semibold rounded-lg transition-colors">
              {siteConfig.ctaLabel}
            </Link>
            <a href={siteConfig.phone.href} className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-white/10 hover:bg-white/20 text-white text-sm font-semibold rounded-lg transition-colors border border-white/20">
              <Phone className="w-4 h-4" />
              {siteConfig.phone.display}
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
