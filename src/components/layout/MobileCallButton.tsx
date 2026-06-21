'use client'

import { Phone } from 'lucide-react'
import { useEffect, useState } from 'react'
import { siteConfig } from '@/config/site'

export default function MobileCallButton() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 1000)
    return () => clearTimeout(timer)
  }, [])

  return (
    <a
      href={siteConfig.phone.href}
      aria-label={`Call ${siteConfig.name}`}
      className={`fixed bottom-6 right-5 z-50 lg:hidden flex items-center gap-2 px-4 py-3 bg-[#168BD2] hover:bg-[#1279b8] text-white text-sm font-medium rounded-full shadow-lg transition-all duration-300 ${visible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'}`}
    >
      <Phone className="w-4 h-4" />
      <span>Call Now</span>
    </a>
  )
}
