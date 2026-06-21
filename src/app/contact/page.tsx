import type { Metadata } from 'next'
import ContactForm from './ContactForm'
import { Phone, Mail, MapPin, Clock } from 'lucide-react'
import { siteConfig } from '@/config/site'

export const metadata: Metadata = {
  title: 'Contact Us',
  description: `Get in touch with ${siteConfig.name}. Call, email, or fill out the contact form and we will respond within one business day.`,
}

export default function ContactPage() {
  return (
    <>
      <div className="bg-[#0B2942] pt-32 pb-14">
        <div className="max-w-6xl mx-auto px-4">
          <span className="text-xs font-semibold tracking-widest uppercase text-[#27C5C3] mb-3 block">Get in Touch</span>
          <h1 className="text-white text-4xl font-bold">Contact Us</h1>
          <p className="text-blue-200 mt-3 max-w-lg text-base">
            We respond to all inquiries within one business day. For urgent scheduling, call us directly.
          </p>
        </div>
      </div>

      <section className="bg-white py-16">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            <div className="space-y-6">
              <h2 className="text-[#0B2942] font-semibold text-base mb-4">Contact Information</h2>
              <div className="space-y-4">
                {[
                  { icon: Phone, label: 'Phone', value: siteConfig.phone.display, href: siteConfig.phone.href },
                  { icon: Mail, label: 'Email', value: siteConfig.email.main, href: siteConfig.email.href },
                  { icon: MapPin, label: 'Coverage', value: `Serving ${siteConfig.coverage}`, href: '/service-areas' },
                  { icon: Clock, label: 'Hours', value: siteConfig.hours, href: null },
                ].map(({ icon: Icon, label, value, href }) => (
                  <div key={label} className="flex items-start gap-3">
                    <div className="w-9 h-9 rounded-md bg-[#F3F9FC] flex items-center justify-center shrink-0">
                      <Icon className="w-4 h-4 text-[#168BD2]" />
                    </div>
                    <div>
                      <p className="text-xs text-slate-400 mb-0.5">{label}</p>
                      {href ? (
                        <a href={href} className="text-sm text-[#0B2942] font-medium hover:text-[#168BD2] transition-colors">{value}</a>
                      ) : (
                        <p className="text-sm text-[#0B2942] font-medium">{value}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="lg:col-span-2">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
