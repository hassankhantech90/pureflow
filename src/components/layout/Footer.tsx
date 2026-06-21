import Link from 'next/link'
import { Phone, Mail, MapPin, Facebook, Instagram, Linkedin } from 'lucide-react'
import { siteConfig } from '@/config/site'

const services = [
  { label: 'Residential Duct Cleaning', href: '/residential' },
  { label: 'Commercial Duct Cleaning', href: '/commercial' },
  { label: 'Dryer Vent Cleaning', href: '/dryer-vent' },
  { label: 'Furnace Cleaning', href: '/furnace-cleaning' },
]

const company = [
  { label: 'About Us', href: '/about' },
  { label: 'Service Areas', href: '/service-areas' },
  { label: 'Before & After', href: '/before-after' },
  { label: 'Reviews', href: '/reviews' },
  { label: 'Blog', href: '/blog' },
  { label: 'FAQs', href: '/faq' },
  { label: 'Contact', href: '/contact' },
]

export default function Footer() {
  return (
    <footer className="bg-[#0B2942] text-white">
      <div className="max-w-6xl mx-auto px-4 pt-14 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-8 h-8 bg-[#168BD2] rounded-lg flex items-center justify-center">
                <span className="text-white text-xs font-bold">PF</span>
              </div>
              <div className="leading-tight">
                <span className="block text-white font-bold text-sm">PureFlow</span>
                <span className="block text-[#27C5C3] text-xs font-medium">Duct Care</span>
              </div>
            </div>
            <p className="text-blue-200 text-sm leading-relaxed mb-5">{siteConfig.description}</p>
            <div className="flex gap-3">
              <a href={siteConfig.social.facebook} aria-label="Facebook" className="w-8 h-8 rounded-lg bg-white/10 hover:bg-[#168BD2] flex items-center justify-center transition-colors">
                <Facebook className="w-4 h-4" />
              </a>
              <a href={siteConfig.social.instagram} aria-label="Instagram" className="w-8 h-8 rounded-lg bg-white/10 hover:bg-[#168BD2] flex items-center justify-center transition-colors">
                <Instagram className="w-4 h-4" />
              </a>
              <a href={siteConfig.social.linkedin} aria-label="LinkedIn" className="w-8 h-8 rounded-lg bg-white/10 hover:bg-[#168BD2] flex items-center justify-center transition-colors">
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-sm font-semibold mb-4 text-white">Services</h3>
            <ul className="space-y-2.5">
              {services.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-blue-200 text-sm hover:text-[#27C5C3] transition-colors">{item.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-sm font-semibold mb-4 text-white">Company</h3>
            <ul className="space-y-2.5">
              {company.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-blue-200 text-sm hover:text-[#27C5C3] transition-colors">{item.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-semibold mb-4 text-white">Contact</h3>
            <ul className="space-y-3">
              <li>
                <a href={siteConfig.phone.href} className="flex items-start gap-2.5 text-blue-200 text-sm hover:text-[#27C5C3] transition-colors">
                  <Phone className="w-4 h-4 mt-0.5 shrink-0" />
                  {siteConfig.phone.display}
                </a>
              </li>
              <li>
                <a href={siteConfig.email.href} className="flex items-start gap-2.5 text-blue-200 text-sm hover:text-[#27C5C3] transition-colors">
                  <Mail className="w-4 h-4 mt-0.5 shrink-0" />
                  {siteConfig.email.main}
                </a>
              </li>
              <li>
                <span className="flex items-start gap-2.5 text-blue-200 text-sm">
                  <MapPin className="w-4 h-4 mt-0.5 shrink-0" />
                  Serving {siteConfig.coverage}
                </span>
              </li>
              <li>
                <span className="flex items-start gap-2.5 text-blue-200 text-sm">
                  <span className="text-[#168BD2] font-medium shrink-0">⏰</span>
                  {siteConfig.hours}
                </span>
              </li>
            </ul>
            <Link href={siteConfig.ctaHref} className="inline-block mt-5 px-5 py-2.5 bg-[#168BD2] hover:bg-[#1279b8] text-white text-sm font-medium rounded-lg transition-colors">
              {siteConfig.ctaLabel}
            </Link>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-blue-300">
          <p>© {new Date().getFullYear()} {siteConfig.name}. All rights reserved.</p>
          <div className="flex gap-4">
            <Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
            <Link href="/sitemap.xml" className="hover:text-white transition-colors">Sitemap</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
