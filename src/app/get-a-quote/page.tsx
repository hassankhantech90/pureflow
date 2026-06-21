'use client'

import { useState, FormEvent } from 'react'
import { CheckCircle2, AlertCircle, Loader2, Phone } from 'lucide-react'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { FormField, inputClasses, errorInputClasses } from '@/components/ui/FormField'
import { Button } from '@/components/ui/Button'
import type { FormState } from '@/types'
import { cn } from '@/lib/utils'

const PHONE_DISPLAY = '1-800-PUREFLOW'
const PHONE = '+1-800-787-3356'

function validate(f: Record<string, string>) {
  const errors: Record<string, string> = {}
  if (!f.name.trim()) errors.name = 'Your name is required.'
  if (!f.email.trim()) errors.email = 'Your email is required.'
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email)) errors.email = 'Enter a valid email address.'
  if (!f.phone.trim()) errors.phone = 'A phone number is required so we can reach you for the quote.'
  if (!f.postal.trim()) errors.postal = 'Postal or ZIP code is required to confirm service availability.'
  if (!f.service) errors.service = 'Please select at least one service.'
  if (!f.propertyType) errors.propertyType = 'Please select a property type.'
  return errors
}

export default function GetAQuotePage() {
  const [fields, setFields] = useState({
    name: '', email: '', phone: '', postal: '', service: '', propertyType: '',
    size: '', notes: '', website: '',
  })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [form, setForm] = useState<FormState>({ status: 'idle', message: '' })

  const set = (key: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setFields((f) => ({ ...f, [key]: e.target.value }))

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    const errs = validate(fields)
    setErrors(errs)
    if (Object.keys(errs).length) return

    setForm({ status: 'loading', message: '' })
    try {
      const message = [
        `Service: ${fields.service}`,
        `Property Type: ${fields.propertyType}`,
        fields.size ? `Size: ${fields.size}` : '',
        fields.notes ? `Additional notes: ${fields.notes}` : '',
      ].filter(Boolean).join('\n')

      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: fields.name,
          email: fields.email,
          phone: fields.phone,
          postal: fields.postal,
          service: fields.service,
          message,
          website: fields.website,
          subject: `Free Quote Request — ${fields.name} — ${fields.service}`,
        }),
      })
      const data = await res.json()
      setForm({ status: data.success ? 'success' : 'error', message: data.message })
      if (data.success) setFields({ name: '', email: '', phone: '', postal: '', service: '', propertyType: '', size: '', notes: '', website: '' })
    } catch {
      setForm({ status: 'error', message: 'Something went wrong. Please try again or call us directly.' })
    }
  }

  return (
    <>
      <section className="bg-[#0B2942] py-14 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div>
            <p className="text-[#27C5C3] text-sm font-semibold uppercase tracking-widest mb-3">Free Quote</p>
            <h1 className="text-3xl md:text-4xl font-bold mb-3 max-w-xl leading-snug">Get a Free Duct Cleaning Quote</h1>
            <p className="text-slate-300 text-base max-w-lg leading-relaxed">
              Fill in the form and we will get back to you within one business day with a clear, no-obligation quote.
            </p>
          </div>
          <a href={`tel:${PHONE}`} className="flex-shrink-0 flex items-center gap-2 px-5 py-3 border-2 border-white/30 text-white rounded-[8px] hover:border-white text-sm font-semibold transition-colors">
            <Phone className="w-4 h-4" /> Prefer to call? {PHONE_DISPLAY}
          </a>
        </div>
      </section>

      <section className="py-16 bg-[#F3F9FC]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          {form.status === 'success' ? (
            <div className="bg-white rounded-[8px] border border-slate-100 p-10 flex flex-col items-center text-center gap-4">
              <CheckCircle2 className="w-14 h-14 text-[#27C5C3]" />
              <h2 className="text-xl font-bold text-[#0B2942]">Quote Request Received!</h2>
              <p className="text-sm text-slate-600 max-w-md">{form.message}</p>
              <p className="text-sm text-slate-500">A confirmation has been sent to your email. Our team will follow up within one business day.</p>
              <Button variant="outline" className="mt-2" onClick={() => setForm({ status: 'idle', message: '' })}>
                Submit Another Request
              </Button>
            </div>
          ) : (
            <div className="bg-white rounded-[8px] border border-slate-100 p-7">
              <SectionHeading eyebrow="Request a Quote" title="Tell Us About Your Property" align="left" className="mb-7" />

              <form onSubmit={handleSubmit} noValidate>
                {/* Honeypot */}
                <input name="website" value={fields.website} onChange={set('website')} className="hidden" tabIndex={-1} aria-hidden />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {/* Contact info */}
                  <FormField label="Full Name" id="name" error={errors.name} required>
                    <input id="name" type="text" value={fields.name} onChange={set('name')} placeholder="Jane Smith"
                      className={cn(inputClasses, errors.name && errorInputClasses)} autoComplete="name" />
                  </FormField>
                  <FormField label="Email Address" id="email" error={errors.email} required>
                    <input id="email" type="email" value={fields.email} onChange={set('email')} placeholder="jane@example.com"
                      className={cn(inputClasses, errors.email && errorInputClasses)} autoComplete="email" />
                  </FormField>
                  <FormField label="Phone Number" id="phone" error={errors.phone} required>
                    <input id="phone" type="tel" value={fields.phone} onChange={set('phone')} placeholder="+1 (555) 000-0000"
                      className={cn(inputClasses, errors.phone && errorInputClasses)} autoComplete="tel" />
                  </FormField>
                  <FormField label="Postal / ZIP Code" id="postal" error={errors.postal} required>
                    <input id="postal" type="text" value={fields.postal} onChange={set('postal')} placeholder="M5V 3A8 or 60601"
                      className={cn(inputClasses, errors.postal && errorInputClasses)} />
                  </FormField>

                  {/* Property info */}
                  <FormField label="Service Required" id="service" error={errors.service} required>
                    <select id="service" value={fields.service} onChange={set('service')}
                      className={cn(inputClasses, errors.service && errorInputClasses)}>
                      <option value="">Select a service</option>
                      <option>Residential Duct Cleaning</option>
                      <option>Commercial Duct Cleaning</option>
                      <option>Dryer Vent Cleaning</option>
                      <option>Furnace Cleaning</option>
                      <option>Duct + Dryer Vent (Bundle)</option>
                      <option>Duct + Furnace (Bundle)</option>
                      <option>Full System (Duct + Dryer + Furnace)</option>
                    </select>
                  </FormField>
                  <FormField label="Property Type" id="propertyType" error={errors.propertyType} required>
                    <select id="propertyType" value={fields.propertyType} onChange={set('propertyType')}
                      className={cn(inputClasses, errors.propertyType && errorInputClasses)}>
                      <option value="">Select property type</option>
                      <option>Single-Family Home</option>
                      <option>Condo / Apartment</option>
                      <option>Townhouse</option>
                      <option>Office / Commercial</option>
                      <option>Retail Space</option>
                      <option>Multi-Unit Building</option>
                      <option>Other</option>
                    </select>
                  </FormField>
                  <FormField label="Property Size (optional)" id="size" className="sm:col-span-2">
                    <input id="size" type="text" value={fields.size} onChange={set('size')}
                      placeholder="e.g. 1,500 sq ft / 3 bed 2 bath / 4-storey office"
                      className={inputClasses} />
                  </FormField>
                  <FormField label="Additional Notes (optional)" id="notes" className="sm:col-span-2">
                    <textarea id="notes" rows={4} value={fields.notes} onChange={set('notes')}
                      placeholder="Anything else we should know? Last cleaning date, pets, renovations, etc."
                      className={cn(inputClasses, 'resize-none')} />
                  </FormField>
                </div>

                {form.status === 'error' && (
                  <div className="flex items-center gap-2 mt-4 p-3 rounded-[8px] bg-red-50 border border-red-200">
                    <AlertCircle className="w-4 h-4 text-red-500 flex-shrink-0" />
                    <p className="text-sm text-red-700">{form.message}</p>
                  </div>
                )}

                <div className="mt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <p className="text-xs text-slate-500 leading-relaxed">
                    No obligation. We will review your request and respond within one business day. Fields marked * are required.
                  </p>
                  <Button type="submit" size="lg" disabled={form.status === 'loading'} className="flex-shrink-0 w-full sm:w-auto">
                    {form.status === 'loading' ? <><Loader2 className="w-4 h-4 animate-spin" /> Submitting…</> : 'Request Free Quote'}
                  </Button>
                </div>
              </form>
            </div>
          )}
        </div>
      </section>
    </>
  )
}
