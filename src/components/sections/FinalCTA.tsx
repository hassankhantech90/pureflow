import Link from 'next/link'
import { Phone } from 'lucide-react'
import { siteConfig } from '@/config/site'

export default function FinalCTA() {
  return (
    <section className="bg-[#168BD2] py-14">
      <div className="max-w-6xl mx-auto px-4 text-center">
        <h2 className="text-white text-2xl md:text-3xl font-bold mb-3">
          Ready for Cleaner Air in Your Home?
        </h2>
        <p className="text-blue-100 text-base mb-8 max-w-lg mx-auto">
          Book a free quote today. Same-week appointments available across {siteConfig.coverage}.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link href={siteConfig.ctaHref} className="inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-white text-[#168BD2] hover:bg-[#F3F9FC] font-semibold text-sm rounded-lg transition-colors">
            {siteConfig.ctaLabel}
          </Link>
          <a href={siteConfig.phone.href} className="inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-white/15 hover:bg-white/25 text-white font-semibold text-sm rounded-lg transition-colors border border-white/25">
            <Phone className="w-4 h-4" />
            {siteConfig.phone.display}
          </a>
        </div>
      </div>
    </section>
  )
}
