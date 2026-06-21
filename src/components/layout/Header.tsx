'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Phone, Menu, X, ChevronDown } from 'lucide-react'
import { siteConfig } from '@/config/site'

const services = [
  { label: 'Residential Duct Cleaning', href: '/residential' },
  { label: 'Commercial Duct Cleaning', href: '/commercial' },
  { label: 'Dryer Vent Cleaning', href: '/dryer-vent' },
  { label: 'Furnace Cleaning', href: '/furnace-cleaning' },
]

const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Services', href: '#', dropdown: services },
  { label: 'Service Areas', href: '/service-areas' },
  { label: 'Before & After', href: '/before-after' },
  { label: 'Reviews', href: '/reviews' },
  { label: 'Blog', href: '/blog' },
  { label: 'FAQs', href: '/faq' },
  { label: 'Contact', href: '/contact' },
]

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [servicesOpen, setServicesOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
    setServicesOpen(false)
  }, [pathname])

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-200 ${scrolled ? 'bg-white shadow-sm' : 'bg-white'}`}>
      {/* Top bar */}
      <div className="bg-[#0B2942] text-white text-xs py-2">
        <div className="max-w-6xl mx-auto px-4 flex items-center justify-between">
          <span>Serving {siteConfig.coverage}</span>
          <a href={siteConfig.phone.href} className="flex items-center gap-1.5 hover:text-[#27C5C3] transition-colors font-medium">
            <Phone className="w-3 h-3" />
            {siteConfig.phone.display}
          </a>
        </div>
      </div>

      {/* Main nav */}
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 shrink-0">
            <div className="w-8 h-8 bg-[#168BD2] rounded-lg flex items-center justify-center">
              <span className="text-white text-xs font-bold">PF</span>
            </div>
            <div className="leading-tight">
              <span className="block text-[#0B2942] font-bold text-sm">PureFlow</span>
              <span className="block text-[#168BD2] text-xs font-medium">Duct Care</span>
            </div>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) =>
              link.dropdown ? (
                <div key={link.label} className="relative">
                  <button
                    className="flex items-center gap-1 px-3 py-2 text-sm text-slate-700 hover:text-[#168BD2] rounded-md hover:bg-[#F3F9FC] transition-colors"
                    onClick={() => setServicesOpen(!servicesOpen)}
                    onBlur={() => setTimeout(() => setServicesOpen(false), 150)}
                  >
                    {link.label}
                    <ChevronDown className={`w-3.5 h-3.5 transition-transform ${servicesOpen ? 'rotate-180' : ''}`} />
                  </button>
                  {servicesOpen && (
                    <div className="absolute top-full left-0 mt-1 w-56 bg-white rounded-lg shadow-card-hover border border-slate-100 py-1 z-50">
                      {link.dropdown.map((item) => (
                        <Link key={item.href} href={item.href} className="block px-4 py-2.5 text-sm text-slate-700 hover:bg-[#F3F9FC] hover:text-[#168BD2] transition-colors">
                          {item.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`px-3 py-2 text-sm rounded-md transition-colors ${pathname === link.href ? 'text-[#168BD2] bg-[#F3F9FC] font-medium' : 'text-slate-700 hover:text-[#168BD2] hover:bg-[#F3F9FC]'}`}
                >
                  {link.label}
                </Link>
              )
            )}
          </nav>

          <div className="hidden lg:flex items-center gap-3">
            <Link href={siteConfig.ctaHref} className="px-5 py-2.5 bg-[#168BD2] hover:bg-[#1279b8] text-white text-sm font-medium rounded-lg transition-colors">
              {siteConfig.ctaLabel}
            </Link>
          </div>

          <button
            className="lg:hidden p-2 text-[#0B2942] hover:bg-[#F3F9FC] rounded-md"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile nav */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-slate-100 bg-white">
          <nav className="max-w-6xl mx-auto px-4 py-3 space-y-0.5">
            {navLinks.map((link) =>
              link.dropdown ? (
                <div key={link.label}>
                  <p className="px-3 py-2 text-xs font-semibold text-slate-400 uppercase tracking-widest">Services</p>
                  {link.dropdown.map((item) => (
                    <Link key={item.href} href={item.href} className="block px-5 py-2 text-sm text-slate-700 hover:text-[#168BD2] rounded-md hover:bg-[#F3F9FC] transition-colors">
                      {item.label}
                    </Link>
                  ))}
                </div>
              ) : (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`block px-3 py-2 text-sm rounded-md transition-colors ${pathname === link.href ? 'text-[#168BD2] bg-[#F3F9FC] font-medium' : 'text-slate-700'}`}
                >
                  {link.label}
                </Link>
              )
            )}
            <div className="pt-3 pb-2">
              <Link href={siteConfig.ctaHref} className="block w-full text-center px-5 py-3 bg-[#168BD2] text-white text-sm font-medium rounded-lg">
                {siteConfig.ctaLabel}
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  )
}
